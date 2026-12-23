// Regenerable generator for the Hengband data-reference wiki.
// Reads lib/edit/*.jsonc (authoritative game data) + tools/specs.json (page design)
// and writes bilingual (JA/EN) Markdown reference pages into the wiki root.
//
// Usage:  node tools/generate-wiki.mjs [--src=C:/hengband/lib/edit]
//
// The tables themselves are produced deterministically from the data (no hand
// entry), so re-running after a data change refreshes every page.

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve, join } from "node:path";
import { execSync } from "node:child_process";
import { parseJsonc } from "./jsonc.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));

const argSrc = process.argv.find((a) => a.startsWith("--src="));
const SRC = (argSrc ? argSrc.slice(6) : "C:/hengband/lib/edit").replace(/\\/g, "/");
const OUT = resolve(__dirname, ".."); // wiki repo root
const REPO = resolve(SRC, "..", ".."); // C:/hengband

const specs = JSON.parse(readFileSync(join(__dirname, "specs.json"), "utf8"));
const SPEC = Object.fromEntries(specs.map((s) => [s.category, s]));

// Precomputed kana readings (id -> hiragana) for the gojūon name index.
// Built by tools/build-readings.mjs (kuromoji); optional — falls back to name.ja.
let READINGS = {};
try {
  READINGS = JSON.parse(readFileSync(join(__dirname, "monster-readings.json"), "utf8"));
} catch {
  /* no readings file: gojūon index falls back to raw JA names */
}

// Source-derived detailed spell effects (JP), keyed "REALM|spell_tag". Hand-curated
// from src/realm/realm-*.cpp (each spell's CAST/INFO logic). Optional; blank if absent.
let SPELL_EFFECTS = {};
try {
  SPELL_EFFECTS = JSON.parse(readFileSync(join(__dirname, "spell-effects.json"), "utf8"));
} catch {
  /* no effects file yet */
}

let COMMIT = "";
try {
  COMMIT = execSync(`git -C "${REPO}" rev-parse --short HEAD`, { encoding: "utf8" }).trim();
} catch {
  /* not a git checkout; leave blank */
}
const STAMP = new Date().toISOString().replace("T", " ").slice(0, 16) + " UTC";

// Base URL for raw wiki-hosted assets (symbol SVGs), derived from the wiki's origin.
let RAW_WIKI = "https://raw.githubusercontent.com/wiki/dis-/hengband/";
try {
  const url = execSync(`git -C "${OUT}" remote get-url origin`, { encoding: "utf8" }).trim();
  const m = url.match(/github\.com[/:]([^/]+)\/([^/]+?)(?:\.wiki)?(?:\.git)?$/i);
  if (m) RAW_WIKI = `https://raw.githubusercontent.com/wiki/${m[1]}/${m[2]}/`;
} catch {
  /* keep default */
}

const load = (rel) => parseJsonc(readFileSync(join(SRC, rel), "utf8"));
const D = {
  Monster: load("MonraceDefinitions.jsonc").monsters,
  Baseitem: load("BaseitemDefinitions.jsonc").baseitems,
  Artifact: load("ArtifactDefinitions.jsonc").artifacts,
  Dungeon: load("DungeonDefinitions.jsonc").dungeons,
  Terrain: load("TerrainDefinitions.jsonc").terrains,
  Spell: load("SpellDefinitions.jsonc").realms,
  ClassMagic: deriveClassMagic(load("ClassMagicDefinitions.jsonc")),
};
const readSource = (rel) => readFileSync(join(REPO, rel), "utf8");

// ClassMagicDefinitions の version 2 (#5905) は、職業×領域に得意さの段階 (aptitude) と例外だけを書き、
// 職業別の値はゲームの読み込み時に SpellDefinitions の基準値から式で求める
// (src/spell/magic-aptitude.cpp の derive_magic_by_aptitude と
//  src/definitions-reader/magic-reader.cpp)。ここでも同じ式で求め、
// 以前の形 (realms[].spells_info) に組み立てて、表の生成をそのまま使えるようにする。
// 第二領域として選んだときの段階が違う領域には spells_info_second も足す。
function deriveClassMagic(root) {
  const classes = root.classes || [];
  if (!root.aptitude_steps) return classes; // version 1: 職業別の値が直に書かれている
  const steps = root.aptitude_steps;
  const SPELLS_IN_BOOK = 8;
  const MAX_BOOKS = 4;
  const derive = (base, a) => deriveMagicByAptitude(steps, base, a);
  const spellRoot = load("SpellDefinitions.jsonc").realms || [];
  const baseSpells = new Map(spellRoot.map((r) => [r.name, (r.books || []).flatMap((b) => b.spells || [])]));
  return classes.map((c) => ({
    ...c,
    first_spell_level: c.first_spell_level ?? "—",
    realms: (c.realms || []).map((r) => {
      const aptitude = r.aptitude ?? 0;
      const second = r.aptitude_as_second ?? aptitude;
      const maxBook = r.max_book ?? MAX_BOOKS;
      const unlearnable = new Set(r.unlearnable || []);
      const overrides = new Map((r.overrides || []).map((o) => [o.spell_tag, o.aptitude]));
      const first = [];
      const asSecond = [];
      for (const s of baseSpells.get(r.name) || []) {
        if (s.learn_level === undefined) continue;
        if (Math.floor(Number(s.spell_id) / SPELLS_IN_BOOK) + 1 > maxBook || unlearnable.has(s.spell_tag)) continue;
        first.push(derive(s, overrides.get(s.spell_tag) ?? aptitude));
        asSecond.push(derive(s, overrides.get(s.spell_tag) ?? second));
      }
      return {
        ...r,
        aptitude,
        spells_info: first,
        ...(r.aptitude_as_second !== undefined ? { spells_info_second: asSecond } : {}),
      };
    }),
  }));
}

// 魔法の基準値と得意さの段階から職業別の値を求める式
// (src/spell/magic-aptitude.cpp の derive_magic_by_aptitude と同じ整数演算)。
// deriveClassMagic と、解析ページの早見表 (ANALYSIS_TABLES) の両方から使う。
// D の初期化より前に呼ばれるので、巻き上げの効く関数宣言にしてある。
function deriveMagicByAptitude(steps, base, a) {
  const PY_MAX_LEVEL = 50;
  const roundHalfAway = (num, den) => {
    const q = Math.floor((Math.abs(num) * 2 + den) / (den * 2));
    return num < 0 ? -q : q;
  };
  const manaPercent = 100 - steps.mana_cost_percent * a;
  const mana = Math.max(1, Math.floor((base.mana_cost * manaPercent + 50) / 100));
  const lv = base.learn_level;
  const move = roundHalfAway(lv * (PY_MAX_LEVEL - lv) * steps.learn_level_percent * a, PY_MAX_LEVEL * 100);
  return {
    spell_tag: base.spell_tag,
    learn_level: Math.min(PY_MAX_LEVEL, Math.max(1, lv - move)),
    mana_cost: mana,
    difficulty: Math.min(100, Math.max(0, base.difficulty - steps.difficulty * a)),
    first_cast_exp_rate: base.first_cast_exp_rate,
  };
}

// Canonical monster-ability names (JA/EN) parsed straight from the in-game blue-magic /
// ものまね table, which is the authoritative source for how each ability is named in-game
// (青魔法・ものまねメニュー、思い出). Used to override the representative specs.json "ability"
// legend and the generic BR/BA/BO fallbacks, so labels never drift from the game text
// (e.g. BO_MANA = 「魔力の矢」 not 「魔力のボルト」, BA_LITE = 「スター・バースト」 not 「閃光のボール」).
const ABILITY_CANON = (() => {
  const map = new Map();
  let src = "";
  try {
    src = readSource("src/mspell/monster-power-table.cpp");
  } catch {
    return map;
  }
  for (const line of src.split(/\r?\n/)) {
    const m = line.match(/MonsterAbilityType::(\w+),.*?_\("([^"]*)",\s*"([^"]*)"\)/);
    if (m && !m[1].startsWith("XXX")) map.set(m[1], { ja: m[2], en: m[3] });
  }
  return map;
})();

// Blue-magic / mane table with numbers (monster-power-table.cpp `monster_powers`):
// each entry { level, smana(=MP cost), %fail, manedam, %manefail, use_stat, name }.
// Used for the 青魔道師 blue-magic list (learn level / MP / fail). Power is the monster-spell
// damage in Analysis-MonsterSpells. Excludes XXX placeholders.
const MONSTER_POWERS = (() => {
  const out = [];
  let src = "";
  try {
    src = readSource("src/mspell/monster-power-table.cpp");
  } catch {
    return out;
  }
  for (const line of src.split(/\r?\n/)) {
    // fields: level, smana(MP), %fail(=難度), manedam(威力基準), %manefail(ものまね難度), use_stat, name
    const m = line.match(/MonsterAbilityType::(\w+),\s*\{\s*(\d+),\s*(\d+),\s*(\d+),\s*(\d+),\s*(\d+),.*?_\("([^"]*)",\s*"([^"]*)"\)/);
    if (m && !m[1].startsWith("XXX") && m[1] !== "SPECIAL") {
      out.push({ token: m[1], level: Number(m[2]), mana: Number(m[3]), fail: Number(m[4]), manedam: Number(m[5]), manefail: Number(m[6]), ja: m[7], en: m[8] });
    }
  }
  return out;
})();

// Complete smith (鍛冶師) essence + effect data (src/smith/smith-tables.cpp). SMITH_ESSENCES =
// every essence type (name-table entries `{ SmithEssenceType::X, _("ja","en") }`). SMITH_EFFECTS
// = every infusable/enchant/activation effect `make_*(SmithEffectType::X, _("ja","en"),
// SmithCategoryType::CAT, { essences }, cost, ...)`. Enumerated in full for the 鍛冶師 page.
const SMITH_CATEGORY_JA = {
  WEAPON_ATTR: "武器属性", RESISTANCE: "耐性", ABILITY: "能力", PVAL: "数値",
  SLAYING: "スレイ", ESP: "ESP", ETC: "その他", ACTIVATION: "発動", ENCHANT: "武器防具強化",
};
const { SMITH_ESSENCES, SMITH_EFFECTS, SMITH_DRAIN } = (() => {
  const essences = [];
  const effects = [];
  const drain = [];
  const nameMap = new Map();
  const flagJa = new Map(); // TR_flag -> a JA property name (from the 付加 effect table)
  let src = "";
  try {
    src = readSource("src/smith/smith-tables.cpp");
  } catch {
    return { SMITH_ESSENCES: essences, SMITH_EFFECTS: effects, SMITH_DRAIN: drain };
  }
  // Essence name table: `{ SmithEssenceType::X, _("ja", "en") }` (essence immediately followed by _()).
  for (const m of src.matchAll(/SmithEssenceType::(\w+),\s*_\("([^"]+)",\s*"([^"]*)"\)/g)) {
    nameMap.set(m[1], m[2]);
    essences.push({ token: m[1], ja: m[2], en: m[3] });
  }
  // Effect definitions (basic / activation / enchant / sustain share the first 5 args; basic ones
  // end with a trailing `{ TR_... }` flag group used to gloss the extraction flags).
  const re = /make_\w+(?:<\w+>)?\(SmithEffectType::\w+,\s*_\("([^"]+)",\s*"[^"]*"\),\s*SmithCategoryType::(\w+),\s*\{([^}]*)\},\s*(\d+)(?:,\s*\{([^}]*)\})?/g;
  for (const m of src.matchAll(re)) {
    if (m[2] === "NONE") continue; // 「なし」プレースホルダと無効化された効果（邪悪倍倍打）を除外
    const ess = [...m[3].matchAll(/SmithEssenceType::(\w+)/g)].map((e) => nameMap.get(e[1]) || e[1]);
    effects.push({ ja: m[1], category: m[2], essences: ess, cost: Number(m[4]) });
    for (const fm of (m[5] || "").matchAll(/TR_(\w+)/g)) if (!flagJa.has(`TR_${fm[1]}`)) flagJa.set(`TR_${fm[1]}`, m[1]);
  }
  // Extraction (drain) table: `{ TR_FLAG, { essences }, amount }` (amount>0 yields essence).
  const dblock = src.slice(src.indexOf("essence_drain_info_table"));
  for (const m of dblock.matchAll(/\{\s*(TR_\w+),\s*\{([^}]*)\},\s*(-?\d+)\s*\}/g)) {
    const amount = Number(m[3]);
    if (amount <= 0) continue;
    const ess = [...m[2].matchAll(/SmithEssenceType::(\w+)/g)].map((e) => nameMap.get(e[1]) || e[1]);
    if (!ess.length) continue;
    drain.push({ flag: m[1], ja: flagJa.get(m[1]) || null, essences: ess, amount });
  }
  return { SMITH_ESSENCES: essences, SMITH_EFFECTS: effects, SMITH_DRAIN: drain };
})();

// ---------- generic helpers ----------

// Escapes markdown-significant chars in raw data values destined for table cells /
// inline text. `*` is escaped so game names that literally contain asterisks
// (e.g. *解呪* / *破壊* / *鑑定*) render as literal text instead of italic emphasis.
// esc() output is never placed inside a code span, so backslash-escaping is safe.
const esc = (s) =>
  s == null
    ? ""
    : String(s).replace(/\|/g, "\\|").replace(/\*/g, "\\*").replace(/\r?\n/g, "<br>");

const sgn = (n) => (Number(n) >= 0 ? `+${n}` : `${n}`);

function getPath(o, p) {
  if (!p || p[0] === "@") return undefined;
  return p.split(".").reduce((a, k) => (a == null ? undefined : a[k]), o);
}

function biCell(ja, en) {
  ja = (ja == null ? "" : String(ja)).trim();
  en = (en == null ? "" : String(en)).trim();
  if (!ja && !en) return "";
  if (!en) return esc(ja);
  if (!ja) return esc(en);
  return esc(ja) + "<br>" + esc(en);
}

function mdTable(headers, rows) {
  const h = "| " + headers.join(" | ") + " |";
  const sep = "| " + headers.map(() => "---").join(" | ") + " |";
  const body = rows.map((r) => "| " + r.join(" | ") + " |").join("\n");
  return h + "\n" + sep + (body ? "\n" + body : "");
}

function legends(cat) {
  const L = {};
  for (const lg of SPEC[cat].enumLegends) {
    const m = new Map();
    for (const v of lg.values) m.set(v.token, v);
    L[lg.name] = m;
  }
  return L;
}
const jaOf = (L, name, tok) => (L[name] && L[name].get(tok) ? L[name].get(tok).ja : tok);
const bothOf = (L, name, tok) => {
  const h = L[name] && L[name].get(tok);
  return h ? `${h.ja}/${h.en}` : String(tok);
};

// Exact in-game palette (src/term/gameterm.cpp angband_color_table -> RGB).
const COLOR_HEX = {
  Black: "#000000", White: "#FFFFFF", Gray: "#808080", Orange: "#FF8000",
  Red: "#C00000", Green: "#008040", Blue: "#0080FF", Brown: "#804000",
  "Dark Gray": "#404040", "Light Gray": "#C0C0C0", Violet: "#FF00FF", Yellow: "#FFFF00",
  "Light Red": "#FF0000", "Light Green": "#00FF00", "Light Blue": "#00FFFF", "Light Brown": "#C08040",
};

// Symbols render as tiny SVG "terminal tiles": the glyph in its exact TERM_COLOR on
// a black background, matching the in-game display. GitHub strips inline CSS and inline
// <svg>/data: URIs, but DOES render <img> pointing at files committed to the wiki repo
// (served from raw.githubusercontent.com/wiki/<owner>/<repo>/...). One SVG per (char,color).
const SYM_ASSETS = new Map(); // filename -> svg text
const colorSlug = (c) => c.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");
const svgName = (color, ch) => `glyph-${colorSlug(color)}-${ch.codePointAt(0)}.svg`;
const xmlText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const attrEsc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/\|/g, "&#124;");

// Tile display size (px). Large enough that dark colors (Dark Gray, Brown…) stay
// legible on black, roughly filling a table cell. Tweak here to resize everywhere.
const TILE_W = 32;
const TILE_H = 46;
const GLYPH_FS = 36;

// Dark glyph colours are nearly invisible on a black background. Rather than change the
// background (the game keeps it black), render these in their in-game torch-LIT colour
// — lighting_colours[color][0] in src/grid/lighting-colors-table.cpp — so tiles read as
// "within a light radius", matching the game. Dark Gray→Slate, Brown→Light Umber are the
// exact lit colours; Black's literal lit colour (L_Dark #404040) is still too dark, so it
// is stepped once more to Slate for legibility.
const LIT_GLYPH = { Black: "#808080", "Dark Gray": "#808080", Brown: "#C08040" };

function svgFor(color, ch) {
  const hex = LIT_GLYPH[color] || COLOR_HEX[color] || "#FFFFFF";
  const glyph = ch === " " ? "" : xmlText(ch);
  const y = Math.round(TILE_H * 0.72);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE_W}" height="${TILE_H}" viewBox="0 0 ${TILE_W} ${TILE_H}">` +
    `<rect width="${TILE_W}" height="${TILE_H}" fill="#000000"/>` +
    (glyph
      ? `<text x="${TILE_W / 2}" y="${y}" font-family="Consolas,'DejaVu Sans Mono',Menlo,monospace" font-size="${GLYPH_FS}" fill="${hex}" text-anchor="middle">${glyph}</text>`
      : "") +
    `</svg>\n`
  );
}

function symbolCell(e) {
  const s = e.symbol;
  if (!s) return "";
  const color = s.color || "White";
  const ch = (s.character ?? "") === "" ? " " : s.character;
  const name = svgName(color, ch);
  if (!SYM_ASSETS.has(name)) SYM_ASSETS.set(name, svgFor(color, ch));
  const a = attrEsc(ch);
  return `<img src="${RAW_WIKI}images/${name}" width="${TILE_W}" height="${TILE_H}" alt="${a}" title="${a} · ${attrEsc(color)}">`;
}

const stripEn = (s) => (s || "").replace(/[&~]/g, "").replace(/\s+/g, " ").trim();

// ---------- source-backed player race helpers ----------

function extractBalanced(source, openAt) {
  let depth = 0;
  let quote = "";
  let escNext = false;
  for (let i = openAt; i < source.length; i++) {
    const ch = source[i];
    if (quote) {
      if (escNext) escNext = false;
      else if (ch === "\\") escNext = true;
      else if (ch === quote) quote = "";
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return source.slice(openAt + 1, i);
    }
  }
  throw new Error("unbalanced initializer");
}

function splitTopLevel(source) {
  const out = [];
  let depth = 0;
  let quote = "";
  let escNext = false;
  let start = 0;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (quote) {
      if (escNext) escNext = false;
      else if (ch === "\\") escNext = true;
      else if (ch === quote) quote = "";
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === "{" || ch === "(" || ch === "[") depth++;
    else if (ch === "}" || ch === ")" || ch === "]") depth--;
    else if (ch === "," && depth === 0) {
      const part = source.slice(start, i).trim();
      if (part) out.push(part);
      start = i + 1;
    }
  }
  const tail = source.slice(start).trim();
  if (tail) out.push(tail);
  return out;
}

function innerBraces(source) {
  const i = source.indexOf("{");
  return i < 0 ? "" : extractBalanced(source, i);
}

function cppStringPair(source) {
  const m = source.match(/_\(\s*"((?:\\.|[^"\\])*)"\s*,\s*"((?:\\.|[^"\\])*)"\s*\)/s) || source.match(/\{\s*"((?:\\.|[^"\\])*)"\s*,\s*"((?:\\.|[^"\\])*)"\s*\}/s);
  return m ? { ja: cppUnescape(m[1]), en: cppUnescape(m[2]) } : { ja: "", en: "" };
}

function cppNumber(source) {
  const s = String(source || "")
    .replace(/\/\/.*$/gm, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .trim();
  if (/^0x/i.test(s)) return parseInt(s, 16);
  return parseInt(s, 10);
}

function cppUnescape(s) {
  return String(s || "")
    .replace(/\\\r?\n\s*/g, "")
    .replace(/\\n/g, "<br>")
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, "\\");
}

function enumValues(rel, enumName) {
  const src = readSource(rel);
  const at = src.indexOf(enumName);
  const body = extractBalanced(src, src.indexOf("{", at));
  const values = [];
  for (const raw of splitTopLevel(body)) {
    const token = raw.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "").trim().split(/\s*=\s*/)[0].trim();
    if (token && token !== "MAX") values.push(token);
  }
  return values;
}

function enumConstantMap(rel, enumName) {
  const src = readSource(rel);
  const at = src.indexOf(enumName);
  const body = extractBalanced(src, src.indexOf("{", at));
  const values = new Map();
  let next = 0;
  for (const raw of splitTopLevel(body)) {
    const clean = raw.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "").trim();
    if (!clean) continue;
    const [lhs, rhs] = clean.split(/\s*=\s*/);
    const token = lhs.trim();
    if (!token || token === "MAX") continue;
    const value = rhs == null ? next : cppNumber(rhs);
    values.set(token, value);
    next = value + 1;
  }
  return values;
}

function buildFlagLabels() {
  const src = readSource("src/wizard/spoiler-table.cpp");
  const labels = new Map();
  for (const m of src.matchAll(/\{\s*(TR_[A-Z0-9_]+)\s*,\s*_\("((?:\\.|[^"\\])*)"\s*,\s*"((?:\\.|[^"\\])*)"\)\s*\}/g)) {
    labels.set(m[1], { ja: m[2], en: m[3] });
  }
  return labels;
}

const RACE_STAT = ["腕力 / STR", "知能 / INT", "賢さ / WIS", "器用 / DEX", "耐久 / CON", "魅力 / CHR"];
const STAT_TOKEN = { A_STR: "腕力/STR", A_INT: "知能/INT", A_WIS: "賢さ/WIS", A_DEX: "器用/DEX", A_CON: "耐久/CON", A_CHR: "魅力/CHR" };
const LIFE_LABEL = {
  LIVING: "生物 / Living",
  UNDEAD: "不死 / Undead",
  DEMON: "悪魔 / Demon",
  NONLIVING: "非生物 / Non-living",
};
const FOOD_LABEL = {
  RATION: "食料 / Ration",
  WATER: "水 / Water",
  OIL: "油 / Oil",
  BLOOD: "血 / Blood",
  MANA: "魔力 / Mana",
  CORPSE: "死体 / Corpse",
};

function sourceExpr(source) {
  const src = (source || "").trim();
  // printf 形式の format("%s%d", ...) と fmt::format("{}{}", ...) の両方を読む
  const fm = src.match(/^(?:fmt::)?format\("([^"]+)"\s*,\s*([\s\S]+)\)$/);
  if (fm) {
    fm[1] = fm[1].replace(/^\{\}/, "%s").replace(/\{\}/g, "%d");
    const args = splitTopLevel(fm[2]);
    const label = { KWD_DAM: "ダメージ", KWD_DURATION: "期間", KWD_SPHERE: "範囲", KWD_POWER: "パワー" }[args[0]?.trim()] || args[0]?.trim() || "";
    const a = args.slice(1).map((x) => sourceExpr(x));
    if (fm[1] === "%s%d") return `${label} ${a[0] || ""}`.trim();
    if (fm[1] === "%s%dd%d") return `${label} ${a[0] || ""}d${a[1] || ""}`.trim();
    if (fm[1] === "%s%d+d%d") return `${label} ${a[0] || ""}+d${a[1] || ""}`.trim();
  }
  return src
    .replace(/rc_ptr->lvl|player_ptr->lev/g, "Lv")
    .replace(/rc_ptr->is_warrior \? 5 : 10/g, "戦士なら5、それ以外10")
    .replace(/rc_ptr->is_warrior \? 6 : 12/g, "戦士なら6、それ以外12")
    .replace(/KWD_DAM/g, "ダメージ")
    .replace(/KWD_DURATION/g, "期間")
    .replace(/KWD_SPHERE/g, "範囲")
    .replace(/KWD_POWER/g, "パワー")
    .replace(/format\((.*)\)/s, "$1")
    .replace(/"/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseRacePowers(raceEnums) {
  const src = readSource("src/racial/race-racial-command-setter.cpp");
  const labels = new Map(raceEnums.map((r) => [r, []]));
  const body = src.slice(src.indexOf("void set_race_racial_command"));
  let cases = [];
  let chunk = "";
  const flush = () => {
    if (!cases.length || !chunk.includes("rc_ptr->add_power")) return;
    const parts = chunk.split(/(?=rpi\s*=\s*rpi_type\()/g).filter((p) => p.match(/rpi\s*=\s*rpi_type\(/));
    const common = chunk.slice(chunk.lastIndexOf("rc_ptr->add_power") < 0 ? 0 : 0);
    for (const part of parts) {
      const name = cppStringPair(part);
      if (!name.ja && !name.en) continue;
      const text = cppStringPair((part.match(/rpi\.text\s*=\s*_\([\s\S]*?\);/s) || [""])[0]);
      const get = (re) => (part.match(re) || chunk.match(re) || [])[1] || "";
      const power = {
        name,
        text,
        info: sourceExpr(get(/rpi\.info\s*=\s*([^;]+);/s)),
        min: get(/rpi\.min_level\s*=\s*([^;]+);/s),
        cost: sourceExpr(get(/rpi\.cost\s*=\s*([^;]+);/s)),
        stat: STAT_TOKEN[get(/rpi\.stat\s*=\s*([^;]+);/s).trim()] || get(/rpi\.stat\s*=\s*([^;]+);/s).trim(),
        fail: sourceExpr(get(/rpi\.fail\s*=\s*([^;]+);/s)),
      };
      for (const c of cases) labels.get(c)?.push(power);
    }
  };
  for (const line of body.split(/\r?\n/)) {
    const cm = line.match(/case PlayerRaceType::([A-Z_]+):/);
    if (cm) {
      cases.push(cm[1]);
      chunk += line + "\n";
      continue;
    }
    if (/^\s*default:/.test(line)) {
      flush();
      cases = [];
      chunk = "";
      continue;
    }
    chunk += line + "\n";
    if (/^\s*break;/.test(line)) {
      flush();
      cases = [];
      chunk = "";
    }
  }
  return labels;
}

function parseRaceExplanations() {
  const src = readSource("src/birth/birth-explanations-table.cpp");
  const at = src.indexOf("const std::vector<std::string_view> race_explanations");
  const body = extractBalanced(src, src.indexOf("{", at));
  return splitTopLevel(body).map(cppStringPair);
}

function loadPlayerRaces() {
  const raceEnums = enumValues("src/player-info/race-types.h", "enum class PlayerRaceType");
  const classEnums = enumValues("src/player-info/class-types.h", "enum class PlayerClassType");
  const classLegend = legends("ClassMagic").classLabel || new Map();
  const flagLabels = buildFlagLabels();
  const powers = parseRacePowers(raceEnums);
  const explanations = parseRaceExplanations();
  const src = readSource("src/player/race-info-table.cpp");
  const at = src.indexOf("const player_race_info race_info");
  const body = extractBalanced(src, src.indexOf("{", at));
  return splitTopLevel(body).map((raw, id) => {
    const f = splitTopLevel(innerBraces(raw));
    const extraEntries = splitTopLevel(innerBraces(f[27] || "")).map((x) => {
      const p = splitTopLevel(innerBraces(x));
      const tok = (p[0] || "").trim();
      const lg = flagLabels.get(tok) || { ja: tok, en: tok };
      const level = p[1] && cppNumber(p[1]) > 1 ? `Lv${cppNumber(p[1])}+` : "";
      const cls = (p[2] || "").replace("PlayerClassType::", "").trim();
      const clsLg = classLegend.get(cls);
      const notClass = String(p[3] || "").trim() === "true";
      const condJa = clsLg ? `${notClass ? "非" : ""}${clsLg.ja}` : "";
      const cond = clsLg ? `${notClass ? "非" : ""}${clsLg.ja}/${clsLg.en}` : "";
      return {
        token: tok,
        labelJa: esc(lg.ja),
        label: biCell(lg.ja, lg.en),
        level,
        condJa,
        cond,
        text: [biCell(lg.ja, lg.en), level, cond].filter(Boolean).join(" "),
      };
    });
    const choice = cppNumber(f[24] || "0");
    const classes = classEnums.filter((_, i) => (choice & (1 << i)) !== 0).map((c) => classLegend.get(c)?.ja || c);
    return {
      id,
      token: raceEnums[id],
      title: cppStringPair(f[0]),
      symbol: (f[1] || "").replace(/"/g, "").trim(),
      stats: splitTopLevel(innerBraces(f[2])).map(cppNumber),
      skills: f.slice(3, 11).map(cppNumber),
      hp: cppNumber(f[11]),
      exp: cppNumber(f[12]),
      age: [cppNumber(f[13]), cppNumber(f[14])],
      male: f.slice(15, 19).map(cppNumber),
      female: f.slice(19, 23).map(cppNumber),
      infra: cppNumber(f[23]),
      choice,
      classes,
      life: (f[25] || "").replace("PlayerRaceLifeType::", "").trim(),
      food: (f[26] || "").replace("PlayerRaceFoodType::", "").trim(),
      extra: extraEntries.map((e) => e.text),
      extraEntries,
      powers: powers.get(raceEnums[id]) || [],
      explanation: explanations[id] || { ja: "", en: "" },
    };
  });
}

// ---------- custom per-category cell renderers ----------

const MON_KEYFLAGS = new Set([
  "UNIQUE", "QUESTOR", "UNDEAD", "DRAGON", "DEMON", "ANIMAL", "EVIL", "GOOD",
  "ORC", "TROLL", "GIANT", "HUMAN", "ANGEL", "AMBERITE", "RES_ALL",
  "IM_ACID", "IM_ELEC", "IM_FIRE", "IM_COLD", "IM_POIS",
  "NO_CONF", "NO_SLEEP", "MULTIPLY", "POWERFUL", "CAN_FLY", "REFLECTING",
  "INVISIBLE", "PASS_WALL", "KILL_WALL", "NEVER_MOVE", "FRIENDS",
]);
const FLAG_SUPPRESS = new Set(["HIDE_TYPE", "SHOW_MODS"]);

const HANDLERS = {
  Monster: {
    "@symbol": (e) => symbolCell(e),
    "@speed": (e) => {
      const s = e.speed || 0;
      return `${110 + s} (${sgn(s)})`;
    },
    "@blows": (e, L) => {
      const arr = e.blows || [];
      if (!arr.length) return "";
      return arr
        .map((b) => {
          let s = jaOf(L, "blowMethod", b.method);
          if (b.effect && b.effect !== "HURT" && b.effect !== "FLAVOR")
            s += `·${jaOf(L, "blowEffect", b.effect)}`;
          if (b.damage_dice) s += ` ${b.damage_dice}`;
          return esc(s);
        })
        .join("<br>");
    },
    "@flags": (e, L) => {
      const arr = (e.flags || []).filter((t) => MON_KEYFLAGS.has(t));
      return esc(arr.map((t) => jaOf(L, "monsterFlag", t)).join(", "));
    },
    "@abilities": (e, L) => {
      const sk = e.skill;
      if (!sk || !Array.isArray(sk.list) || !sk.list.length) return "";
      let s = sk.list.map((t) => ABILITY_CANON.get(t)?.ja || jaOf(L, "ability", t)).join(", ");
      if (sk.probability) s += ` (${String(sk.probability).replace("_IN_", "/")})`;
      return esc(s);
    },
    sex: (e, L) => (e.sex ? bothOf(L, "sex", e.sex) : ""),
  },
  Baseitem: {
    "@symbol": (e) => symbolCell(e),
    name: (e) => biCell(e.name && e.name.ja, stripEn(e.name && e.name.en)),
    "itemkind.type_value": (e, L) => {
      const v = getPath(e, "itemkind.type_value");
      return v == null ? "" : bothOf(L, "itemType", String(v));
    },
    // natural_generation: false の品（宝の地図など）は自然には生成されないので、その旨を書く
    "@rarity": (e) => (e.natural_generation === false ? "自然生成なし / Not generated" : (e.allocations || []).map((x) => `${x.depth}:${x.rarity}`).join(", ")),
    "@bonuses": (e) => {
      const h = e.hit_bonus || 0, d = e.damage_bonus || 0, ac = e.ac_bonus || 0;
      let s = "";
      if (h || d) s += `(${sgn(h)},${sgn(d)})`;
      if (ac) s += `${s ? " " : ""}[${sgn(ac)}]`;
      return s;
    },
    // esc() so activation descriptions with literal `*` (e.g. "吸収の矢 (3*100)")
    // render as text; bothOf joins ja/en with a literal "/" which esc leaves intact.
    activate: (e, L) => (e.activate ? esc(bothOf(L, "activation", e.activate)) : ""),
  },
  Artifact: {
    name: (e) => `[${esc(e.name?.ja)}](${artTarget(e)})<br>[${esc(e.name?.en)}](${artTarget(e)})`,
    "base_item.type_value": (e, L) => {
      const v = getPath(e, "base_item.type_value");
      return v == null ? "" : bothOf(L, "itemType", String(v));
    },
    "@dice": (e) => {
      const bd = e.base_dice;
      if (!bd) return "";
      let s = bd;
      const h = e.hit_bonus || 0, d = e.damage_bonus || 0;
      if (h || d) s += ` (${sgn(h)},${sgn(d)})`;
      return s;
    },
    "@ac": (e) => {
      const ba = e.base_ac, ab = e.ac_bonus;
      if (ba == null && !ab) return "";
      let s = ba != null ? String(ba) : "0";
      if (ab) s += ` [${sgn(ab)}]`;
      return s;
    },
    // esc() so activation descriptions with literal `*` (e.g. "吸収の矢 (3*100)")
    // render as text; bothOf joins ja/en with a literal "/" which esc leaves intact.
    activate: (e, L) => (e.activate ? esc(bothOf(L, "activation", e.activate)) : ""),
  },
  Dungeon: {
    name: (e) => biCell(e.name && e.name.ja, e.name && e.name.en),
    description: (e) => biCell(e.description && e.description.ja, e.description && e.description.en),
    "@depth": (e) => {
      const g = e.generation || {};
      if (!g.maxDepth && !g.minDepth) return "—";
      return `${g.minDepth}–${g.maxDepth}`;
    },
    "@position": (e) => (e.position ? `${e.position.wild_y}, ${e.position.wild_x}` : ""),
    "@objQuality": (e) => {
      const g = e.generation || {};
      return `${g.objGood ?? ""}%/${g.objGreat ?? ""}%`;
    },
    // 最深階の守護者・配置アイテムをゲーム内表記へ展開（守護者はモンスター詳細へのリンク、
    // アーティファクトは合成済みフルネームに★、ベースアイテムは baseitemInGameName で鑑定済表記）。
    "@finalFloor": (e) => {
      const ff = e.final_floor;
      if (!ff) return "—";
      const p = [];
      if (ff.guardian != null) {
        const m = MON_BY_ID.get(ff.guardian);
        p.push(`守護者/Guardian: ${m ? monLink(m) : `#${ff.guardian}`}`);
      }
      if (ff.object != null) {
        const b = D.Baseitem.find((x) => x.id === ff.object);
        const n = b ? baseitemInGameName(b) : null;
        p.push(`配置/Placed: ${n ? `${esc(n.ja)} / ${esc(n.en)}` : `object#${ff.object}`}`);
      }
      if (ff.artifact != null) {
        const a = ART_BY_ID.get(ff.artifact);
        p.push(`配置/Placed: ${a?.name ? `★[${esc(a.name.ja)} / ${esc(a.name.en)}](${artTarget(a)})` : `artifact#${ff.artifact}`}`);
      }
      return p.join(" ・ ") || "—";
    },
    "monsters.flagsMode": (e, L) => {
      const v = getPath(e, "monsters.flagsMode");
      return v ? bothOf(L, "monsterFlagsMode", v) : "—";
    },
  },
  Terrain: {
    "@symbol": (e) => symbolCell(e),
    name: (e) => biCell(e.name && e.name.ja, e.name && e.name.en),
    "symbol.color": (e, L) => {
      const c = getPath(e, "symbol.color");
      return c ? bothOf(L, "color", c) : "";
    },
    "symbol.lit": (e) => (getPath(e, "symbol.lit") ? "○" : ""),
    mimic: (e) => (e.mimic == null ? "" : esc(String(e.mimic))),
    "@special": (e, L) => {
      const p = [];
      if (e.trap) p.push(`trap: ${bothOf(L, "trapType", e.trap.type)}` + (e.trap.power != null ? ` (pow ${e.trap.power})` : ""));
      if (e.store) p.push(`store: ${bothOf(L, "storeType", e.store.type)}`);
      if (e.building) p.push(`building: ${e.building.type}`);
      if (e.pattern) p.push(`pattern: ${bothOf(L, "patternType", e.pattern.type)}`);
      if (e.convert) p.push(`convert: ${bothOf(L, "convertType", e.convert.type)}`);
      if (e.door && e.door.power != null) p.push(`door pow ${e.door.power}`);
      if (e.tunnel && e.tunnel.power != null) p.push(`tunnel pow ${e.tunnel.power}`);
      return esc(p.join("<br>"));
    },
    "@interactions": (e, L) => {
      const io = e.interactions;
      if (!io || typeof io !== "object") return "";
      const keys = Object.keys(io);
      if (!keys.length) return "";
      return esc(keys.map((k) => `${bothOf(L, "interactionKey", k)} → ${io[k]}`).join("<br>"));
    },
  },
};

const JOIN_LEGEND = {
  "Baseitem|@flags": "itemFlag",
  "Artifact|@flags": "itemFlag",
  "Terrain|@flags": "terrainFlag",
  "Dungeon|flags": "dungeonFlag",
  "Dungeon|monsters.flags": "monsterFlag",
  "Dungeon|generation.pit": "pitKind",
  "Dungeon|generation.nest": "nestKind",
  "Dungeon|monsters.symbols": null,
};

function joinArrayCell(cat, f, e, L) {
  let raw = f[0] === "@" ? e[f.slice(1)] : getPath(e, f);
  if (!Array.isArray(raw) || !raw.length) return "";
  const legName = JOIN_LEGEND[`${cat}|${f}`];
  if (legName === "itemFlag") raw = raw.filter((t) => !FLAG_SUPPRESS.has(t));
  const labels = raw.map((t) => (legName ? jaOf(L, legName, t) : String(t)));
  return esc(labels.join(", "));
}

function renderCell(cat, col, e, L) {
  const f = col.field;
  const H = HANDLERS[cat];
  if (H && H[f]) return H[f](e, L);
  switch (col.render) {
    case "plain": {
      const v = getPath(e, f);
      return v == null ? "" : esc(v);
    }
    case "dice": {
      const v = getPath(e, f);
      return !v || v === "0d0" ? "" : esc(v);
    }
    case "localized": {
      const o = getPath(e, f);
      return o ? biCell(o.ja, o.en) : "";
    }
    case "joinArray":
      return joinArrayCell(cat, f, e, L);
    case "symbol":
      return symbolCell(e);
    default: {
      const v = getPath(e, f);
      return v == null ? "" : esc(v);
    }
  }
}

// Columns dropped from the rendered tables. Baseitem/Artifact tables now live on
// per-type (per-tval) pages, so the Type/Subtype columns are constant/low-value per row.
const DROP = {
  Monster: new Set(["vision", "alertness", "evolve.to", "flavor.ja"]),
  Baseitem: new Set(["itemkind.type_value", "itemkind.subtype_value"]),
  // 一覧は概要列のみ（発動・能力フラグ・フレーバーは個別ページ Artifact-<id>-<slug> に掲載）
  Artifact: new Set(["base_item.type_value", "base_item.subtype_value", "activate", "@flags", "flavor"]),
};
const colsFor = (cat) => SPEC[cat].columns.filter((c) => !(DROP[cat] && DROP[cat].has(c.field)));

function renderTable(cat, cols, entries, L) {
  const headers = cols.map((c) => esc(`${c.ja} / ${c.en}`));
  const rows = entries.map((e) => cols.map((c) => renderCell(cat, c, e, L)));
  return mdTable(headers, rows);
}

// ---------- page furniture ----------

function pageHead(titleJa, titleEn, introJa, introEn) {
  return `# ${titleJa} / ${titleEn}\n\n${introJa}\n\n${introEn}\n`;
}

function legendBlocks(cat) {
  const s = SPEC[cat];
  if (!s.enumLegends.length) return "";
  const out = ["\n---\n\n### 凡例 / Legend\n"];
  for (const lg of s.enumLegends) {
    const rows = lg.values
      .map((v) => {
        // For the monster-ability legend, prefer the authoritative in-game names
        // (monster-power-table.cpp) so the legend matches the per-monster labels.
        const c = lg.name === "ability" ? ABILITY_CANON.get(v.token) : null;
        return `| \`${v.token}\` | ${esc(c ? c.ja : v.ja)} | ${esc(c ? c.en : v.en)} |`;
      })
      .join("\n");
    out.push(
      `<details>\n<summary>${esc(lg.titleJa)} / ${esc(lg.titleEn)} (${lg.values.length})</summary>\n\n` +
        `| Token | 日本語 | English |\n| --- | --- | --- |\n${rows}\n\n</details>\n`
    );
  }
  return out.join("\n");
}

function footer(cat) {
  const s = SPEC[cat];
  return (
    `\n---\n\n` +
    `> 🤖 このページは \`${s.sourceFile}\` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。\n` +
    `> This page is auto-generated from \`${s.sourceFile}\`. **Do not edit by hand** — changes are overwritten on regeneration.\n` +
    `> 生成 / Generated: ${STAMP}${COMMIT ? ` · hengband \`${COMMIT}\`` : ""} · \`tools/generate-wiki.mjs\`\n`
  );
}

const navBack = "[← モンスター一覧 / Back to index](Monsters)";

// ---------- category builders ----------

// Monsters carry far too much data for one wide table row, so the LIST pages
// show only key stats (with the name linking to a per-monster DETAIL page), and
// every monster gets its own detail page with the full information.

const MON_BY_ID = new Map(D.Monster.map((m) => [m.id, m]));
const TERR_BY_KEY = new Map(D.Terrain.map((f) => [f.key, f]));

// アーティファクト名をゲーム内表記のフルネームへ合成して差し替える。
// JSONC の name はベースアイテム名を含まない修飾部のみ（例:「ガラドリエルの」/ "of Galadriel"）。
// ゲーム内表記 (src/flavor/named-item-describer.cpp) は:
//   JA: FULL_NAME フラグ → 名前のみ ／ 『…』始まり → ベース名+『名前』 ／ それ以外 → 名前+ベース名
//   EN: FULL_NAME → 名前のみ ／ それ以外 → "The <ベース名> <名前>"
// ここで一括変換するので、以降の全消費箇所（Artifacts 表・クエスト報酬等）が in-game 表記になる。
const BASE_BY_KEY = new Map(D.Baseitem.map((b) => [`${b.itemkind?.type_value}|${b.itemkind?.subtype_value}`, b]));
{
  const stripMarkers = (s) => String(s || "").replace(/[&~]/g, "").replace(/\s+/g, " ").trim(); // "& Phial~" → "Phial"
  for (const a of D.Artifact) {
    if (!a || a.id === 0 || !a.name || (a.flags || []).includes("FULL_NAME")) continue;
    const base = BASE_BY_KEY.get(`${a.base_item?.type_value}|${a.base_item?.subtype_value}`);
    if (!base?.name) continue;
    const ja = String(a.name.ja || "");
    a.name = {
      ja: ja.startsWith("『") ? stripMarkers(base.name.ja) + ja : ja + stripMarkers(base.name.ja),
      en: `The ${stripMarkers(base.name.en)} ${String(a.name.en || "")}`.trim(),
    };
  }
}

// ベースアイテム名をゲーム内表記（鑑定済）へ変換する (src/flavor/tval-description-switcher.cpp 準拠)。
// JSONC の name はテンプレートの「%」置換部のみ（例: 薬 sv=SPEED → "スピード"、ゲーム内は「スピードの薬」）。
// FOOD は sv<32 がキノコ（%のキノコ）、以降は完成名。EN は "&"/"~" マーカーを除去。
const BASEITEM_NAME_WRAP = new Map([
  [40, ["%のアミュレット", "Amulet of %"]],
  [45, ["%の指輪", "Ring of %"]],
  [55, ["%の杖", "Staff of %"]],
  [65, ["%の魔法棒", "Wand of %"]],
  [66, ["%のロッド", "Rod of %"]],
  [70, ["%の巻物", "Scroll of %"]],
  [75, ["%の薬", "Potion of %"]],
]);
function baseitemInGameName(b) {
  const strip = (s) => String(s || "").replace(/[&~]/g, "").replace(/\s+/g, " ").trim();
  const ja = strip(b?.name?.ja);
  const en = strip(b?.name?.en);
  const tv = b?.itemkind?.type_value;
  const wrap = tv === 80 && b?.itemkind?.subtype_value < 32 ? ["%のキノコ", "Mushroom of %"] : BASEITEM_NAME_WRAP.get(tv);
  return wrap ? { ja: wrap[0].replace("%", ja), en: wrap[1].replace("%", en) } : { ja, en };
}

const ART_BY_ID = new Map(D.Artifact.map((a) => [a.id, a]));
// アーティファクト個別ページのターゲット名（モンスター詳細ページと同じ id+slug 方式）
const artTarget = (a) => `Artifact-${a.id}-${slugify(a.name?.en)}`;
const MON_BANDS = [[0, 4], [5, 9], [10, 19], [20, 29], [30, 39], [40, 49], [50, 69], [70, 99], [100, 9999]];

const slugify = (s) =>
  String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64) || "x";
const bandLabel = (lo, hi) =>
  hi >= 9999 ? `Lv${lo}up` : `Lv${String(lo).padStart(2, "0")}-${String(hi).padStart(2, "0")}`;
function bandOf(level) {
  const lv = level ?? 0;
  for (const [lo, hi] of MON_BANDS) if (lv >= lo && lv <= hi) return bandLabel(lo, hi);
  return null;
}
const monTarget = (m) => `Monster-${m.id}-${slugify(m.name && m.name.en)}`;
const monNameJaEn = (m) => `${esc(m.name && m.name.ja)} / ${esc(m.name && m.name.en)}`;
const monLink = (m) => `[${monNameJaEn(m)}](${monTarget(m)})`;

function monListTable(list) {
  const headers = ["ID", "記号 / Sym", "名前 / Name", "階層 / Lv", "希少度 / Rar", "速度 / Spd", "体力 / HP", "AC", "経験値 / Exp"];
  const rows = list.map((m) => [
    esc(m.id),
    symbolCell(m),
    `[${esc(m.name && m.name.ja)}](${monTarget(m)})<br>${esc(m.name && m.name.en)}`,
    esc(m.level),
    esc(m.rarity),
    esc(String(110 + (m.speed || 0))),
    esc(m.hit_point),
    esc(m.armor_class),
    esc(m.exp),
  ]);
  return mdTable(headers, rows);
}

// ---- detail pages mirror the in-game monster-recall (思い出) layout:
//      kind tags → one-line stats → 特性 → ドロップ → 打撃 → 特技(分類) → 耐性/無効 → lore.

const KIND_TAGS = ["UNIQUE", "QUESTOR", "HUMAN", "ORC", "TROLL", "GIANT", "DRAGON", "DEMON", "UNDEAD", "ANGEL", "AMBERITE", "QUANTUM", "ANIMAL", "NONLIVING", "EVIL", "GOOD"];

const BEHAVIOR_SET = new Set([
  "CAN_FLY", "CAN_SWIM", "AQUATIC", "PASS_WALL", "KILL_WALL", "REGENERATE", "INVISIBLE",
  "MULTIPLY", "POWERFUL", "COLD_BLOOD", "SMART", "STUPID", "NEVER_MOVE", "NEVER_BLOW",
  "OPEN_DOOR", "BASH_DOOR", "TAKE_ITEM", "KILL_ITEM", "MOVE_BODY", "KILL_BODY", "RIDING",
  "ELDRITCH_HORROR", "RAND_25", "RAND_50", "SHAPECHANGER", "EMPTY_MIND", "WEIRD_MIND",
]);
const SPAWN_SET = new Set(["FORCE_DEPTH", "FORCE_MAXHP", "FORCE_SLEEP", "FRIENDS", "ESCORT", "ESCORTS", "CHAMELEON", "KAGE", "TANUKI"]);

// Bilingual [ja, en] labels supplementing the specs.json legend (legend wins on conflict).
const SUP_LABEL = {
  MOVE_BODY: ["弱い敵を押しのける", "Pushes past weaker foes"],
  KILL_BODY: ["弱い敵を倒して進む", "Tramples weaker foes"],
  KILL_ITEM: ["アイテムを破壊", "Destroys items"],
  NEVER_BLOW: ["打撃を行わない", "Never attacks"],
  EMPTY_MIND: ["テレパシー感知不可", "Not sensed by telepathy"],
  WEIRD_MIND: ["テレパシー感知が稀", "Rarely sensed by telepathy"],
  RAND_25: ["不規則移動(25%)", "Erratic (25%)"],
  RAND_50: ["不規則移動(50%)", "Erratic (50%)"],
  SHAPECHANGER: ["姿を変える", "Shapechanger"],
  SPEAK_ALL: ["話す", "Speaks"],
  SPEAK_BATTLE: ["戦闘時に話す", "Speaks in battle"],
  SPEAK_FEAR: ["恐怖時に話す", "Speaks when afraid"],
  SPEAK_FRIEND: ["友好時に話す", "Speaks when friendly"],
  SPEAK_DEATH: ["死亡時に話す", "Speaks on death"],
  SPEAK_SPAWN: ["出現時に話す", "Speaks on spawn"],
  ATTR_MULTI: ["色が変化する", "Multi-hued"],
  ATTR_ANY: ["色不定", "Any color"],
  ATTR_CLEAR: ["周囲に紛れる色", "Clear color"],
  CHAR_CLEAR: ["周囲に紛れる文字", "Clear glyph"],
  ATTR_SEMIRAND: ["色が準ランダム", "Semi-random color"],
  FORCE_SLEEP: ["出現時は眠っている", "Spawns asleep"],
  FORCE_DEPTH: ["深度固定", "Force depth"],
  FORCE_MAXHP: ["最大体力固定", "Force max HP"],
  ESCORTS: ["護衛多数", "Has many escorts"],
  CHAMELEON: ["カメレオン", "Chameleon"],
  KAGE: ["あやしい影", "Shadowy (kage)"],
  TANUKI: ["擬態(たぬき)", "Mimic (tanuki)"],
  AURA_FIRE: ["火炎", "Fire"],
  AURA_COLD: ["冷気", "Cold"],
  AURA_ELEC: ["電撃", "Elec"],
  HAS_LITE_1: ["光源(弱)", "Carries light (weak)"],
  HAS_LITE_2: ["光源(強)", "Carries light (strong)"],
  SELF_LITE_1: ["発光(弱)", "Glows (weak)"],
  SELF_LITE_2: ["発光(強)", "Glows (strong)"],
  HAS_DARK_1: ["暗黒(弱)", "Carries darkness (weak)"],
  HAS_DARK_2: ["暗黒(強)", "Carries darkness (strong)"],
  SELF_DARK_1: ["暗黒纏い(弱)", "Shrouded in dark (weak)"],
  SELF_DARK_2: ["暗黒纏い(強)", "Shrouded in dark (strong)"],
  WILD_ONLY: ["荒野のみ", "Wilderness only"],
  WILD_TOWN: ["街", "Town"],
  WILD_ALL: ["荒野全域", "All wilderness"],
  WILD_WOOD: ["森", "Woods"],
  WILD_VOLCANO: ["火山", "Volcano"],
  WILD_MOUNTAIN: ["山", "Mountains"],
  WILD_SHORE: ["海岸", "Shore"],
  WILD_OCEAN: ["海洋", "Ocean"],
  WILD_GRASS: ["草原", "Grass"],
  WILD_SWAMP: ["沼", "Swamp"],
  ONLY_GOLD: ["金のみ落とす", "Drops only gold"],
  ONLY_ITEM: ["アイテムのみ落とす", "Drops only items"],
  DROP_60: ["60%で1個", "1 item (60%)"],
  DROP_90: ["90%で1個", "1 item (90%)"],
  DROP_1D2: ["アイテム1d2個", "1d2 items"],
  DROP_2D2: ["アイテム2d2個", "2d2 items"],
  DROP_3D2: ["アイテム3d2個", "3d2 items"],
  DROP_4D2: ["アイテム4d2個", "4d2 items"],
  DROP_GOOD: ["上質以上を落とす", "Drops good"],
  DROP_GREAT: ["特別品を落とす", "Drops great"],
  DROP_CORPSE: ["死体を残す", "Leaves corpse"],
  DROP_SKELETON: ["骨を残す", "Leaves skeleton"],
  DROP_COPPER: ["銅を落とす", "Drops copper"],
  DROP_SILVER: ["銀を落とす", "Drops silver"],
  DROP_GARNET: ["ガーネットを落とす", "Drops garnet"],
  DROP_GOLD: ["金塊を落とす", "Drops gold nugget"],
  DROP_OPAL: ["オパールを落とす", "Drops opal"],
  DROP_SAPPHIRE: ["サファイアを落とす", "Drops sapphire"],
  DROP_RUBY: ["ルビーを落とす", "Drops ruby"],
  DROP_DIAMOND: ["ダイヤモンドを落とす", "Drops diamond"],
  DROP_EMERALD: ["エメラルドを落とす", "Drops emerald"],
  DROP_MITHRIL: ["ミスリルを落とす", "Drops mithril"],
  DROP_ADAMANTITE: ["アダマンタイトを落とす", "Drops adamantite"],
  DROP_OBSIDIAN: ["黒曜石を落とす", "Drops obsidian"],
  WILD_WASTE: ["荒地", "Wasteland"],
  ONLY_ONE: ["1体のみ出現", "Only one exists"],
  NO_QUEST: ["クエスト対象外", "Never a quest target"],
  DIMINISH_MAX_DAMAGE: ["被ダメージ上限", "Caps damage taken per hit"],
};

// Summon-spell targets (S_<suffix>); legend labels win, this fills the rest.
const SUMMON = {
  MONSTER: ["モンスター", "a monster"], MONSTERS: ["モンスター複数", "monsters"], KIN: ["同族", "kin"],
  ANT: ["蟻", "ants"], SPIDER: ["蜘蛛", "spiders"], HOUND: ["ハウンド", "hounds"], HYDRA: ["ヒドラ", "hydras"],
  ANGEL: ["天使", "an angel"], DEMON: ["悪魔", "a demon"], UNDEAD: ["アンデッド", "undead"], DRAGON: ["ドラゴン", "a dragon"],
  HI_UNDEAD: ["強力なアンデッド", "greater undead"], HI_DRAGON: ["古代ドラゴン", "ancient dragons"],
  CYBER: ["サイバーデーモン", "cyberdemons"], AMBERITES: ["アンバーの王族", "Amberites"],
  UNIQUE: ["ユニーク", "a unique"], DEAD_UNIQUE: ["撃破済ユニーク", "a dead unique"],
};

const ELEMENT = {
  ACID: ["酸", "acid"], ELEC: ["電撃", "lightning"], FIRE: ["火炎", "fire"], COLD: ["冷気", "frost"],
  POIS: ["毒", "poison"], NETH: ["地獄", "nether"], LITE: ["閃光", "light"], DARK: ["暗黒", "darkness"],
  CONF: ["混乱", "confusion"], SOUN: ["轟音", "sound"], CHAO: ["カオス", "chaos"], DISE: ["劣化", "disenchant"],
  NEXU: ["因果混乱", "nexus"], TIME: ["時間逆転", "time"], INER: ["遅鈍", "inertia"], GRAV: ["重力", "gravity"],
  SHAR: ["破片", "shards"], PLAS: ["プラズマ", "plasma"], FORC: ["フォース", "force"], MANA: ["魔力", "mana"],
  NUKE: ["放射性廃棄物", "toxic waste"], DISI: ["分解", "disintegration"], VOID: ["虚無", "void"],
  ABYSS: ["深淵", "abyss"], WATE: ["水", "water"], ICEE: ["極寒", "ice"], METEOR: ["メテオ", "meteor"],
  DEATH: ["死", "death"], ROCK: ["岩石溶解", "rock remover"], WALL: ["岩石", "rock"],
};
const STATUS_LBL = {
  CONF: ["混乱", "confusion"], SLEEP: ["睡眠", "sleep"], FEAR: ["恐怖", "fear"], STUN: ["朦朧", "stun"],
  TELE: ["テレポート", "teleport"], INSTANTLY_DEATH: ["即死", "instant death"],
};
const SUP_ABILITY = {
  CAUSE_2: ["重傷の呪い", "Cause serious wounds"], CAUSE_3: ["致命傷の呪い", "Cause critical wounds"],
  DISPEL: ["魔力消去", "Dispel magic"], PSY_SPEAR: ["光の剣", "Psycho-spear"],
  FORGET: ["記憶消去", "Forget"], DARKNESS: ["暗闇", "Create darkness"], TRAPS: ["トラップ生成", "Create traps"],
  ANIM_DEAD: ["死者復活", "Animate dead"], SPECIAL: ["特別な行動", "Special"],
};

function flagLabel(L, t) {
  const hit = L.monsterFlag && L.monsterFlag.get(t);
  if (hit) return `${hit.ja}/${hit.en}`;
  if (SUP_LABEL[t]) return `${SUP_LABEL[t][0]}/${SUP_LABEL[t][1]}`;
  return t;
}
const elemPair = (suf) => (ELEMENT[suf] ? `${ELEMENT[suf][0]}/${ELEMENT[suf][1]}` : null);
function abilityLabel(L, t) {
  const canon = ABILITY_CANON.get(t);
  if (canon) return `${canon.ja}/${canon.en}`;
  const hit = L.ability && L.ability.get(t);
  if (hit) return `${hit.ja}/${hit.en}`;
  if (SUP_ABILITY[t]) return `${SUP_ABILITY[t][0]}/${SUP_ABILITY[t][1]}`;
  if (t.startsWith("S_")) {
    const s = SUMMON[t.slice(2)];
    return s ? `${s[0]}召喚/Summon ${s[1]}` : t;
  }
  const mm = t.match(/^(BR|BA|BO)_(.+)$/);
  if (mm && ELEMENT[mm[2]]) {
    const [ja, en] = ELEMENT[mm[2]];
    if (mm[1] === "BR") return `${ja}のブレス/${en} breath`;
    if (mm[1] === "BA") return `${ja}のボール/${en} ball`;
    return `${ja}のボルト/${en} bolt`;
  }
  return t;
}

const MONSTER_MAXHP = 30000;
const div = (n, d) => Math.trunc(n / d);
const parseDice = (s) => {
  const m = String(s || "").match(/^(\d+)d(\d+)$/);
  return m ? { n: Number(m[1]), s: Number(m[2]) } : null;
};
const diceRange = (base, dice = null, mult = 1, divisor = 1) => {
  const min = base + (dice ? div(dice.n * mult, divisor) : 0);
  const max = base + (dice ? div(dice.n * dice.s * mult, divisor) : 0);
  return { min: Math.max(1, min), max: Math.max(1, max), hpBased: false };
};
const maxHpOf = (m) => {
  const dice = parseDice(m.hit_point);
  return dice ? Math.min(MONSTER_MAXHP, dice.n * dice.s) : 0;
};
const isPowerful = (m) => Array.isArray(m.flags) && m.flags.includes("POWERFUL");
const pctMax = (dam, pct) => div(dam * pct, 100);
const resistedMax = (t, dam) => {
  const map = {
    ROCKET: 50,
    BR_ACID: 34, BR_ELEC: 34, BR_FIRE: 34, BR_COLD: 34, BR_POIS: 34, BR_NUKE: 34,
    BR_NETH: 75, BR_LITE: 50, BR_DARK: 50, BR_CONF: 62, BR_SOUN: 62, BR_CHAO: 75,
    BR_DISE: 75, BR_NEXU: 75, BR_SHAR: 75, BR_TIME: 50, BR_ABYSS: 50,
    BA_ACID: 34, BA_ELEC: 34, BA_FIRE: 34, BA_COLD: 34, BA_POIS: 34, BA_NUKE: 34,
    BA_NETH: 75, BA_WATE: 50, BA_DARK: 50, BA_LITE: 50, BA_CHAO: 75, BA_ABYSS: 50,
    BO_ACID: 34, BO_ELEC: 34, BO_FIRE: 34, BO_COLD: 34, BO_NETH: 75, BO_WATE: 50,
    BO_ICEE: 34, BO_LITE: 50, BO_ABYSS: 50,
  };
  return map[t] == null ? null : pctMax(dam, map[t]);
};
function monsterAbilityDamage(m, t, shootDice = null) {
  const hp = maxHpOf(m);
  const rlev = Math.max(Number(m.level) || 0, 1);
  const powerful = isPowerful(m);
  const breath = (base, cap) => ({ min: Math.max(1, Math.min(base, cap)), max: Math.max(1, Math.min(base, cap)), hpBased: true });
  const byHp = (n) => div(hp, n);
  switch (t) {
    case "ROCKET": return breath(byHp(4), 800);
    case "SHOOT": return shootDice ? diceRange(0, shootDice) : null;
    case "BR_ACID":
    case "BR_ELEC":
    case "BR_FIRE":
    case "BR_COLD": return breath(byHp(3), 1600);
    case "BR_POIS":
    case "BR_NUKE": return breath(byHp(3), 800);
    case "BR_NETH": return breath(byHp(6), 550);
    case "BR_LITE":
    case "BR_DARK": return breath(byHp(6), 400);
    case "BR_CONF":
    case "BR_SOUN": return breath(byHp(6), 450);
    case "BR_CHAO": return breath(byHp(6), 600);
    case "BR_DISE":
    case "BR_SHAR": return breath(byHp(6), 500);
    case "BR_NEXU": return breath(byHp(3), 250);
    case "BR_TIME": return breath(byHp(3), 150);
    case "BR_INER":
    case "BR_GRAV": return breath(byHp(6), 200);
    case "BR_PLAS":
    case "BR_DISI": return breath(byHp(6), 150);
    case "BR_FORC": return breath(byHp(6), 200);
    case "BR_MANA": return breath(byHp(3), 250);
    case "BR_VOID":
    case "BR_ABYSS": return { min: Math.max(1, byHp(3) > 250 ? 250 : byHp(6)), max: Math.max(1, byHp(3) > 250 ? 250 : byHp(6)), hpBased: true };
    case "BA_NUKE": return diceRange(rlev * (powerful ? 2 : 1), { n: 10, s: 6 });
    case "BA_CHAO": return diceRange(powerful ? rlev * 3 : rlev * 2, { n: 10, s: 10 });
    case "BA_ACID": return powerful ? diceRange(rlev * 4 + 50, { n: 10, s: 10 }) : diceRange(15, { n: 1, s: rlev * 3 });
    case "BA_ELEC": return powerful ? diceRange(rlev * 4 + 50, { n: 10, s: 10 }) : diceRange(8, { n: 1, s: div(rlev * 3, 2) });
    case "BA_FIRE": return powerful ? diceRange(rlev * 4 + 50, { n: 10, s: 10 }) : diceRange(10, { n: 1, s: div(rlev * 7, 2) });
    case "BA_COLD": return powerful ? diceRange(rlev * 4 + 50, { n: 10, s: 10 }) : diceRange(10, { n: 1, s: div(rlev * 3, 2) });
    case "BA_POIS": return diceRange(0, { n: 12, s: 2 }, powerful ? 2 : 1);
    case "BA_NETH": return diceRange(50 + rlev * (powerful ? 2 : 1), { n: 10, s: 10 });
    case "BA_WATE": return diceRange(50, { n: 1, s: powerful ? rlev * 3 : rlev * 2 });
    case "BA_MANA":
    case "BA_DARK":
    case "BA_LITE": return diceRange(rlev * 4 + 50, { n: 10, s: 10 });
    case "BA_VOID":
    case "BA_ABYSS": return diceRange(powerful ? rlev * 3 : rlev * 2, { n: 10, s: 10 });
    case "BA_METEOR": return diceRange(50 + div(rlev * 5, 2), { n: 3, s: rlev });
    case "DRAIN_MANA": return diceRange(rlev, { n: 1, s: rlev });
    case "MIND_BLAST": return diceRange(0, { n: 7, s: 7 });
    case "BRAIN_SMASH": return diceRange(0, { n: 12, s: 12 });
    case "CAUSE_1": return diceRange(0, { n: 3, s: 8 });
    case "CAUSE_2": return diceRange(0, { n: 8, s: 8 });
    case "CAUSE_3": return diceRange(0, { n: 10, s: 15 });
    case "CAUSE_4": return diceRange(0, { n: 15, s: 15 });
    case "BO_ACID": return diceRange(div(rlev, 3) * (powerful ? 2 : 1), { n: 7, s: 8 });
    case "BO_ELEC": return diceRange(div(rlev, 3) * (powerful ? 2 : 1), { n: 4, s: 8 });
    case "BO_FIRE": return diceRange(div(rlev, 3) * (powerful ? 2 : 1), { n: 9, s: 8 });
    case "BO_COLD": return diceRange(div(rlev, 3) * (powerful ? 2 : 1), { n: 6, s: 8 });
    case "BO_NETH": return diceRange(30 + div(rlev * 4, powerful ? 2 : 3), { n: 5, s: 5 });
    case "BO_WATE": return diceRange(div(rlev * 3, powerful ? 2 : 3), { n: 10, s: 10 });
    case "BO_MANA": return diceRange(50, { n: 1, s: div(rlev * 7, 2) });
    case "BO_PLAS": return diceRange(10 + div(rlev * 3, powerful ? 2 : 3), { n: 8, s: 7 });
    case "BO_ICEE": return diceRange(div(rlev * 3, powerful ? 2 : 3), { n: 6, s: 6 });
    case "BO_VOID":
    case "BO_ABYSS": return diceRange(10 + div(rlev * 3, powerful ? 2 : 3), { n: 13, s: 14 });
    case "BO_METEOR": return diceRange(30 + rlev * 2, { n: 1, s: rlev });
    case "BO_LITE": return diceRange(powerful ? 60 : 40, { n: 1, s: powerful ? rlev * 4 : rlev * 2 });
    case "MISSILE": return diceRange(div(rlev, 3), { n: 2, s: 6 });
    case "PSY_SPEAR": return diceRange(powerful ? 150 : 100, { n: 1, s: powerful ? rlev * 2 : div(rlev * 3, 2) });
    case "HAND_DOOM": return { special: "対象現在HP依存" };
    default: return null;
  }
}
function abilityWithDamage(m, L, t) {
  const base = abilityLabel(L, t);
  const d = monsterAbilityDamage(m, t);
  if (!d) return base;
  if (d.special) return `${base}（ダメージ: ${d.special}）`;
  const parts = d.hpBased ? [`最大${d.max}`] : [`ダメージ${d.min === d.max ? d.max : `${d.min}-${d.max}`}`];
  const rmax = resistedMax(t, d.max);
  if (rmax != null) parts.push(`耐性時最大${rmax}`);
  return `${base}（${parts.join("、")}）`;
}

function categorizeFlags(flags) {
  const cat = { kind: [], aura: [], behavior: [], spawn: [], light: [], immune: [], resist: [], nullify: [], weak: [], drop: [], other: [] };
  for (const t of flags) {
    if (KIND_TAGS.includes(t)) cat.kind.push(t);
    else if (t.startsWith("AURA_")) cat.aura.push(t);
    else if (t === "RES_ALL" || t === "REFLECTING" || t.startsWith("IM_")) cat.immune.push(t);
    else if (t === "RES_TELE") cat.nullify.push(t);
    else if (t.startsWith("RES_")) cat.resist.push(t);
    else if (/^NO_(CONF|FEAR|SLEEP|STUN)$/.test(t)) cat.nullify.push(t);
    else if (t.startsWith("HURT_")) cat.weak.push(t);
    else if (t.startsWith("DROP_") || t === "ONLY_GOLD" || t === "ONLY_ITEM") cat.drop.push(t);
    else if (t.startsWith("WILD_") || SPAWN_SET.has(t)) cat.spawn.push(t);
    else if (/^(HAS_LITE|SELF_LITE|HAS_DARK|SELF_DARK)_/.test(t)) cat.light.push(t);
    else if (BEHAVIOR_SET.has(t)) cat.behavior.push(t);
    else cat.other.push(t);
  }
  cat.kind.sort((a, b) => KIND_TAGS.indexOf(a) - KIND_TAGS.indexOf(b));
  return cat;
}
const resistItem = (L, t) =>
  t === "RES_ALL" ? "全て/everything"
  : t === "REFLECTING" ? "反射/reflection"
  : t.startsWith("IM_") ? (elemPair(t.slice(3)) || flagLabel(L, t))
  : t.startsWith("RES_") ? (elemPair(t.slice(4)) || flagLabel(L, t))
  : flagLabel(L, t);
const nullifyItem = (t) => {
  const k = t === "RES_TELE" ? "TELE" : t.replace(/^NO_/, "");
  return STATUS_LBL[k] ? `${STATUS_LBL[k][0]}/${STATUS_LBL[k][1]}` : t;
};
const weakItem = (t) => elemPair(t.replace(/^HURT_/, "")) || t;

function dropCountRange(flags) {
  let min = 0;
  let max = 0;
  if (flags.includes("DROP_60")) max += 1;
  if (flags.includes("DROP_90")) max += 1;
  for (const [flag, dice] of [["DROP_1D2", 1], ["DROP_2D2", 2], ["DROP_3D2", 3], ["DROP_4D2", 4]]) {
    if (!flags.includes(flag)) continue;
    min += dice;
    max += dice * 2;
  }
  return max > 0 ? { min, max } : null;
}

// Two-column category table; rows with no items are dropped.
function catTable(rows) {
  const rs = rows.filter(([, items]) => items && items.length);
  if (!rs.length) return "";
  return mdTable(["分類 / Category", "内容 / Details"], rs.map(([lab, items]) => [lab, esc(items.join(" ・ "))])) + "\n";
}

function monDetail(m, L) {
  const band = bandOf(m.level);
  const nav =
    `${symbolCell(m)} · ID ${m.id} · [モンスター索引 / Index](Monsters)` +
    (band ? ` · [${band} 一覧](Monsters-${band})` : "");
  const flags = Array.isArray(m.flags) ? m.flags : [];
  const cat = categorizeFlags(flags);

  let body = `# ${monNameJaEn(m)}\n\n${nav}\n\n`;

  // ［ユニーク/Unique］［邪悪/Evil］… kind tags, game-style
  if (cat.kind.length) body += cat.kind.map((t) => `**［${flagLabel(L, t)}］**`).join(" ") + "\n\n";

  // one-line stat table (思い出の先頭行に対応)
  const dm = String(m.hit_point || "").match(/^(\d+)d(\d+)$/);
  const hpCell =
    esc(m.hit_point) + (flags.includes("FORCE_MAXHP") && dm ? `（固定 ${Number(dm[1]) * Number(dm[2])}）` : "");
  body +=
    mdTable(
      ["体力 / HP", "AC", "速度 / Spd", "警戒度 / Alert", "感知 / Vision", "出現階 / Lv", "希少度 / Rar", "経験値 / Exp"],
      [[
        hpCell,
        esc(m.armor_class),
        `${sgn(m.speed || 0)}（${110 + (m.speed || 0)}）`,
        esc(m.alertness),
        `${esc(m.vision)}（${(m.vision || 0) * 10}ft）`,
        esc(m.level),
        esc(m.rarity),
        esc(m.exp),
      ]]
    ) + "\n";

  const notes = [];
  if (m.sex) notes.push(`性別 / Sex: ${bothOf(L, "sex", m.sex)}`);
  if (m.start_hp_percentage != null) notes.push(`初期体力 / Start HP: ${m.start_hp_percentage}%`);
  if (m.odds_correction_ratio != null) notes.push(`闘技場オッズ補正 / Arena odds: ${m.odds_correction_ratio}`);
  if (notes.length) body += `\n${notes.join(" ・ ")}\n`;

  const traitTbl = catTable([
    ["オーラ / Aura", cat.aura.map((t) => flagLabel(L, t))],
    ["行動 / Behavior", cat.behavior.map((t) => flagLabel(L, t))],
    ["出現 / Spawning", cat.spawn.map((t) => flagLabel(L, t))],
    ["光源 / Light", cat.light.map((t) => flagLabel(L, t))],
    ["その他 / Other", cat.other.map((t) => flagLabel(L, t))],
  ]);
  if (traitTbl) body += `\n## 特性 / Traits\n\n` + traitTbl;

  const dropBits = cat.drop.map((t) => flagLabel(L, t));
  if (dropBits.length || (m.artifacts || []).length) {
    body += `\n## ドロップ / Drops\n\n`;
    if (dropBits.length) body += `- ${esc(dropBits.join(" ・ "))}\n`;
    const dropRange = dropCountRange(cat.drop);
    if (dropRange) body += `- 通常ドロップ数 / Drop count: ${dropRange.min}-${dropRange.max}\n`;
    for (const ad of m.artifacts || []) {
      const art = ART_BY_ID.get(ad.drop_artifact_id);
      const an = art?.name ? `[${esc(art.name.ja)} / ${esc(art.name.en)}](${artTarget(art)})` : `#${ad.drop_artifact_id}`;
      body += `- ★ ${an} — ${esc(ad.drop_probability)}%\n`;
    }
  }

  if (Array.isArray(m.blows) && m.blows.length) {
    body += `\n## 打撃 / Blows\n\n`;
    for (const b of m.blows) {
      let s = bothOf(L, "blowMethod", b.method);
      if (b.effect && b.effect !== "HURT" && b.effect !== "FLAVOR") s += ` · ${bothOf(L, "blowEffect", b.effect)}`;
      if (b.damage_dice) s += ` — ${b.damage_dice}`;
      body += `- ${esc(s)}\n`;
    }
  }

  const sk = m.skill || {};
  const abil = Array.isArray(sk.list) ? sk.list : [];
  if (abil.length || sk.shoot) {
    const ac = { shoot: [], breath: [], attack: [], summon: [], other: [] };
    for (const t of abil) {
      if (t === "ROCKET") ac.shoot.push(abilityWithDamage(m, L, t));
      else if (t.startsWith("BR_")) ac.breath.push(abilityWithDamage(m, L, t));
      else if (t.startsWith("BA_") || t.startsWith("BO_") || t.startsWith("CAUSE_") ||
               ["MISSILE", "MIND_BLAST", "BRAIN_SMASH", "PSY_SPEAR", "HAND_DOOM", "DRAIN_MANA"].includes(t))
        ac.attack.push(abilityWithDamage(m, L, t));
      else if (t.startsWith("S_")) ac.summon.push(abilityLabel(L, t));
      else ac.other.push(abilityLabel(L, t));
    }
    if (sk.shoot) {
      const shoot = monsterAbilityDamage(m, "SHOOT", parseDice(sk.shoot));
      const dmg = shoot ? `（ダメージ${shoot.min === shoot.max ? shoot.max : `${shoot.min}-${shoot.max}`}）` : "";
      ac.shoot.unshift(`射撃/Shoot ${sk.shoot}${dmg}`);
    }
    const p = sk.probability ? `（使用率 / Rate: ${String(sk.probability).replace("_IN_", "/")}）` : "";
    body +=
      `\n## 特技 / Abilities ${p}\n\n` +
      catTable([
        ["発射 / Missiles", ac.shoot],
        ["ブレス / Breaths", ac.breath],
        ["攻撃魔法 / Attack spells", ac.attack],
        ["召喚魔法 / Summoning", ac.summon],
        ["その他魔法 / Other spells", ac.other],
      ]);
  }

  const resTbl = catTable([
    ["免疫 / Immunity", cat.immune.map((t) => resistItem(L, t))],
    ["耐性 / Resistance", cat.resist.map((t) => resistItem(L, t))],
    ["無効 / Nullifies", cat.nullify.map(nullifyItem)],
    ["弱点 / Weak to", cat.weak.map(weakItem)],
  ]);
  if (resTbl) body += `\n## 耐性・無効 / Resistances\n\n` + resTbl;

  if (m.evolve && m.evolve.to != null) {
    const tgt = MON_BY_ID.get(m.evolve.to);
    body += `\n## 進化 / Evolution\n\n${m.evolve.need_exp} exp → ${tgt ? monLink(tgt) : `#${m.evolve.to}`}\n`;
  }
  if (Array.isArray(m.escorts) && m.escorts.length) {
    body += `\n## 護衛 / Escorts\n\n`;
    for (const es of m.escorts) {
      const tgt = MON_BY_ID.get(es.escorts_id);
      body += `- ${tgt ? monLink(tgt) : `#${es.escorts_id}`} ×${esc(es.escort_num)}\n`;
    }
  }
  if (Array.isArray(m.final_summon) && m.final_summon.length) {
    body += `\n## 死亡時召喚 / On-death summons\n\n`;
    for (const fs of m.final_summon) {
      const tgt = MON_BY_ID.get(fs.id);
      const num =
        fs.min_num != null && fs.max_num != null
          ? fs.min_num === fs.max_num ? ` ×${fs.min_num}` : ` ×${fs.min_num}〜${fs.max_num}`
          : "";
      const prob = fs.probability != null ? ` — ${fs.probability}%` : "";
      body += `- ${tgt ? monLink(tgt) : `#${fs.id}`}${num}${prob}\n`;
    }
  }

  if (m.flavor && (m.flavor.ja || m.flavor.en)) {
    body += `\n## 解説 / Lore\n\n`;
    if (m.flavor.ja) body += `> ${esc(m.flavor.ja)}\n\n`;
    if (m.flavor.en) body += `> ${esc(m.flavor.en)}\n`;
  }
  return body + footer("Monster");
}

function buildMonster() {
  const all = D.Monster.filter((m) => m.id !== 0);
  const files = [];
  const links = [];
  for (const [lo, hi] of MON_BANDS) {
    const list = all
      .filter((m) => (m.level ?? 0) >= lo && (m.level ?? 0) <= hi)
      .sort((a, b) => (a.level - b.level) || (a.id - b.id));
    if (!list.length) continue;
    const label = bandLabel(lo, hi);
    const hiTxt = hi >= 9999 ? "∞" : hi;
    files.push({
      file: `Monsters-${label}.md`,
      content:
        pageHead(
          `モンスター (${label})`,
          `Monsters (${label})`,
          `出現階層 ${lo}〜${hiTxt} のモンスター（${list.length} 種）。名前をクリックすると個別の詳細ページが開きます。`,
          `Monsters native to dungeon level ${lo}–${hiTxt} (${list.length}). Click a name for its detail page.`
        ) +
        `\n${navBack}\n\n` +
        monListTable(list) +
        footer("Monster"),
    });
    links.push({ label, count: list.length });
  }
  const uniques = all
    .filter((m) => (m.flags || []).includes("UNIQUE"))
    .sort((a, b) => (a.level - b.level) || (a.id - b.id));
  files.push({
    file: "Monsters-Uniques.md",
    content:
      pageHead(
        "ユニークモンスター",
        "Unique Monsters",
        `ゲーム内に1体のみ存在する固有モンスター（${uniques.length} 体）。名前をクリックで詳細ページ。`,
        `One-of-a-kind boss monsters (${uniques.length}). Click a name for its detail page.`
      ) +
      `\n${navBack}\n\n` +
      monListTable(uniques) +
      footer("Monster"),
  });
  const idxRows = links.map((b) => `| [${b.label}](Monsters-${b.label}) | ${b.count} |`).join("\n");
  files.push({
    file: "Monsters.md",
    content:
      pageHead("モンスター一覧", "Monster List", SPEC.Monster.pageIntroJa, SPEC.Monster.pageIntroEn) +
      `\n全 ${all.length} 種。一覧表は主要ステータスのみを表示します。各モンスター名から個別の詳細ページ（全打撃・全フラグ・発動能力・進化・護衛・ドロップ・解説）へリンクします。\n` +
      `${all.length} entries. The list tables show key stats only — click a monster's name for its full detail page.\n\n` +
      `### 探す / Find a monster\n\n` +
      `- 🔤 **[記号から探す / Browse by symbol](Monsters-by-Symbol)** — 表示記号ごとにモンスターを一覧 / group monsters by their on-screen symbol\n` +
      `- 🔎 **[名前で検索（五十音）/ Search by name](Monsters-by-Name)** — 日本語名の読みで五十音順に整列。Ctrl+F で日英どちらも検索可 / gojūon-ordered index, searchable with Ctrl+F in either language\n` +
      `- 🛡️ **[耐性表 / Resistance table](Monster-Resistance)** — 名前・レベルで行、耐性名で列を絞り込み / filter rows and columns independently\n\n` +
      `### 階層帯別 / By level band\n\n` +
      `| 階層帯 / Level band | 種数 / Count |\n| --- | --- |\n${idxRows}\n| [ユニーク / Uniques](Monsters-Uniques) | ${uniques.length} |\n` +
      legendBlocks("Monster") +
      footer("Monster"),
  });
  return files;
}

function buildMonsterDetails() {
  const L = legends("Monster");
  return D.Monster.filter((m) => m.id !== 0).map((m) => ({ file: `${monTarget(m)}.md`, content: monDetail(m, L) }));
}

// ---- discovery: browse-by-symbol and search-by-name ----

const symTarget = (cp) => `Monsters-Symbol-${cp}`;
function codeChar(ch) {
  if (ch === " ") return "`(space)`";
  if (ch === "`") return "`` ` ``";
  return `\`${ch === "|" ? "\\|" : ch}\``;
}
function bestColor(list) {
  const cc = new Map();
  for (const m of list) { const c = (m.symbol && m.symbol.color) || "White"; cc.set(c, (cc.get(c) || 0) + 1); }
  let best = "White", bn = -1;
  for (const [c, n] of cc) if (n > bn) { bn = n; best = c; }
  return best;
}

function buildMonsterBySymbol() {
  const all = D.Monster.filter((m) => m.id !== 0);
  const groups = new Map();
  for (const m of all) {
    const ch = m.symbol && m.symbol.character != null && m.symbol.character !== "" ? m.symbol.character : "?";
    if (!groups.has(ch)) groups.set(ch, []);
    groups.get(ch).push(m);
  }
  const syms = [...groups.keys()].sort((a, b) => a.codePointAt(0) - b.codePointAt(0));
  const files = [];
  for (const ch of syms) {
    const cp = ch.codePointAt(0);
    const list = groups.get(ch).sort((a, b) => (a.level - b.level) || (a.id - b.id));
    files.push({
      file: `${symTarget(cp)}.md`,
      content:
        pageHead(
          `記号 ${codeChar(ch)} のモンスター`,
          `Monsters with symbol ${codeChar(ch)}`,
          `画面上で ${codeChar(ch)} と表示されるモンスター（${list.length} 種）。`,
          `Monsters displayed as ${codeChar(ch)} on screen (${list.length}).`
        ) +
        `\n[← 記号から探す / Browse by symbol](Monsters-by-Symbol) · [モンスター索引 / Index](Monsters)\n\n` +
        monListTable(list) +
        footer("Monster"),
    });
  }
  const picker = syms
    .map((ch) => {
      const cp = ch.codePointAt(0);
      const tile = symbolCell({ symbol: { character: ch, color: bestColor(groups.get(ch)) } });
      return `<a href="${symTarget(cp)}" title="${attrEsc(ch)} ×${groups.get(ch).length}">${tile}</a>`;
    })
    .join(" ");
  const rows = syms
    .map((ch) => {
      const cp = ch.codePointAt(0);
      const tile = symbolCell({ symbol: { character: ch, color: bestColor(groups.get(ch)) } });
      return `| <a href="${symTarget(cp)}">${tile}</a> | ${codeChar(ch)} | [${groups.get(ch).length}](${symTarget(cp)}) |`;
    })
    .join("\n");
  files.push({
    file: "Monsters-by-Symbol.md",
    content:
      pageHead(
        "記号から探す",
        "Browse Monsters by Symbol",
        "モンスターは画面上の表示記号（アルファベットや記号）で大まかに種別されます。探したい記号をクリックすると、その記号で表示されるモンスターの一覧へ移動します。",
        "Monsters are broadly grouped by the symbol they display on screen. Click a symbol to see every monster drawn with it."
      ) +
      `\n${picker}\n\n---\n\n| 記号 / Symbol | 文字 / Char | 種数 / Count |\n| --- | --- | --- |\n${rows}\n` +
      footer("Monster"),
  });
  return files;
}

// Gojūon (五十音) name index. Uses precomputed kana readings; groups by kana row.
const STRIP_LEAD = /^[\s　『』「」＜＞<>【】《》〈〉«»“”‘’"'（）()・＝=…‥、。,.\-—–~〜*★☆♪♂♀]+/;
const readingOf = (m) => (READINGS[m.id] != null ? READINGS[m.id] : (m.name && m.name.ja) || "");
const sortKeyOf = (m) => readingOf(m).replace(STRIP_LEAD, "");
// [anchorId, row label, hiragana codepoint lo, hi]
const GOJUON = [
  ["a", "あ", 0x3041, 0x304a], ["ka", "か", 0x304b, 0x3054], ["sa", "さ", 0x3055, 0x305e],
  ["ta", "た", 0x305f, 0x3069], ["na", "な", 0x306a, 0x306e], ["ha", "は", 0x306f, 0x307d],
  ["ma", "ま", 0x307e, 0x3082], ["ya", "や", 0x3083, 0x3088], ["ra", "ら", 0x3089, 0x308d],
  ["wa", "わ", 0x308e, 0x3093],
];
function rowOf(m) {
  const k = sortKeyOf(m);
  if (!k) return { id: "other", label: "他" };
  const c = k.codePointAt(0);
  if (c === 0x3094) return { id: "a", label: "あ" }; // ゔ → あ行
  for (const [id, label, lo, hi] of GOJUON) if (c >= lo && c <= hi) return { id, label };
  return { id: "other", label: "他" };
}

function buildMonsterByName() {
  const all = D.Monster.filter((m) => m.id !== 0);
  const groups = new Map();
  for (const m of all) {
    const { id, label } = rowOf(m);
    if (!groups.has(id)) groups.set(id, { label, list: [] });
    groups.get(id).list.push(m);
  }
  const order = ["a", "ka", "sa", "ta", "na", "ha", "ma", "ya", "ra", "wa", "other"];
  const rows = order.filter((r) => groups.has(r));
  for (const r of rows) groups.get(r).list.sort((a, b) => sortKeyOf(a).localeCompare(sortKeyOf(b), "ja") || a.id - b.id);
  const nav = rows.map((r) => `[${groups.get(r).label}](#name-${r})`).join(" ・ ");
  let body =
    pageHead(
      "名前で検索（五十音）",
      "Search Monsters by Name (Gojūon)",
      "全モンスターを日本語名の読みで五十音順に並べた索引です。行（あ・か・さ…）をクリックで移動、またはブラウザの検索（Ctrl+F / ⌘F）で日本語名・英語名のどちらでも探せます。名前をクリックすると詳細ページへ移動します。読みは形態素解析で自動生成しているため、一部不正確な場合があります。",
      "All monsters ordered by the reading of their Japanese name (gojūon / kana order). Jump by row (あ/か/さ…), or use browser find (Ctrl+F / ⌘F) to search by Japanese or English name. Readings are auto-generated by morphological analysis and may occasionally be imperfect."
    ) + `\n[記号から探す / Browse by symbol](Monsters-by-Symbol) · [モンスター索引 / Index](Monsters)\n\n${nav}\n`;
  for (const r of rows) {
    const g = groups.get(r);
    const heading = r === "other" ? "他（漢字・記号・英字 / other）" : `${g.label}行`;
    // Same column layout as the by-symbol / level-band lists (monListTable).
    body += `\n<a name="name-${r}"></a>\n\n## ${heading}（${g.list.length}）\n\n` + monListTable(g.list) + "\n";
  }
  return [{ file: "Monsters-by-Name.md", content: body + footer("Monster") }];
}

function buildBaseitem() {
  const L = legends("Baseitem");
  const cols = colsFor("Baseitem");
  const items = D.Baseitem.filter((i) => i.id !== 0);
  const groups = new Map();
  for (const it of items) {
    const tv = getPath(it, "itemkind.type_value");
    if (!groups.has(tv)) groups.set(tv, []);
    groups.get(tv).push(it);
  }
  const tvals = [...groups.keys()].sort((a, b) => a - b);
  const typeLabel = (tv) => (L.itemType && L.itemType.get(String(tv))) || { ja: `tval ${tv}`, en: `tval ${tv}` };
  const typeTarget = (tv) => `Items-${tv}-${slugify(typeLabel(tv).en)}`;
  const files = [];
  const idxRows = [];
  for (const tv of tvals) {
    const list = groups
      .get(tv)
      .sort((a, b) => (getPath(a, "itemkind.subtype_value") - getPath(b, "itemkind.subtype_value")) || (a.id - b.id));
    const lg = typeLabel(tv);
    files.push({
      file: `${typeTarget(tv)}.md`,
      content:
        pageHead(
          `${lg.ja}（tval ${tv}）`,
          `${lg.en} (tval ${tv})`,
          `種別「${lg.ja} / ${lg.en}」のベースアイテム（${list.length} 種）。`,
          `Base items of type ${lg.ja} / ${lg.en} (tval ${tv}) — ${list.length} entries.`
        ) +
        `\n[← アイテム種別一覧 / All item types](Items) · [🏠 ホーム / Home](Home)\n\n` +
        renderTable("Baseitem", cols, list, L) +
        legendBlocks("Baseitem") +
        footer("Baseitem"),
    });
    idxRows.push(`| [${bothOf(L, "itemType", String(tv))}](${typeTarget(tv)}) | ${tv} | [${list.length}](${typeTarget(tv)}) |`);
  }
  files.push({
    file: "Items.md",
    content:
      pageHead("ベースアイテム一覧", "Base Item List", SPEC.Baseitem.pageIntroJa, SPEC.Baseitem.pageIntroEn) +
      `\n全 ${items.length} 種を種別(tval)ごとのページに分割しています。種別名をクリックで各ページへ。 / ${items.length} base items, split into one page per item type (tval).\n\n` +
      `| 種別 / Type | tval | 種数 / Count |\n| --- | --- | --- |\n${idxRows.join("\n")}\n` +
      footer("Baseitem"),
  });
  return files;
}

function buildArtifact() {
  const cat = "Artifact";
  const L = legends(cat);
  const cols = colsFor(cat);
  const items = D.Artifact.filter((a) => a.id !== 0);
  const groups = new Map();
  for (const a of items) {
    const tv = getPath(a, "base_item.type_value");
    if (!groups.has(tv)) groups.set(tv, []);
    groups.get(tv).push(a);
  }
  const tvals = [...groups.keys()].sort((a, b) => a - b);
  const typeLabel = (tv) => (L.itemType && L.itemType.get(String(tv))) || { ja: `tval ${tv}`, en: `tval ${tv}` };
  const typeTarget = (tv) => `Artifacts-${tv}-${slugify(typeLabel(tv).en)}`;
  const files = [];
  const idxRows = [];
  for (const tv of tvals) {
    const list = groups.get(tv).sort((a, b) => a.id - b.id);
    const lg = typeLabel(tv);
    files.push({
      file: `${typeTarget(tv)}.md`,
      content:
        pageHead(
          `${lg.ja}のアーティファクト（tval ${tv}）`,
          `${lg.en} Artifacts (tval ${tv})`,
          `ベースが「${lg.ja} / ${lg.en}」(tval ${tv}) の固定アーティファクト（${list.length} 種）。名前をクリックすると個別ページ（発動能力・能力フラグ・解説を含む全データ）へ。`,
          `Fixed artifacts whose base item is ${lg.ja} / ${lg.en} (tval ${tv}) — ${list.length} entries. Click a name for its detail page (activation, flags and flavor).`
        ) +
        `\n[← アーティファクト種別一覧 / All artifact types](Artifacts) · [🏠 ホーム / Home](Home)\n\n` +
        renderTable(cat, cols, list, L) +
        footer(cat),
    });
    idxRows.push(`| [${bothOf(L, "itemType", String(tv))}](${typeTarget(tv)}) | ${tv} | [${list.length}](${typeTarget(tv)}) |`);
  }
  files.push({
    file: "Artifacts.md",
    content:
      pageHead("アーティファクト一覧", "Artifact List", SPEC.Artifact.pageIntroJa, SPEC.Artifact.pageIntroEn) +
      `\n全 ${items.length} 種をベースアイテムの種別(tval)ごとのページに分割しています。種別名をクリックで各ページへ、アーティファクト名をクリックで個別ページへ。 / ${items.length} fixed artifacts, split into one page per base-item type (tval); artifact names link to per-artifact detail pages.\n\n` +
      `| 種別 / Type | tval | 種数 / Count |\n| --- | --- | --- |\n${idxRows.join("\n")}\n` +
      footer("Artifact"),
  });
  return files;
}

// アーティファクト個別ページ（Artifact-<id>-<slug>.md）。一覧から外した発動能力・
// 能力フラグ・フレーバーを含む全データを1体1ページで掲載（モンスター詳細と同構成）。
function buildArtifactDetails() {
  const cat = "Artifact";
  const L = legends(cat);
  const typeLabel = (tv) => (L.itemType && L.itemType.get(String(tv))) || { ja: `tval ${tv}`, en: `tval ${tv}` };
  // 一覧と同じ描画関数(renderCell)を使い、ID/名前/種別/フレーバーは専用行・専用節にする
  const cols = SPEC[cat].columns.filter((c) => !["id", "name", "base_item.type_value", "base_item.subtype_value", "flavor"].includes(c.field));
  return D.Artifact.filter((a) => a.id !== 0).map((a) => {
    const tv = getPath(a, "base_item.type_value");
    const sv = getPath(a, "base_item.subtype_value");
    const lg = typeLabel(tv);
    const base = BASE_BY_KEY.get(`${tv}|${sv}`);
    const bn = base ? baseitemInGameName(base) : null;
    const rows = [["ID", String(a.id)]];
    rows.push(["種別 / Type", `[${esc(lg.ja)} / ${esc(lg.en)}](Artifacts-${tv}-${slugify(lg.en)})`]);
    rows.push(["ベースアイテム / Base item", bn ? `${esc(bn.ja)} / ${esc(bn.en)}` : `tval ${tv}, sval ${sv}`]);
    for (const c of cols) {
      const v = renderCell(cat, c, a, L);
      if (v !== "" && v != null) rows.push([`${esc(c.ja)} / ${esc(c.en)}`, v]);
    }
    const flavor = a.flavor ? `\n\n## 解説 / Flavor\n\n${esc(a.flavor.ja || "")}\n\n${esc(a.flavor.en || "")}\n` : "";
    return {
      file: `${artTarget(a)}.md`,
      // esc() で名前中の生 `*`（例: 'Excaliborg, the *thorny* bat'）のイタリック化を防ぐ
      content:
        `# ★${esc(a.name?.ja)} / ${esc(a.name?.en)}\n\n` +
        `[← ${lg.ja}のアーティファクト / ${lg.en} Artifacts](Artifacts-${tv}-${slugify(lg.en)}) ・ [アーティファクト種別一覧 / All types](Artifacts) ・ [🏠 ホーム / Home](Home)\n\n` +
        mdTable(["項目 / Field", "値 / Value"], rows) +
        flavor +
        footer(cat),
    };
  });
}

// Dungeons have many wide fields, so one row-per-dungeon table scrolls badly. Render
// each dungeon as a section instead: name heading + description + bulleted fields
// (empty/"—" fields omitted), with a jump index up top. 21 dungeons → compact page.
function buildDungeon() {
  const cat = "Dungeon";
  const L = legends(cat);
  const list = D.Dungeon.slice().sort((a, b) => a.id - b.id);
  const bulletCols = colsFor(cat).filter((c) => !["id", "name", "description"].includes(c.field));
  const anchor = (d) => `dg-${d.id}`;
  let body = pageHead("ダンジョン一覧", "Dungeon List", SPEC.Dungeon.pageIntroJa, SPEC.Dungeon.pageIntroEn);
  body += `\n${list.map((d) => `[${esc(d.name && d.name.ja)}](#${anchor(d)})`).join(" ・ ")}\n`;
  for (const d of list) {
    body += `\n<a name="${anchor(d)}"></a>\n\n## ${esc(d.name && d.name.ja)} / ${esc(d.name && d.name.en)}\n`;
    if (d.description && (d.description.ja || d.description.en)) {
      body += `\n> ${esc(d.description.ja)}<br>${esc(d.description.en)}\n`;
    }
    body += `\n- **ID**: ${d.id}\n`;
    for (const c of bulletCols) {
      const v = renderCell(cat, c, d, L);
      if (v && v.trim() && v.trim() !== "—") body += `- **${esc(c.ja)} / ${esc(c.en)}**: ${v}\n`;
    }
  }
  return [{ file: "Dungeons.md", content: body + legendBlocks(cat) + footer(cat) }];
}

function buildRace() {
  const races = loadPlayerRaces();
  const anchor = (r) => `race-${r.id}`;
  const japanesePart = (value) => String(value || "").split(/\s*\/\s*/)[0];
  const sustainTokens = ["TR_SUST_STR", "TR_SUST_INT", "TR_SUST_WIS", "TR_SUST_DEX", "TR_SUST_CON", "TR_SUST_CHR"];
  const resistanceOrder = [
    "ACID", "ELEC", "FIRE", "COLD", "POIS", "LITE", "DARK", "SHARDS", "BLIND",
    "CONF", "CHAOS", "NETHER", "SOUND", "NEXUS", "DISEN", "FEAR", "WATER",
  ];
  const otherOrder = [
    "TR_FREE_ACT", "TR_SEE_INVIS", "TR_HOLD_EXP", "TR_TELEPATHY", "TR_REGEN",
    "TR_SLOW_DIGEST", "TR_SPEED", "TR_LEVITATION", "TR_LITE_1",
  ];
  const intrinsicRank = (token) => {
    const match = token.match(/^TR_(RES|IM|VUL)_(.+)$/);
    if (match) {
      const element = resistanceOrder.indexOf(match[2]);
      const kind = { RES: 0, IM: 1, VUL: 2 }[match[1]];
      return [0, element < 0 ? resistanceOrder.length : element, kind, token];
    }
    const other = otherOrder.indexOf(token);
    return [1, other < 0 ? otherOrder.length : other, 0, token];
  };
  const compareRank = (a, b) => {
    const ar = intrinsicRank(a.token);
    const br = intrinsicRank(b.token);
    for (let i = 0; i < ar.length; i++) {
      const cmp = typeof ar[i] === "number" ? ar[i] - br[i] : ar[i].localeCompare(br[i]);
      if (cmp) return cmp;
    }
    return 0;
  };
  const intrinsicLabel = (entry) => {
    const match = entry.token.match(/^TR_(IM|VUL)_(.+)$/);
    if (!match) {
      if (entry.token === "TR_LITE_1") return biCell("永久光源", "Permanent Light");
      return entry.label;
    }
    const fallback = { DARK: ["暗黒", "Dark"] }[match[2]];
    const base = fallback ? biCell(...fallback) : entry.label;
    const prefix = match[1] === "IM" ? biCell("無効", "Imm") : biCell("弱点", "Vuln");
    return `${prefix}: ${base}`;
  };
  const intrinsicLabelJa = (entry) => {
    const match = entry.token.match(/^TR_(IM|VUL)_(.+)$/);
    if (!match) {
      if (entry.token === "TR_LITE_1") return "永久光源";
      return entry.labelJa;
    }
    const base = match[2] === "DARK" ? "暗黒" : entry.labelJa;
    return `${match[1] === "IM" ? "無効" : "弱点"}:${base}`;
  };
  const intrinsicColumns = [];
  const seenIntrinsics = new Set();
  for (const r of races) {
    for (const e of r.extraEntries) {
      if (e.token.startsWith("TR_SUST_") || seenIntrinsics.has(e.token)) continue;
      seenIntrinsics.add(e.token);
      intrinsicColumns.push({ token: e.token, label: intrinsicLabel(e), labelJa: intrinsicLabelJa(e) });
    }
  }
  intrinsicColumns.sort(compareRank);
  const resistanceColumns = intrinsicColumns.filter((c) => /^TR_(RES|IM|VUL)_/.test(c.token));
  const otherColumns = intrinsicColumns.filter((c) => !/^TR_(RES|IM|VUL)_/.test(c.token));
  const intrinsicCell = (r, token, japaneseOnly = false) => {
    const hits = r.extraEntries.filter((e) => e.token === token);
    if (!hits.length) return "";
    return hits.map((e) => [e.level, japaneseOnly ? e.condJa : e.cond].filter(Boolean).join(" ") || "○").join("<br>");
  };
  const statCell = (r, index) => {
    const value = sgn(r.stats[index]);
    const hits = r.extraEntries.filter((e) => e.token === sustainTokens[index]);
    if (!hits.length) return value;
    const sustain = hits.map((e) => {
      const condition = [e.level, e.condJa].filter(Boolean).join(" ");
      return `維持${condition ? ` (${condition})` : ""}`;
    }).join("<br>");
    return `${value}<br>${sustain}`;
  };
  const statRows = races.map((r) => [
    `[${esc(r.title.ja)}](#${anchor(r)})`,
    esc(r.symbol),
    ...r.stats.map((_, index) => statCell(r, index)),
    String(r.hp),
    `${r.exp}%`,
    `${r.infra * 10}ft`,
    japanesePart(LIFE_LABEL[r.life] || r.life),
    japanesePart(FOOD_LABEL[r.food] || r.food),
  ]);
  const skillRows = races.map((r) => [
    `[${esc(r.title.ja)}](#${anchor(r)})`,
    ...r.skills.map(sgn),
  ]);
  const skillHead = ["種族", "解除", "魔道具", "魔防", "隠密", "探索", "知覚", "打撃", "射撃"];
  const intrinsicRows = (columns) => races.map((r) => [
    `[${esc(r.title.ja)}](#${anchor(r)})`,
    ...columns.map((c) => intrinsicCell(r, c.token, true)),
  ]);
  let body =
    pageHead(
      "種族一覧",
      "Player Races",
      "プレイヤー種族の能力修正・技能修正・先天的特性・レイシャルパワーの一覧です。数値は `src/player/race-info-table.cpp`、説明は `src/birth/birth-explanations-table.cpp`、レイシャルパワーは `src/racial/race-racial-command-setter.cpp` から生成しています。",
      "Source-backed player race reference generated from the Hengband C++ tables."
    ) +
    `\n旧 spoiler wiki の「種族」ページ構成を参考にしつつ、値は本体ソースから抽出しています。 / Layout is inspired by the legacy spoiler wiki, but values are extracted from source code.\n\n` +
    `## 能力・基本値 / Stats\n\n` +
    mdTable(["種族", "記号", ...RACE_STAT.map(japanesePart), "HD", "経験", "赤外線", "生命", "食料"], statRows) +
    `\n\n## 技能修正 / Skill Modifiers\n\n` +
    mdTable(skillHead, skillRows) +
    `\n\n## 耐性 / Resistances\n\n` +
    `セルの \`○\` は最初から有効、\`LvN+\` はそのレベル以上で有効、職業名つきのものは該当条件でのみ有効です。値は \`src/player/race-info-table.cpp\` の \`extra_flags\` から生成しています。\n\n` +
    mdTable(["種族", ...resistanceColumns.map((c) => c.labelJa)], intrinsicRows(resistanceColumns)) +
    `\n\n## その他能力 / Other Intrinsics\n\n` +
    mdTable(["種族", ...otherColumns.map((c) => c.labelJa)], intrinsicRows(otherColumns)) +
    `\n\n## 種族別詳細 / Details\n`;

  for (const r of races) {
    const age = `${r.age[0]}+1d${r.age[1]}`;
    const male = `身長 ${r.male[0]}±${r.male[1]}%, 体重 ${r.male[2]}±${r.male[3]}%`;
    const female = `身長 ${r.female[0]}±${r.female[1]}%, 体重 ${r.female[2]}±${r.female[3]}%`;
    const classes = r.classes.length === D.ClassMagic.length ? "全職業 / All classes" : esc(r.classes.join(", "));
    const basics = [
      `記号 \`${esc(r.symbol)}\``,
      `HD ${r.hp}`,
      `経験 ${r.exp}%`,
      `赤外線 ${r.infra * 10}ft`,
      `生命 ${japanesePart(LIFE_LABEL[r.life] || r.life)}`,
      `食料 ${japanesePart(FOOD_LABEL[r.food] || r.food)}`,
    ].join(", ");
    const stats = RACE_STAT.map((label, index) => `${japanesePart(label)} ${statCell(r, index)}`).join(", ");
    const skills = skillHead.slice(1).map((label, index) => `${label} ${sgn(r.skills[index])}`).join(", ");
    const powerRows = r.powers.map((p) => [
      esc(p.name.ja),
      esc(p.min || ""),
      esc(p.cost || ""),
      esc(japanesePart(p.stat)),
      esc(p.fail || ""),
      esc(p.info || ""),
      esc(p.text.ja),
    ]);
    body +=
      `\n<a name="${anchor(r)}"></a>\n\n` +
      `### ${esc(r.title.ja)} / ${esc(r.title.en)}\n\n` +
      (r.explanation.ja || r.explanation.en ? `> ${esc(r.explanation.ja)}<br>${esc(r.explanation.en)}\n\n` : "") +
      `- **内部ID / Token**: \`${r.token}\` (${r.id})\n` +
      `- **基本値 / Basics**: ${basics}\n` +
      `- **能力値 / Stats**: ${stats}\n` +
      `- **技能 / Skills**: ${skills}\n` +
      `- **年齢 / Age**: ${age}\n` +
      `- **体格 / Body**: 男性 ${esc(male)} / 女性 ${esc(female)}\n` +
      `- **選択可能職業 / Legal classes**: ${classes}\n` +
      `- **先天的特性 / Intrinsics**: ${r.extra.length ? r.extra.join(", ") : "—"}\n`;
    if (powerRows.length) {
      body +=
        `\n` +
        mdTable(["レイシャルパワー", "レベル", "消費", "能力", "失敗率", "情報", "効果"], powerRows) +
        `\n`;
    }
  }
  body +=
    `\n## ソース / Sources\n\n` +
    `- \`src/player/race-info-table.cpp\`: 能力・技能・HD・経験・年齢・体格・赤外線・職業可否・生命/食料タイプ・先天的特性\n` +
    `- \`src/birth/birth-explanations-table.cpp\`: 種族説明文\n` +
    `- \`src/racial/race-racial-command-setter.cpp\`: レイシャルパワー\n` +
    `- \`src/wizard/spoiler-table.cpp\`: \`TR_*\` 特性の表示名\n` +
    `\n---\n\n` +
    `> 🤖 このページは Hengband 本体の C++ ソースから自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。\n` +
    `> Generated: ${STAMP}${COMMIT ? ` · hengband \`${COMMIT}\`` : ""} · \`tools/generate-wiki.mjs\`\n`;
  return [{ file: "Races.md", content: body }];
}

function buildFlatSingle(cat, file, titleJa, titleEn) {
  const L = legends(cat);
  const cols = colsFor(cat);
  // Dungeon id 0 (Wilderness) and Terrain id 0 (unknown grid) are real entries — keep all.
  const list = D[cat].slice().sort((a, b) => a.id - b.id);
  return [
    {
      file,
      content:
        pageHead(titleJa, titleEn, SPEC[cat].pageIntroJa, SPEC[cat].pageIntroEn) +
        "\n" +
        renderTable(cat, cols, list, L) +
        legendBlocks(cat) +
        footer(cat),
    },
  ];
}

// Per-spell level/cost/fail for the 3 technic realms (Music, Hissatsu, Hex).
// Since #5905 the values are the base values in SpellDefinitions.jsonc
// (learn_level / mana_cost / difficulty per spell); the old fixed table
// src/spell/technic-info-table.cpp (`technic_info`) was removed. Older sources
// without the base values fall back to that C++ table.
function parseTechnicInfo() {
  const realmNames = ["MUSIC", "HISSATSU", "HEX"];
  const out = new Map();
  for (const realm of D.Spell || []) {
    if (!realmNames.includes(realm.name)) continue;
    const entries = [];
    for (const book of realm.books || []) {
      for (const s of book.spells || []) {
        if (s.learn_level === undefined) continue;
        entries[Number(s.spell_id)] = { level: Number(s.learn_level), mana: Number(s.mana_cost), fail: Number(s.difficulty) };
      }
    }
    if (entries.length) out.set(realm.name, entries);
  }
  if (out.size === realmNames.length) return out;
  const src = readSource("src/spell/technic-info-table.cpp");
  const at = src.indexOf("technic_info");
  const body = extractBalanced(src, src.indexOf("{", src.indexOf("=", at)));
  splitTopLevel(body).forEach((block, i) => {
    if (!realmNames[i] || out.has(realmNames[i])) return;
    const entries = [...block.matchAll(/\{\s*(-?\d+)\s*,\s*(-?\d+)\s*,\s*(-?\d+)\s*,\s*(-?\d+)\s*\}/g)].map((m) => ({
      level: Number(m[1]),
      mana: Number(m[2]),
      fail: Number(m[3]),
    }));
    out.set(realmNames[i], entries);
  });
  return out;
}

function buildSpell() {
  const L = legends("Spell");
  const technicInfo = parseTechnicInfo();
  const realmLg = (realm) => (L.realmName && L.realmName.get(realm.name)) || { ja: realm.name, en: realm.name };
  const realmTarget = (realm) => `Spell-${realmLg(realm).en.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  const files = [];
  const idxRows = [];
  for (const realm of D.Spell) {
    const rlg = realmLg(realm);
    let rbody = "";
    let count = 0;
    let hasEffect = false;
    const tech = technicInfo.get(realm.name);
    for (const book of realm.books || []) {
      rbody += `\n## ${esc(book.name && book.name.ja)} / ${esc(book.name && book.name.en)}\n\n`;
      const headers = tech
        ? ["No.", "呪文名 / Spell", "習得Lv", "消費MP", "難度", "効果 / Effect", "詳細効果（ソース準拠）"]
        : ["No.", "呪文名 / Spell", "効果 / Effect", "詳細効果（ソース準拠）"];
      const rows = (book.spells || []).map((s) => {
        count++;
        const eff = SPELL_EFFECTS[`${realm.name}|${s.spell_tag}`] || "";
        if (eff) hasEffect = true;
        const row = [esc(s.spell_id), biCell(s.name && s.name.ja, s.name && s.name.en)];
        if (tech) {
          const t = tech[Number(s.spell_id)] || {};
          row.push(esc(t.level ?? "-"), esc(t.mana ?? "-"), esc(t.fail ?? "-"));
        }
        row.push(biCell(s.description && s.description.ja, s.description && s.description.en), esc(eff));
        return row;
      });
      rbody += mdTable(headers, rows) + "\n";
    }
    const effNote = hasEffect
      ? "「詳細効果」はゲームのソースコードから導出したレベル依存の効果値です（Lv=プレイヤーレベル）。"
      : "（このページの「詳細効果」は順次追記予定です。）";
    files.push({
      file: `${realmTarget(realm)}.md`,
      content:
        pageHead(
          `${rlg.ja}領域の呪文`,
          `${rlg.en} Realm Spells`,
          `${rlg.ja}領域（${rlg.en}）の呪文書と呪文一覧。${effNote}`,
          `Spellbooks and spells of the ${rlg.en} realm.`
        ) +
        `\n[← 呪文領域 一覧 / All realms](Spells) · [🏠 ホーム / Home](Home)\n` +
        rbody +
        footer("Spell"),
    });
    idxRows.push(`| [${bothOf(L, "realmName", realm.name)}](${realmTarget(realm)}) | ${count} |`);
  }
  files.push({
    file: "Spells.md",
    content:
      pageHead("呪文一覧", "Spell List", SPEC.Spell.pageIntroJa, SPEC.Spell.pageIntroEn) +
      `\n領域名をクリックすると、その領域の呪文書・呪文一覧ページへ移動します。各呪文にはソースコードから導出した「詳細効果」を順次追記しています。 / Click a realm for its spellbooks; each spell gets a source-derived "詳細効果" (detailed effect).\n\n` +
      `| 領域 / Realm | 呪文数 / Spells |\n| --- | --- |\n${idxRows.join("\n")}\n` +
      legendBlocks("Spell") +
      footer("Spell"),
  });
  return files;
}

// Cross-reference: spell_tag -> localized spell name, from SpellDefinitions.
// Keyed by "REALM|tag" (precise) with a tag-only fallback.
function buildSpellNameIndex() {
  const byKey = new Map();
  const byTag = new Map();
  for (const realm of D.Spell) {
    for (const book of realm.books || []) {
      for (const sp of book.spells || []) {
        if (!sp.spell_tag || !sp.name) continue;
        byKey.set(`${realm.name}|${sp.spell_tag}`, sp.name);
        byTag.set(sp.spell_tag, sp.name);
      }
    }
  }
  return (realm, tag) => byKey.get(`${realm}|${tag}`) || byTag.get(tag) || null;
}

// Technic realms (Music/Kendo/Hex) live in technic-info-table.cpp (global, class-independent),
// so they are absent from ClassMagicDefinitions. A caster class can still SELECT one at birth via
// realm1_choices/realm2_choices (currently only High-Mage → Hex); this appends such realms.
const TECHNIC_REALM_TOKENS = ["MUSIC", "HISSATSU", "HEX"];

function buildClassMagic() {
  const L = legends("ClassMagic");
  const classes = D.ClassMagic;
  const spellName = buildSpellNameIndex();
  const technicInfo = parseTechnicInfo();
  const spellRealmName = legends("Spell").realmName;
  const spellRealmByToken = new Map(D.Spell.map((r) => [r.name, r]));
  const realm1Choices = parseRealmChoices("realm1_choices");
  const realm2Choices = parseRealmChoices("realm2_choices");
  const oh = [
    "職業 / Class", "詠唱型 / Type", "能力値 / Stat", "籠手penalty / Glove",
    "失率上限 / Fail cap", "習得可 / Trainable", "初呪文Lv / 1st Lv", "鎧重量上限 / Armor wt",
  ];
  const orows = classes.map((c) => [
    bothOf(L, "classLabel", c.name),
    bothOf(L, "spellType", c.spell_type),
    bothOf(L, "magicStatus", c.magic_status),
    c.has_glove_mp_penalty ? "○" : "—",
    c.has_magic_fail_rate_cap ? "○" : "—",
    c.is_spell_trainable ? "○" : "—",
    String(c.first_spell_level),
    String(c.armour_weight_limit),
  ]);
  // Caster classes get their own page (spell tables per realm); the overview table
  // on the index links to them. Non-casting classes stay in the overview only.
  const isCaster = (c) => c.realms && c.realms.length;
  const classTarget = (c) => `Class-Magic-${c.name.toLowerCase().replace(/_/g, "-")}`;
  const files = [];
  for (const c of classes) {
    if (!isCaster(c)) continue;
    let cbody = "";
    for (const r of c.realms) {
      const rl = (L.realmLabel && L.realmLabel.get(r.name)) || { ja: r.name, en: String(r.name) };
      const spellSlug = String(rl.en).replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "");
      cbody += `\n## ${bothOf(L, "realmLabel", r.name)}\n\n`;
      cbody += `[📖 各呪文の効果・詳細効果 / Spell effects → ${esc(rl.ja)}領域](Spell-${spellSlug})\n\n`;
      const signed = (a) => (a > 0 ? `+${a}` : String(a));
      if (r.aptitude !== undefined) {
        let note = `得意さの段階 / Aptitude: **${signed(r.aptitude)}**`;
        if (r.aptitude_as_second !== undefined) note += `（第二領域 / as second realm: **${signed(r.aptitude_as_second)}**）`;
        if (r.overrides && r.overrides.length) {
          note += ` · 個別の段階 / Per-spell: ${r.overrides
            .map((o) => {
              const nm = spellName(r.name, o.spell_tag);
              return `${esc(nm ? nm.ja : o.spell_tag)} ${signed(o.aptitude)}`;
            })
            .join(", ")}`;
        }
        cbody += `${note}\n\n`;
      }
      const headers = ["呪文 / Spell", "習得Lv / Learn", "消費MP / Mana", "難易度 / Diff", "初回EXP率 / 1st-EXP"];
      const spellRows = (list) =>
        (list || []).map((sp) => {
          const nm = spellName(r.name, sp.spell_tag);
          return [
            nm ? biCell(nm.ja, nm.en) : esc(String(sp.spell_tag).replace(/_/g, " ")),
            esc(sp.learn_level),
            esc(sp.mana_cost),
            esc(sp.difficulty),
            esc(sp.first_cast_exp_rate),
          ];
        });
      if (r.spells_info_second) {
        cbody += `### 第一領域として選んだとき / As first realm\n\n` + mdTable(headers, spellRows(r.spells_info)) + "\n";
        cbody += `\n### 第二領域として選んだとき / As second realm\n\n` + mdTable(headers, spellRows(r.spells_info_second)) + "\n";
      } else {
        cbody += mdTable(headers, spellRows(r.spells_info)) + "\n";
      }
    }
    // Selectable technic realms (e.g. High-Mage's Hex): global spell tables, no per-class difficulty/EXP.
    const ownRealms = new Set(c.realms.map((r) => r.name));
    const chosen = new Set([...(realm1Choices.get(c.name) || []), ...(realm2Choices.get(c.name) || [])]);
    for (const rt of TECHNIC_REALM_TOKENS) {
      if (!chosen.has(rt) || ownRealms.has(rt)) continue;
      const rl = spellRealmName.get(rt) || { ja: rt, en: rt };
      const spellSlug = String(rl.en).replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const tech = technicInfo.get(rt) || [];
      cbody += `\n## ${esc(rl.ja)}/${esc(rl.en)}\n\n`;
      cbody += `[📖 各呪文の効果・詳細効果 / Spell effects → ${esc(rl.ja)}領域](Spell-${spellSlug})\n\n`;
      cbody += `${esc(rl.ja)}は技術（テクニック）領域のため、習得レベル・消費MP・難度は職業に依存しない共通値です（初回EXP率の設定はありません）。 / ${esc(rl.en)} is a technic realm; its learn level, mana and difficulty are class-independent.\n\n`;
      const techHeaders = ["呪文 / Spell", "習得Lv / Learn", "消費MP / Mana", "難度 / Diff"];
      const techRows = [];
      for (const book of spellRealmByToken.get(rt)?.books || []) {
        for (const sp of book.spells || []) {
          const t = tech[Number(sp.spell_id)] || {};
          techRows.push([
            sp.name ? biCell(sp.name.ja, sp.name.en) : esc(String(sp.spell_tag).replace(/_/g, " ")),
            esc(t.level ?? "-"),
            esc(t.mana ?? "-"),
            esc(t.fail ?? "-"),
          ]);
        }
      }
      cbody += mdTable(techHeaders, techRows) + "\n";
    }
    const lg = (L.classLabel && L.classLabel.get(c.name)) || { ja: c.name, en: c.name };
    files.push({
      file: `${classTarget(c)}.md`,
      content:
        pageHead(
          `${lg.ja}（クラス別魔法）`,
          `${lg.en} — Class Magic`,
          `職業「${lg.ja} / ${lg.en}」が扱える領域と各呪文の習得レベル・消費MP・難易度・初回EXP率の一覧。`,
          `Spells the ${lg.ja} / ${lg.en} class can learn, grouped by realm (learn level, mana cost, difficulty, first-cast EXP rate).`
        ) +
        `\n[← クラス別魔法 一覧 / All classes](Class-Magic) · [🏠 ホーム / Home](Home)\n` +
        cbody +
        legendBlocks("ClassMagic") +
        footer("ClassMagic"),
    });
  }
  // link caster class names in the overview to their page
  orows.forEach((row, i) => {
    if (isCaster(classes[i])) row[0] = `[${row[0]}](${classTarget(classes[i])})`;
  });
  files.push({
    file: "Class-Magic.md",
    content:
      pageHead("クラス別魔法", "Class Magic", SPEC.ClassMagic.pageIntroJa, SPEC.ClassMagic.pageIntroEn) +
      `\n## クラス概要 / Class Overview\n\n` +
      `詠唱職の職業名をクリックすると、その職業が扱える呪文の一覧ページへ移動します。 / Click a caster class name for its per-realm spell list.\n\n` +
      mdTable(oh, orows) +
      "\n" +
      legendBlocks("ClassMagic") +
      footer("ClassMagic"),
  });
  return files;
}

// ---- Character setup guides: classes, personalities, and Telmora arena.

const STAT_HEADERS = ["腕力 / STR", "知能 / INT", "賢さ / WIS", "器用 / DEX", "耐久 / CON", "魅力 / CHR"];
const SKILL_HEADERS = [
  "解除 / Disarm",
  "魔道具 / Device",
  "魔防 / Save",
  "隠密 / Stealth",
  "探索 / Search",
  "知覚 / Perception",
  "打撃 / Melee",
  "射撃 / Shooting",
];

function localizedVector(rel, symbol) {
  const src = readSource(rel);
  const at = src.indexOf(symbol);
  const body = extractBalanced(src, src.indexOf("{", at));
  return [...body.matchAll(/_\(\s*"((?:\\.|[^"\\])*)"\s*,\s*"((?:\\.|[^"\\])*)"\s*\)/gs)].map((m) => ({
    ja: cppUnescape(m[1]),
    en: cppUnescape(m[2]),
  }));
}

function parseClassInfo() {
  const src = readSource("src/player-info/class-info.cpp");
  const at = src.indexOf("class_info =");
  const body = extractBalanced(src, src.indexOf("{", at));
  const out = new Map();
  for (const entry of splitTopLevel(body)) {
    const parts = splitTopLevel(innerBraces(entry));
    const token = (parts[0] || "").replace("PlayerClassType::", "").trim();
    const data = splitTopLevel(innerBraces(parts[1] || ""));
    const stat = splitTopLevel(innerBraces(data[1] || "")).map(cppNumber);
    const nums = data.slice(2).map(cppNumber);
    out.set(token, {
      stat,
      skill: nums.slice(0, 8),
      skillPerLevel: nums.slice(8, 16),
      hitDie: nums[16],
      // 並びは c_mhp, c_exp, pet_upkeep_div, num, wgt, mul（src/player-info/class-info.h）
      exp: nums[17],
      petUpkeepDiv: nums[18],
    });
  }
  return out;
}

const CLASS_SLUG = (name) => name.toLowerCase().replace(/_/g, "-");
// Passive class traits granted by level, transcribed from `PlayerClass::tr_flags()`
// (src/player-base/player-class.cpp). These are ALWAYS-on class bonuses (distinct from the
// active 'U' powers and from equipment), so each class page lists them explicitly.
const CLASS_TRAITS = {
  WARRIOR: ["Lv30〜: 恐怖耐性", "Lv45〜: 急速回復"],
  SAMURAI: ["Lv30〜: 恐怖耐性"],
  PALADIN: ["Lv40〜: 恐怖耐性"],
  CHAOS_WARRIOR: ["Lv30〜: カオス耐性", "Lv40〜: 恐怖耐性"],
  MONK: ["Lv10〜: 加速 **+レベル/10**（重い鎧を装備しておらず、他に加速源が無い時）", "Lv25〜: 麻痺知らず（重い鎧を装備していない時）"],
  FORCETRAINER: ["Lv10〜: 加速 **+レベル/10**（重い鎧を装備しておらず、他に加速源が無い時）", "Lv25〜: 麻痺知らず（重い鎧を装備していない時）"],
  NINJA: [
    "常時: 遅消化、恐怖耐性、暗視（夜目・光源なしでも周囲が見える）",
    "軽装時（両手が空くか攻撃可能）: 加速 **+3**、さらに他の加速源が無ければ **+レベル/10**。逆に重い鎧を着ると加速 **−レベル/10** のペナルティ",
    "Lv20〜: 毒耐性",
    "Lv25〜: 麻痺知らず（両手ともふさわしい武器の時）、器用さ維持",
    "Lv30〜: 透明視認",
  ],
  MINDCRAFTER: ["Lv10〜: 恐怖耐性", "Lv20〜: 賢さ維持", "Lv30〜: 混乱耐性", "Lv40〜: テレパシー"],
  BARD: ["常時: 轟音耐性"],
  BERSERKER: ["常時: 腕力・器用さ・耐久の維持、急速回復、麻痺知らず、加速 **+2**", "Lv40〜: 反射"],
  MIRROR_MASTER: ["Lv40〜: 反射"],
  ELEMENTALIST: [
    "選択した元素系統に応じて耐性・免疫を得る（Lv1で耐性、Lv30で免疫または上位耐性）:",
    "炎系統 → 火炎耐性 → Lv30 火炎免疫",
    "氷系統 → 冷気耐性 → Lv30 冷気免疫",
    "空系統 → 電撃耐性 → Lv30 電撃免疫",
    "海系統 → 酸耐性 → Lv30 酸免疫",
    "闇系統 → 暗黒耐性 → Lv30 地獄耐性",
    "カオス系統 → 混乱耐性 → Lv30 カオス耐性",
    "地系統 → 破片耐性 → Lv30 反射",
    "瘴気系統 → 毒耐性 → Lv30 劣化耐性",
  ],
};
// Proficiency-rank labels (src/player/player-skill.cpp: skill_rank_str + *_EXP_* thresholds).
const SKILL_RANKS = ["[初心者]", "[入門者]", "[熟練者]", "[エキスパート]", "[達人]"]; // W: lines use this 0-4 index directly
const weaponExpRank = (exp) => (exp >= 8000 ? SKILL_RANKS[4] : exp >= 7000 ? SKILL_RANKS[3] : exp >= 6000 ? SKILL_RANKS[2] : exp >= 4000 ? SKILL_RANKS[1] : SKILL_RANKS[0]);
const ridingExpRank = (exp) => (exp >= 8000 ? SKILL_RANKS[4] : exp >= 5000 ? SKILL_RANKS[3] : exp >= 2000 ? SKILL_RANKS[2] : exp >= 500 ? SKILL_RANKS[1] : SKILL_RANKS[0]);

// Level-band titles per class (src/player-info/class-info.cpp player_titles; index = (lev-1)/5).
function parseClassTitles() {
  const src = readSource("src/player-info/class-info.cpp");
  const at = src.indexOf("player_titles =");
  const body = extractBalanced(src, src.indexOf("{", at));
  const out = new Map();
  for (const entry of splitTopLevel(body)) {
    const token = (entry.match(/PlayerClassType::(\w+)/) || [])[1];
    if (!token) continue;
    const titles = [...entry.matchAll(/_\(\s*"((?:\\.|[^"\\])*)"\s*,\s*"((?:\\.|[^"\\])*)"\s*\)/g)].map((m) => ({ ja: cppUnescape(m[1]), en: cppUnescape(m[2]) }));
    out.set(token, titles);
  }
  return out;
}

// Per-class realm choices (src/player/player-realm.cpp realm1_choices / realm2_choices).
// Returns Map<classToken, realmTokens[]>. The first realm is picked from realm1_choices; only
// MAGE/PRIEST/RANGER/WARRIOR_MAGE additionally pick a second realm from realm2_choices.
// NB: the C++ enum uses DAEMON but the jsonc/realmLabel legend uses DEMON — caller normalizes.
function parseRealmChoices(symbol) {
  const src = readSource("src/player/player-realm.cpp");
  const at = src.indexOf(symbol + " =");
  const body = extractBalanced(src, src.indexOf("{", at));
  const out = new Map();
  for (const entry of splitTopLevel(body)) {
    const token = (entry.match(/PlayerClassType::(\w+)/) || [])[1];
    if (!token) continue;
    const realms = [...entry.matchAll(/RealmType::(\w+)/g)].map((m) => (m[1] === "DAEMON" ? "DEMON" : m[1]));
    if (realms.length) out.set(token, realms);
  }
  return out;
}

// Per-class proficiency caps (lib/edit/ClassSkillDefinitions.jsonc). S:0=素手 1=二刀流 2=乗馬 3=盾 (exp scale);
// W: lines are per-weapon rank 0-4 — we surface the highest weapon rank the class can reach.
// Block headers are the class names used by that file, which differ from the jsonc class tokens
// for four classes (and two contain a space, which the old \w+ header pattern silently skipped —
// their data then bled into the preceding block). Keyed by BOTH the jsonc token and the N: index.
const SKILL_BLOCK_TOKEN = { HARPER: "BARD", KIHEI: "CAVALRY", KAJI: "SMITH" };
// ClassSkillDefinitions moved from the old text format (### name ### / S: / W: lines) to JSONC:
// classes[] in PlayerClassType order with id, weapons.{BOW,DIGGING,HAFTED,POLEARM,SWORD}.{start_ranks,max_ranks}[sval]
// and skills.{MARTIAL_ARTS,TWO_WEAPON,RIDING,SHIELD}.{start_exp,max_exp}. The map keeps the old shape
// (skills[0..3] = 素手/二刀流/乗馬/盾 in exp, weapons "tvalOffset|sval" -> rank) and is keyed by the
// class index and by the jsonc class token (D.ClassMagic order == PlayerClassType order).
const SKILL_ORDER = ["MARTIAL_ARTS", "TWO_WEAPON", "RIDING", "SHIELD"];
const WEAPON_TVAL_OFFSET = { BOW: 0, DIGGING: 1, HAFTED: 2, POLEARM: 3, SWORD: 4 };
function parseClassSkillCaps() {
  const data = load("ClassSkillDefinitions.jsonc");
  const out = new Map();
  for (const c of data.classes) {
    const s = {};
    SKILL_ORDER.forEach((key, k) => {
      const v = c.skills?.[key];
      if (v) s[k] = { start: Number(v.start_exp), max: Number(v.max_exp) };
    });
    // Full per-weapon caps: key "tvalOffset|sval" -> {start, max} (rank index 0-4).
    const weapons = new Map();
    let maxWeaponRank = 0;
    for (const [cat, offset] of Object.entries(WEAPON_TVAL_OFFSET)) {
      const w = c.weapons?.[cat];
      if (!w) continue;
      const starts = w.start_ranks || [];
      const maxes = w.max_ranks || [];
      for (let sval = 0; sval < Math.max(starts.length, maxes.length); sval++) {
        const start = Number(starts[sval] ?? 0);
        const max = Number(maxes[sval] ?? start);
        weapons.set(`${offset}|${sval}`, { start, max });
        maxWeaponRank = Math.max(maxWeaponRank, max);
      }
    }
    const entry = {
      sude: s[0]?.max ?? 0,
      nitouryu: s[1]?.max ?? 0,
      riding: s[2]?.max ?? 0,
      shield: s[3]?.max ?? 0,
      skills: s,
      maxWeaponRank,
      weapons,
    };
    const idx = Number(c.id);
    out.set(idx, entry);
    const token = D.ClassMagic[idx]?.name;
    if (token) out.set(token, entry);
  }
  return out;
}

// Real weapon baseitems (tval BOW..SWORD = 19..23) for the per-class weapon-proficiency list,
// grouped by category (label, tval). W: lines key weapons by "tvalOffset|sval" (offset = tval-19).
const WEAPON_CATEGORIES = [
  ["弓・射撃 / Bows", 19],
  ["掘削具 / Diggers", 20],
  ["鈍器 / Hafted", 21],
  ["長柄 / Polearms", 22],
  ["剣 / Swords", 23],
];
const WEAPON_ITEMS = D.Baseitem
  .filter((b) => b.itemkind && b.itemkind.type_value >= 19 && b.itemkind.type_value <= 23)
  .map((b) => ({ tval: b.itemkind.type_value, sval: b.itemkind.subtype_value, ja: b.name?.ja || "", en: b.name?.en || "" }))
  .sort((a, b) => a.tval - b.tval || a.sval - b.sval);

function parsePersonalities() {
  const src = readSource("src/player/player-personality.cpp");
  const at = src.indexOf("personality_info");
  const body = extractBalanced(src, src.indexOf("{", at));
  const exps = localizedVector("src/birth/birth-explanations-table.cpp", "personality_explanations");
  return splitTopLevel(body).map((entry, i) => {
    const data = splitTopLevel(innerBraces(entry));
    const title = cppStringPair(data[0] || "");
    const stat = splitTopLevel(innerBraces(data[1] || "")).map(cppNumber);
    const nums = data.slice(2).map(cppNumber);
    return {
      title,
      stat,
      skill: nums.slice(0, 8),
      hp: nums[8],
      sex: nums[10],
      explanation: exps[i] || { ja: "", en: "" },
    };
  });
}

function parseArenaEntries() {
  const src = readSource("src/market/arena-entry.cpp");
  const at = src.indexOf("ARENA_ENTRIES");
  const body = extractBalanced(src, src.indexOf("{", at));
  const monIds = enumConstantMap("src/system/enums/monrace/monrace-id.h", "enum class MonraceId");
  const itemKinds = enumConstantMap("src/object/tval-types.h", "enum class ItemKindType");
  const svalMaps = [
    "src/sv-definition/sv-amulet-types.h",
    "src/sv-definition/sv-food-types.h",
    "src/sv-definition/sv-potion-types.h",
    "src/sv-definition/sv-ring-types.h",
    "src/sv-definition/sv-rod-types.h",
    "src/sv-definition/sv-scroll-types.h",
    "src/sv-definition/sv-staff-types.h",
    "src/sv-definition/sv-wand-types.h",
  ].map((rel) => enumConstantMap(rel, "enum"));
  const svalValue = (tok) => {
    for (const m of svalMaps) if (m.has(tok)) return m.get(tok);
    return tok === "0" ? 0 : null;
  };
  const baseByKey = new Map(D.Baseitem.map((b) => [`${b.itemkind?.type_value}|${b.itemkind?.subtype_value}`, b]));
  return splitTopLevel(body).map((entry, i) => {
    const monTok = (entry.match(/MonraceId::([A-Z0-9_]+)/) || [])[1] || (entry.includes("MonraceList::empty_id()") ? "VICTORY" : "");
    const itemKindTok = (entry.match(/ItemKindType::([A-Z0-9_]+)/) || [])[1] || "";
    const svalTok = (entry.match(/,\s*(SV_[A-Z0-9_]+|0)\s*\}/) || [])[1] || "";
    const mon = MON_BY_ID.get(monIds.get(monTok));
    const tval = itemKinds.get(itemKindTok);
    const sval = svalValue(svalTok);
    const item = baseByKey.get(`${tval}|${sval}`);
    return { index: i + 1, monTok, itemKindTok, svalTok, mon, item };
  });
}

// Damage range (最小–最大) for a monster ability at a reference effective level (rlev=100:
// blue-mage Lv50 = plev*2, or a high-level source monster for ものまね). Breaths are HP-based,
// so the divisor/cap formula is returned instead. Non-damage abilities → "-".
const ABILITY_BREATH_HP = {
  ROCKET: [4, 800], BR_ACID: [3, 1600], BR_ELEC: [3, 1600], BR_FIRE: [3, 1600], BR_COLD: [3, 1600],
  BR_POIS: [3, 800], BR_NUKE: [3, 800], BR_NETH: [6, 550], BR_LITE: [6, 400], BR_DARK: [6, 400],
  BR_CONF: [6, 450], BR_SOUN: [6, 450], BR_CHAO: [6, 600], BR_DISE: [6, 500], BR_SHAR: [6, 500],
  BR_NEXU: [3, 250], BR_TIME: [3, 150], BR_INER: [6, 200], BR_GRAV: [6, 200], BR_PLAS: [6, 150],
  BR_DISI: [6, 150], BR_FORC: [6, 200], BR_MANA: [3, 250],
};
function abilityPowerRange(token) {
  if (ABILITY_BREATH_HP[token]) return `HP÷${ABILITY_BREATH_HP[token][0]}（上限${ABILITY_BREATH_HP[token][1]}）`;
  if (token === "BR_VOID" || token === "BR_ABYSS") return "HP÷3>250なら250, 他はHP÷6";
  const d = monsterAbilityDamage({ level: 100, hit_point: "1d1" }, token);
  if (!d || d.hpBased) return "-";
  return d.min === d.max ? String(d.max) : `${d.min}–${d.max}`;
}

// Individual per-class pages (Class-<slug>.md). Deterministic sections (stats, skills,
// proficiency caps, titles, magic summary) are generated from source; the class-specific
// mechanics prose is grafted from tools/class/Class-<slug>.md (source-derived, JP-only).
function buildClassPages() {
  const L = legends("ClassMagic");
  const classInfo = parseClassInfo();
  const titles = parseClassTitles();
  const skillCaps = parseClassSkillCaps();
  const realm1Choices = parseRealmChoices("realm1_choices");
  const realm2Choices = parseRealmChoices("realm2_choices");
  const classExps = localizedVector("src/birth/birth-explanations-table.cpp", "class_explanations");
  const nav = "[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)";
  const readClassProse = (token) => {
    try {
      return readFileSync(join(__dirname, "class", `Class-${CLASS_SLUG(token)}.md`), "utf8").replace(/\r?\n/g, "\n").trim();
    } catch {
      return "";
    }
  };

  return D.ClassMagic.map((c, i) => {
    const token = c.name;
    const info = classInfo.get(token) || {};
    const lbl = L.classLabel.get(token) || { ja: token, en: token };
    const caps = skillCaps.get(token) || {};
    const slug = CLASS_SLUG(token);
    const isCaster = !!(c.realms && c.realms.length);
    const magicType = bothOf(L, "spellType", c.spell_type);
    const magicStat = bothOf(L, "magicStatus", c.magic_status);
    const realms = c.realms?.length ? c.realms.map((r) => bothOf(L, "realmLabel", r.name)).join(", ") : "-";

    // Full per-weapon proficiency list (initial + cap rank), grouped by category.
    const weaponRows = [];
    for (const [catLabel, tval] of WEAPON_CATEGORIES) {
      for (const it of WEAPON_ITEMS) {
        if (it.tval !== tval) continue;
        const cap = caps.weapons?.get(`${tval - 19}|${it.sval}`);
        if (!cap) continue;
        weaponRows.push([catLabel, esc(it.ja), SKILL_RANKS[cap.start] ?? "-", SKILL_RANKS[cap.max] ?? "-"]);
      }
    }

    const out = [`# ${esc(lbl.ja)} / ${esc(lbl.en)}`, "", nav, "", "## 概要", "", esc(classExps[i]?.ja || "")];
    const prose = readClassProse(token);
    if (prose) out.push("", prose);

    // ものまね師: ものまね難度表（monster_powers の manefail=ものまね基本失敗率、manedam=威力）。
    if (token === "IMITATOR" && MONSTER_POWERS.length) {
      const imRows = [...MONSTER_POWERS]
        .sort((a, b) => a.manefail - b.manefail || a.ja.localeCompare(b.ja))
        .map((p) => [esc(p.ja), esc(abilityPowerRange(p.token)), esc(p.manefail)]);
      out.push(
        "",
        "## ものまね難度表",
        "",
        "ものまね（マネ）で再現できるモンスター能力ごとの **難度** と **威力**（`src/mspell/monster-power-table.cpp` の `monster_powers`）。**難度**は `manefail`（ものまねの基本失敗率）で、実際の失敗率はここから器用さ・レベル差・朦朧などで増減する。",
        "",
        "**威力の注意**: ものまねの実ダメージは、**まねた相手モンスターが与えたダメージをそのまま使う**（`倍返し` で2倍）ため、相手モンスターに依存する。下表の **威力(最小–最大)** は青魔法と同じ計算式を有効レベル100相当（高レベルの相手をまねた場合）で評価した基準範囲で、`manedam` による難度計算の基準ともほぼ一致する。**ブレスは相手の現在HP依存**のため `HP÷N（上限C）` で併記。回復・加速・召喚などレベル依存の効果は、ものまね時は**使用者（ものまね師）のレベル**で計算される。`-` は非ダメージ能力。",
        "",
        `<details>\n<summary>全 ${imRows.length} 種のものまね難度を表示（難度順）</summary>\n\n` +
          mdTable(["能力 / Ability", "威力(最小–最大)", "難度"], imRows) +
          `\n\n</details>`
      );
    }

    // 青魔道師: full blue-magic list with learn level / MP / difficulty / power range (monster_powers).
    if (token === "BLUE_MAGE" && MONSTER_POWERS.length) {
      const bmRows = [...MONSTER_POWERS]
        .sort((a, b) => a.level - b.level || a.mana - b.mana || a.ja.localeCompare(b.ja))
        .map((p) => [esc(p.ja), esc(p.level), esc(p.mana), esc(p.fail), esc(abilityPowerRange(p.token))]);
      out.push(
        "",
        "## 青魔法一覧",
        "",
        "青魔道師が習得しうる青魔法（＝モンスターの特殊能力）の一覧（`src/mspell/monster-power-table.cpp` の `monster_powers`）。**難度**はその呪文の基本失敗率で、ここからレベル差・能力値(知能)・装備などで増減した値が実際の失敗率になる。",
        "",
        "**独自のレベル計算**: 青魔道師の呪文ダメージは、術者レベルではなく **有効レベル = プレイヤーレベル × 2** で計算される（`monspell_bluemage_damage` が `plev * 2` を渡す）。したがって同レベルの他職より各呪文の威力が高い。ダメージ式は [モンスターの攻撃魔法](Analysis-MonsterSpells) に、この有効レベルを代入して求める。",
        "",
        "**威力** 列はダメージの **最小値–最大値**（両手武器なし・プレイヤー**Lv50**＝有効レベル100・非powerful での計算値）。ダイスの振れ幅が範囲になる。**ブレス系は術者の現在HP依存**のため、`HP÷N（上限C）` の式で併記する（例: 火炎のブレス=`HP÷3`、上限1600）。`-` は非ダメージ呪文。",
        "",
        `<details>\n<summary>全 ${bmRows.length} 種の青魔法を表示（習得Lv順）</summary>\n\n` +
          mdTable(["青魔法 / Spell", "習得Lv", "消費MP", "難度", "威力(最小–最大)"], bmRows) +
          `\n\n</details>`
      );
    }

    // 鍛冶師: 完全なエッセンス抽出/付加の列挙（例示ではなく全件）。
    if (token === "SMITH" && SMITH_EFFECTS.length) {
      const catOrder = ["ENCHANT", "PVAL", "WEAPON_ATTR", "SLAYING", "RESISTANCE", "ABILITY", "ESP", "ETC", "ACTIVATION"];
      const effRows = [...SMITH_EFFECTS]
        .sort((a, b) => catOrder.indexOf(a.category) - catOrder.indexOf(b.category) || a.cost - b.cost)
        .map((e) => {
          const uniq = [...new Set(e.essences)];
          const need = uniq.length <= 1 ? `${uniq[0] ?? "-"} ×${e.cost}` : `${uniq.join("・")} 各×${e.cost}`;
          return [esc(e.ja), esc(SMITH_CATEGORY_JA[e.category] || e.category), esc(need)];
        });
      out.push(
        "",
        "## エッセンス付加：全効果一覧",
        "",
        `付加できる効果の**全 ${effRows.length} 種**（\`src/smith/smith-tables.cpp\`）。「必要エッセンス」は付加1回あたりの消費量で、複数種を要求する効果はそれぞれ同数を消費する。「数値」カテゴリ（能力値・スピード等の pval 効果）は付加する値ぶん、この量を繰り返し消費する。矢弾に付ける場合の消費は 1/10。「発動」は対応するランダムアーティファクト発動を付与する。`,
        "",
        `<details>\n<summary>全 ${effRows.length} 効果を表示（分類順）</summary>\n\n` +
          mdTable(["効果", "分類", "必要エッセンス（1回あたり）"], effRows) +
          `\n\n</details>`
      );
      const essRows = SMITH_ESSENCES.map((e) => `\`${esc(e.ja)}\``).join(" ・ ");
      out.push(
        "",
        "## 抽出できるエッセンス一覧",
        "",
        `エッセンス抽出は、魔法のかかった武器・防具・矢弾を「無効化」し、その装備が持っていた能力を下記のエッセンスとして取り出す。取り出せるエッセンスは次の**全 ${SMITH_ESSENCES.length} 種**（\`src/smith/smith-tables.cpp\` の名称テーブル）。上の付加効果は、これらのエッセンスを消費して実現される。`,
        "",
        essRows
      );
      // 抽出量の明細（essence_drain_info_table）: 装備の各能力フラグ→得られるエッセンス＋基準量。
      if (SMITH_DRAIN.length) {
        const dRows = [...SMITH_DRAIN]
          .sort((a, b) => b.amount - a.amount || [...new Set(a.essences)].join("").localeCompare([...new Set(b.essences)].join("")))
          .map((d) => {
            const uniq = [...new Set(d.essences)];
            const need = uniq.length <= 1 ? `${uniq[0]} ×${d.amount}` : `${uniq.join("・")} 各×${d.amount}`;
            return [esc(d.ja ? `${d.ja}（\`${d.flag}\`）` : `\`${d.flag}\``), esc(need)];
          });
        out.push(
          "",
          "## エッセンス抽出量（能力別）",
          "",
          `どの装備能力（フラグ）から何のエッセンスがどれだけ取れるかの明細（\`essence_drain_info_table\`）。**量は基準値**で、実際の抽出量は次のように決まる: **能力値・加速など pval を持つ能力は「量 × その pval」**、スレイ・耐性・発動などの二値フラグは「量 × 1」。命中・ダメージ・打撃ダイスの増加分は \`攻撃\` を、AC・AC修正の増加分は \`防御\` を、増加1につき10ぶん得る。免疫は1つにつき \`免疫\` を100得る。最後に個数を掛け、呪い・マイナス効果の係数（\`dec/4\`）を掛け、矢弾はさらに1/10される。フラグが無い/抽出量0の能力（\`TR_IGNORE_*\`・発動・呪い等）はエッセンスにならない。`,
          "",
          `<details>\n<summary>抽出量の明細（全 ${dRows.length} 能力）</summary>\n\n` +
            mdTable(["装備の能力（フラグ）", "得られるエッセンス（基準量）"], dRows) +
            `\n\n</details>`
        );
      }
    }

    out.push(
      "",
      "## 基礎スペック",
      "",
      mdTable(
        ["項目 / Item", "値 / Value"],
        [
          ...STAT_HEADERS.map((h, k) => [h, sgn((info.stat || [])[k] ?? 0)]),
          ["HPダイス / Hit die", String(info.hitDie ?? "")],
          ["経験値倍率 / Exp factor", `${info.exp ?? ""}%`],
          ["ペット維持除数 / Pet upkeep divisor", String(info.petUpkeepDiv ?? "")],
        ]
      ),
      "",
      "## 技能補正",
      "",
      "`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。",
      "",
      mdTable(
        ["技能 / Skill", "基礎 / Base", "成長 / Growth"],
        SKILL_HEADERS.map((h, k) => [h, sgn((info.skill || [])[k] ?? 0), sgn((info.skillPerLevel || [])[k] ?? 0)])
      ),
      "",
      "## 習熟度の上限",
      "",
      "各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.jsonc`）。武器種ごとの内訳は次節「武器熟練度」を参照。",
      "",
      mdTable(
        ["技能 / Skill", "上限ランク / Cap"],
        [
          ["素手（マーシャルアーツ） / Martial arts", weaponExpRank(caps.sude ?? 0)],
          ["二刀流 / Dual wielding", weaponExpRank(caps.nitouryu ?? 0)],
          ["乗馬 / Riding", ridingExpRank(caps.riding ?? 0)],
          ["盾 / Shield", weaponExpRank(caps.shield ?? 0)],
        ]
      ),
      "",
      "## 武器熟練度",
      "",
      "武器種ごとの初期ランクと到達できる上限ランク（`lib/edit/ClassSkillDefinitions.jsonc` の `weapons` 定義）。ランクは [初心者] < [入門者] < [熟練者] < [エキスパート] < [達人]。",
      "",
      `<details>\n<summary>全 ${weaponRows.length} 種の武器熟練度を表示</summary>\n\n` +
        mdTable(["分類 / Category", "武器 / Weapon", "初期 / Initial", "上限 / Cap"], weaponRows) +
        `\n\n</details>`,
      "",
      "## 魔法・特殊能力",
      "",
      `- 魔法種別 / Magic type: ${magicType}`,
      `- 詠唱能力値 / Spellcasting stat: ${magicStat}`
    );
    if (isCaster) {
      const r1 = realm1Choices.get(token);
      const r2 = realm2Choices.get(token);
      const fmt = (arr) => arr.map((t) => (t === "HEX" ? "呪術/Hex" : bothOf(L, "realmLabel", t))).join(", ");
      if (r1 && r1.length && r2 && r2.length) {
        out.push(`- 使用できる魔法領域: **最大2つ**（第一領域は必須、第二領域は任意で追加）`);
        out.push(`- 第一領域 / First realm: ${fmt(r1)}${r1.length === 1 ? "（固定）" : "（この中から1つを生成時に選択）"}`);
        out.push(`- 第二領域 / Second realm: ${fmt(r2)}（この中から任意で1つを追加選択）`);
      } else if (r1 && r1.length) {
        out.push(`- 使用できる魔法領域: **1つ**`);
        out.push(`- 選択可能領域 / Realm: ${fmt(r1)}${r1.length === 1 ? "（固定）" : "（この中から1つを選択）"}`);
      } else {
        out.push(`- 使用できる魔法領域: 全領域（選択の制約なし）`);
        out.push(`- 選択可能領域 / Realms: ${realms}`);
      }
      out.push(`- 習得可能な呪文の詳細は **[クラス別魔法: ${esc(lbl.ja)}](Class-Magic-${slug})** を参照。`);
    } else {
      out.push("- 魔法領域は選択しません（固有の技術体系または魔法なし。詳細は上記「概要」を参照）。");
    }

    const traits = CLASS_TRAITS[token];
    if (traits) {
      out.push(
        "",
        "## 職業固有の耐性・能力",
        "",
        "レベルに応じて職業から**恒常的に**付与される耐性・能力（`src/player-base/player-class.cpp` の `tr_flags`）。装備や一時効果とは別に、条件を満たす限り常に有効。",
        ""
      );
      for (const line of traits) out.push(`- ${line}`);
    }

    const t = titles.get(token) || [];
    if (t.length) {
      out.push(
        "",
        "## 称号 / Titles",
        "",
        "レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。",
        "",
        mdTable(["レベル帯 / Level", "称号 / Title"], t.map((x, k) => [`Lv ${k * 5 + 1}–${k * 5 + 5}`, `${esc(x.ja)} / ${esc(x.en)}`]))
      );
    }

    out.push("", "## 関連ページ", "", "- [職業一覧 / Classes](Classes)", "- [技能・熟練度 / Skills](Analysis-Skills)", "- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)");
    return {
      file: `Class-${slug}.md`,
      content: out.join("\n") + guideFooter("`src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.jsonc`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`"),
    };
  });
}

function buildCharacterSetupPages() {
  const L = legends("ClassMagic");
  const classInfo = parseClassInfo();
  const spellRealmName = legends("Spell").realmName;
  const realm1Choices = parseRealmChoices("realm1_choices");
  const realm2Choices = parseRealmChoices("realm2_choices");
  const classRows = D.ClassMagic.map((c) => {
    const info = classInfo.get(c.name) || {};
    const lbl = L.classLabel.get(c.name) || { ja: c.name, en: c.name };
    const realmParts = (c.realms || []).map((r) => bothOf(L, "realmLabel", r.name));
    // Append selectable technic realms (e.g. High-Mage's Hex), which are not in ClassMagicDefinitions.
    if (c.realms?.length) {
      const chosen = new Set([...(realm1Choices.get(c.name) || []), ...(realm2Choices.get(c.name) || [])]);
      for (const rt of TECHNIC_REALM_TOKENS) {
        if (!chosen.has(rt)) continue;
        const rl = spellRealmName.get(rt);
        realmParts.push(rl ? `${rl.ja}/${rl.en}` : rt);
      }
    }
    const realms = realmParts.length ? realmParts.join(", ") : "-";
    const magic = bothOf(L, "spellType", c.spell_type);
    const stat = bothOf(L, "magicStatus", c.magic_status);
    return [
      `[${esc(lbl.ja)}](Class-${CLASS_SLUG(c.name)})<br>${esc(lbl.en)}`,
      ...(info.stat || []).map(sgn),
      info.hitDie ?? "",
      info.exp ?? "",
      info.petUpkeepDiv ?? "",
      magic,
      stat,
      realms,
    ];
  });
  const classSkillRows = D.ClassMagic.map((c) => {
    const info = classInfo.get(c.name) || {};
    const lbl = L.classLabel.get(c.name) || { ja: c.name, en: c.name };
    return [`${esc(lbl.ja)}<br>${esc(lbl.en)}`, ...(info.skill || []).map(sgn), ...(info.skillPerLevel || []).map(sgn)];
  });
  const classes =
    [
      "# 職業 / Classes",
      "",
      "職業選択で決まる能力値補正、技能基礎値、成長、HPダイス、経験値倍率、魔法適性をまとめます。数値は `src/player-info/class-info.cpp` と `lib/edit/ClassMagicDefinitions.jsonc` に基づきます。",
      "",
      "## 職業概要",
      "",
      mdTable(["職業 / Class", ...STAT_HEADERS, "HD", "Exp%", "ペット維持 / Pet", "魔法種別 / Magic", "詠唱能力 / Stat", "選択可能領域 / Realms"], classRows),
      "",
      "## 技能補正",
      "",
      "`基礎` は職業の初期技能補正、`成長` はレベル上昇で加算される係数です。打撃・射撃は `player-status.cpp` で `成長 * レベル / 10` として加算されます。",
      "",
      mdTable(["職業 / Class", ...SKILL_HEADERS.map((h) => `${h} 基礎`), ...SKILL_HEADERS.map((h) => `${h} 成長`)], classSkillRows),
      "",
      "## 関連ページ",
      "",
      "- [クラス別魔法](Class-Magic)",
      "- [技能・熟練度](Analysis-Skills)",
      "- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)",
    ].join("\n") +
    guideFooter("`src/player-info/class-info.cpp`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`");

  const personalitiesData = parsePersonalities();
  const sexLabel = (v) => (v === 1 ? "女性のみ / Female only" : v === 2 ? "男性のみ / Male only" : "制限なし / Any");
  const personalities =
    [
      "# 性格 / Personalities",
      "",
      "性格は出生時に選ぶ補正で、能力値、技能、HP補正、性別制限、一部の恒久能力に影響します。数値は `src/player/player-personality.cpp`、説明文は `src/birth/birth-explanations-table.cpp` に基づきます。",
      "",
      "## 能力値・基本補正",
      "",
      mdTable(
        ["性格 / Personality", ...STAT_HEADERS, "HP補正", "性別制限"],
        personalitiesData.map((p) => [
          `${esc(p.title.ja)}<br>${esc(p.title.en)}`,
          ...p.stat.map(sgn),
          sgn(p.hp),
          sexLabel(p.sex),
        ])
      ),
      "",
      "## 技能補正",
      "",
      mdTable(
        ["性格 / Personality", ...SKILL_HEADERS],
        personalitiesData.map((p) => [
          `${esc(p.title.ja)}<br>${esc(p.title.en)}`,
          ...p.skill.map(sgn),
        ])
      ),
      "",
      "## 説明",
      "",
      mdTable(
        ["性格 / Personality", "説明"],
        personalitiesData.map((p) => [
          `${esc(p.title.ja)}<br>${esc(p.title.en)}`,
          esc(p.explanation.ja),
        ])
      ),
      "",
      "## 特記事項",
      "",
      "- セクシーギャルは女性のみ、ラッキーマンは男性のみ選択できます。",
      "- セクシーギャルは反感を持ち、鞭技能の最大値が達人になります。",
      "- ラッキーマンは幸運フラグを得ます。",
      "- チャージマンは混乱・幻覚への耐性を得ます。",
      "- いかさまは強力な練習用性格で、スコア面では通常プレイ向けではありません。",
    ].join("\n") +
    guideFooter("`src/player/player-personality.cpp`, `src/birth/birth-explanations-table.cpp`, `src/player/permanent-resistances.cpp`, `src/player/player-status-flags.cpp`");

  const arenaEntries = parseArenaEntries();
  const arenaRows = arenaEntries.map((e) => {
    const isCeremony = e.monTok === "VICTORY";
    const phase = e.index <= arenaEntries.length - 2 ? `${e.index}` : "真の最終戦";
    const mon = isCeremony ? "優勝セレモニー / Victory ceremony" : e.mon ? monLink(e.mon) : `\`${e.monTok}\``;
    const nm = e.item ? baseitemInGameName(e.item) : null;
    const item = e.itemKindTok === "NONE" ? "-" : nm ? `${esc(nm.ja)} / ${esc(nm.en)}` : `\`${e.itemKindTok}:${e.svalTok}\``;
    return [phase, mon, e.mon?.level ?? "", item];
  });
  const arena =
    [
      "# アリーナ（テルモラ闘技場） / Telmora Arena",
      "",
      "テルモラの施設「闘技場」は、固定順の相手と1対1で戦い、勝利ごとに報酬を受け取る施設です。町定義では `lib/edit/towns/02_Telmora.txt` の `B:2` に配置され、対戦相手と報酬は `src/market/arena-entry.cpp` の `ARENA_ENTRIES` に定義されています。",
      "",
      "## 施設",
      "",
      mdTable(["場所", "施設", "主人", "行動"], [["テルモラ / Telmora", "闘技場 / Arena", "ひでし / Hideshi", "闘技場に入る / Enter in arena"]]),
      "",
      "## 対戦順と報酬",
      "",
      mdTable(["戦 / Fight", "相手 / Opponent", "Lv", "報酬 / Reward"], arenaRows),
      "",
      "## ルールと処理",
      "",
      "- 通常の最大勝利数は `get_max_entries() = ARENA_ENTRIES.length - 2` です。通常優勝後、さらに追加戦があります。",
      "- 闘技場内では `inside_arena` が立ち、読書・杖・魔法棒・ロッド・一部薬など、魔法的な行動は `cmd_limit_arena()` により制限されます。",
      "- モンスター撃破時は `on_defeat_arena_monster()` が進行を更新し、報酬は現在の `ARENA_ENTRIES` の `BaseitemKey` から渡されます。",
      "- 闘技場内の撃破では通常のモンスタードロップは抑制されます。",
      "- キャラクターダンプには勝利数、チャンピオン、真のチャンピオン、敗北相手が記録されます。",
      "",
      "## 関連ページ",
      "",
      "- [スコアの算出方法](Score)",
      "- [ゲームオプション](GameOptions)",
      "- [モンスター一覧](Monsters)",
    ].join("\n") +
    guideFooter("`lib/edit/towns/02_Telmora.txt`, `src/market/arena-entry.cpp`, `src/market/arena.cpp`, `src/action/action-limited.cpp`, `src/monster-floor/monster-death.cpp`");

  return [
    { file: "Classes.md", content: classes },
    { file: "Personalities.md", content: personalities },
    { file: "Arena.md", content: arena },
  ];
}

// ---- hand-authored guide pages (game mechanics prose, not table data) ----
// These are NOT derived from lib/edit/*.jsonc; they explain logic that lives in
// the C++ source. Still generated here so the wiki/site stays regenerable and the
// "do not hand-edit the output" rule holds (edit this script to change them).

function guideFooter(sourceNote) {
  return (
    // Leading blank line is required: without it a trailing paragraph directly
    // above the `---` would be parsed as a Setext (===/---) heading.
    "\n\n---\n\n" +
    "> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: " +
    sourceNote +
    "）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。\n" +
    `> 生成 / Generated: ${STAMP}${COMMIT ? ` · hengband \`${COMMIT}\`` : ""} · \`tools/generate-wiki.mjs\`\n`
  );
}

function buildGuides() {
  const gameModes =
    [
      "# ゲームモード / Game Modes",
      "",
      "ここではキャラクター作成時の「出生オプション」（`GameOptionPage::BIRTH`）を、プレイ内容を大きく変えるゲームモードとして整理します。項目名・初期値は `src/game-option/option-types-table.cpp`、スコア倍率は `src/player/player-status.cpp` の `calc_score()`、キャラクターダンプ上の表示は `src/io-dump/character-dump.cpp` に基づきます。",
      "",
      "説明文に `(*)` が付くものは出生時設定として扱われ、開始後に気軽に切り替える前提ではありません。難易度やスコアが変わる項目は、ハイスコア狙いの条件にも直結します。",
      "",
      "## 一覧",
      "",
      "| 分類 | オプション | 初期値 | 内容 | スコア影響 |",
      "| --- | --- | --- | --- | --- |",
      "| 世界 | `vanilla_town` | OFF | 元祖の街/クエストと荒野なし。街・荒野・クエスト構造をシンプルにする。 | なし |",
      "| 世界 | `lite_town` | OFF | 小規模な街/荒野なし。荒野を使わない軽量な街構成。 | なし |",
      "| 鉄人 | [`ironman_shops`](Ironman-Shops) | OFF | 店を使用しない。全店舗が常に施錠される。 | 倍率 +50 |",
      "| 鉄人 | [`ironman_smallest_floor`](Ironman-SmallestFloor) | OFF | 常に非常に小さいフロアを生成。 | 倍率 +10 |",
      "| 鉄人 | [`ironman_downward`](Ironman-Downward) | OFF | 帰還と上り階段なし。一方通行で潜る。 | 最終スコア ×2 |",
      "| 鉄人 | [`ironman_force_arena_floor`](Ironman-ForceArenaFloor) | OFF | 常に空っぽのアリーナフロアを生成。 | 倍率 +20 |",
      "| 鉄人 | [`ironman_rooms`](Ironman-Rooms) | OFF | 常に普通でない部屋を生成。 | 倍率 +100 |",
      "| 鉄人 | [`ironman_nightmare`](Nightmare) | OFF | 悪夢モード。敵強化や各種悪夢効果が有効。 | 倍率 +100 |",
      "| 操作/生成 | `left_hander` | OFF | 左利き。装備表示や主手/副手の表示が左右反転する。 | なし |",
      "| 難易度 | `preserve_mode` | ON | 伝説のアイテムを取り逃しても再生成される。OFF では未鑑定で消えた固定アーティファクトも失われやすい。 | OFF で倍率 +10 |",
      "| 生成 | `autoroller` | ON | 能力値にオートローラーを使用できる。 | OFF で倍率 +10 |",
      "| 生成 | `autochara` | OFF | 体格/地位にオートローラーを使用する。 | なし |",
      "| 拠点 | `powerup_home` | ON | 我が家を拡張する。OFF では我が家の容量が小さい。 | OFF で倍率 +50 |",
      "| セーブ | `keep_savefile` | ON | 同一のセーブファイルでゲームを開始する。 | なし |",
      "| AI | `smart_learn` | ON | モンスターは失敗を学習する。 | OFF で倍率 -20 |",
      "| AI | `smart_cheat` | OFF | モンスターはプレイヤーの弱みを突く。 | ON で倍率 +30 |",
      "",
      "## 鉄人モード",
      "",
      "鉄人系オプションは高難度化の中心です。店なし、最小フロア、一方通行、常時アリーナ、特殊部屋、悪夢モードがあり、個別の挙動は [鉄人オプション](Ironman) と各詳細ページにまとめています。",
      "",
      "- [店を使用しない](Ironman-Shops)",
      "- [最小フロアの強制生成](Ironman-SmallestFloor)",
      "- [帰還と上り階段なし](Ironman-Downward)",
      "- [アリーナフロアの強制生成](Ironman-ForceArenaFloor)",
      "- [常に特殊な部屋を生成](Ironman-Rooms)",
      "- [悪夢モード](Nightmare)",
      "",
      "## スコアに関わる設定",
      "",
      "`calc_score()` では基準倍率 100 に対して、出生オプションの状態に応じた補正を加えます。鉄人系以外では、`preserve_mode` OFF、`autoroller` OFF、`powerup_home` OFF、`smart_learn` OFF、`smart_cheat` ON が倍率に影響します。`ironman_downward` は倍率加算ではなく、最終スコアを 2 倍にします。",
      "",
      "詳しい計算順と式は [スコアの算出方法](Score) を参照してください。",
      "",
      "## ダンプに表示される主なモード",
      "",
      "キャラクターダンプでは、保存モード、街構成、鉄人系、アリーナフロア許可などが `[オプション設定]` に表示されます。`ironman_smallest_floor` が ON の場合、通常のフロアサイズ系設定は `IGNORED` として扱われます。",
      "",
      "## 関連ページ",
      "",
      "- [鉄人オプション](Ironman)",
      "- [悪夢モード](Nightmare)",
      "- [スコアの算出方法](Score)",
    ].join("\n") +
    guideFooter("`src/game-option/option-types-table.cpp`, `src/player/player-status.cpp`, `src/io-dump/character-dump.cpp`");

  const gameOptions =
    [
      "# ゲームオプション / Game Options",
      "",
      "ゲーム中に `=` から開く「ゲームオプション」は、入力方法、画面表示、ゲーム進行、自動破壊、記録、出生オプションなどをまとめて変更する設定画面です。このページでは通常プレイで触る項目を、実装上の区分（`GameOptionPage`）に沿って整理します。",
      "",
      "項目名・初期値・メニュー区分は `src/game-option/option-types-table.cpp` と `src/cmd-io/cmd-gameoption.cpp` に基づきます。出生オプションのうちスコアやプレイモードを大きく変えるものは [ゲームモード](GameModes) と [鉄人オプション](Ironman) に詳しく分けています。",
      "",
      "## メインメニュー",
      "",
      "| キー | メニュー | 内容 |",
      "| --- | --- | --- |",
      "| `1` | Input Options | 入力・確認・自動操作の補助。 |",
      "| `2` | Map Screen Options | マップの中央寄せ、記憶表示、描画更新。 |",
      "| `3` | Text Display Options | アイテム説明、一覧、ステータス表示などの文字情報。 |",
      "| `4` | Game-Play Options | フロア生成、スタック、死亡時ダンプなどの進行設定。 |",
      "| `5` | Disturbance Options | 休憩・連続行動・探索を中断する条件。 |",
      "| `6` | Easy Auto-Destroyer Options | 簡易自動破壊と保護対象。 |",
      "| `r` | Play record Options | プレイ記録へ残すイベント。 |",
      "| `p` | Auto-picker/destroyer editor | 自動拾い/自動破壊の詳細ルール編集。 |",
      "| `d` | Base Delay Factor | 画面演出などの基本ウェイト。 |",
      "| `h` | Hitpoint Warning | HP 警告しきい値。`0`-`9` で 0%-90%。 |",
      "| `m` | Mana Color Threshold | MP 色変更しきい値。`0`-`9` で 0%-90%。 |",
      "| `a` | Autosave Options | 階移動時・一定ターンごとの自動セーブ。 |",
      "| `w` | Window Flags | サブウィンドウに表示する情報。 |",
      "| `b` | Birth Options | 出生オプション。通常は閲覧のみ。 |",
      "| `c` | Cheat Options | デバッグ/詐欺オプション。スコア登録を放棄する設定。 |",
      "",
      "## 入力オプション / Input Options",
      "",
      "| オプション | 初期値 | 解説 |",
      "| --- | --- | --- |",
      "| `rogue_like_commands` | OFF | ローグライク風キー配置を使います。 |",
      "| `always_pickup` | OFF | 移動時にアイテムを拾う動作を標準にします。 |",
      "| `carry_query_flag` | OFF | 拾う前に確認します。 |",
      "| `quick_messages` | ON | クイックメッセージを有効にします。 |",
      "| `auto_more` | OFF | `-more-` を自動で進めます。 |",
      "| `skip_more` | OFF | メッセージをまとめて読み飛ばします。重要な通知を見落としやすくなります。 |",
      "| `command_menu` | ON | コマンド選択メニューを有効にします。 |",
      "| `other_query_flag` | OFF | 床上アイテムを使う時に選択確認します。 |",
      "| `use_old_target` | OFF | 直前のターゲットを標準で再利用します。 |",
      "| `always_repeat` | ON | 明らかなコマンドを繰り返し入力として扱います。 |",
      "| `confirm_destroy` | OFF | 無価値と分かっているアイテムを壊す時に確認します。 |",
      "| `confirm_wear` | ON | 呪われていると分かっている装備を身に着ける時に確認します。 |",
      "| `confirm_quest` | ON | クエスト階から出る前に確認します。 |",
      "| `target_pet` | OFF | ペットをターゲット指定できるようにします。 |",
      "| `easy_open` | ON | 移動時に扉を自動で開けます。 |",
      "| `easy_disarm` | ON | 移動時に罠解除を自動で試みます。 |",
      "| `easy_floor` | ON | 床上スタックを一覧で表示します。 |",
      "| `use_command` | OFF | 統一された「使う」コマンドで複数種類のアイテムを扱えるようにします。 |",
      "| `over_exert` | OFF | MP 不足でも呪文詠唱を試みられるようにします。 |",
      "| `numpad_as_cursorkey` | ON | エディタ内でテンキーをカーソルキーとして扱います。 |",
      "",
      "## マップ画面オプション / Map Screen Options",
      "",
      "| オプション | 初期値 | 解説 |",
      "| --- | --- | --- |",
      "| `center_player` | OFF | 歩行中も常にプレイヤーを画面中央に寄せます。遅くなる設定です。 |",
      "| `center_running` | ON | 走行中も中央寄せします。 |",
      "| `view_yellow_lite` | ON | 松明で照らされたマスを特別な色で表示します。 |",
      "| `view_bright_lite` | ON | 視界内の明るいマスを特別な色で表示します。 |",
      "| `view_granite_lite` | ON | 壁を特別な色で表示します。遅くなる設定です。 |",
      "| `view_special_lite` | ON | 床を特別な色で表示します。遅くなる設定です。 |",
      "| `view_perma_grids` | ON | 永久光源のあるマスを記憶します。 |",
      "| `view_torch_grids` | OFF | 松明で照らしたマスを記憶します。 |",
      "| `view_unsafe_grids` | ON | 罠感知済みでない場所を表示します。 |",
      "| `view_hidden_walls` | ON | 壁の中に隠れた壁を表示します。 |",
      "| `view_unsafe_walls` | OFF | 罠未感知領域の隠れ壁も表示します。 |",
      "| `view_reduce_view` | OFF | 街で視界半径を小さくします。 |",
      "| `fresh_before` | ON | 連続コマンド中に画面を更新します。 |",
      "| `fresh_after` | OFF | モンスター行動後に画面を更新します。 |",
      "| `fresh_once` | OFF | キー入力ごとに画面を更新します。 |",
      "| `fresh_message` | OFF | メッセージごとに画面を更新します。 |",
      "| `hilite_player` | OFF | プレイヤー位置にカーソルを重ねて強調します。 |",
      "| `display_path` | ON | 射撃や魔法の軌道を実行前に表示します。 |",
      "",
      "## テキスト表示オプション / Text Display Options",
      "",
      "| オプション | 初期値 | 解説 |",
      "| --- | --- | --- |",
      "| `plain_descriptions` | ON | アイテム説明を簡潔にします。 |",
      "| `plain_pickup` | OFF | 拾得メッセージを簡略化します。日本語版向けの項目です。 |",
      "| `always_show_list` | ON | アイテム選択時に一覧を常に表示します。 |",
      "| `depth_in_feet` | OFF | ダンジョン深度をフィートで表示します。 |",
      "| `show_labels` | ON | 装備一覧で装備部位ラベルを表示します。 |",
      "| `show_weights` | ON | アイテム一覧で重量を表示します。 |",
      "| `show_item_graph` | ON | アイテムのシンボルを表示します。 |",
      "| `equippy_chars` | ON | ステータス欄に装備シンボルを表示します。 |",
      "| `display_mutations` | OFF | `C` のキャラクター表示に突然変異を出します。 |",
      "| `compress_savefile` | OFF | セーブファイル内のメッセージを圧縮します。 |",
      "| `abbrev_extra` | OFF | 追加耐性/能力を略称で表示します。 |",
      "| `abbrev_all` | ON | すべての耐性/能力を略称で表示します。 |",
      "| `exp_need` | OFF | 次レベルまでに必要な経験値を表示します。 |",
      "| `ignore_unview` | OFF | 視界外モンスターの行動表示を無視します。 |",
      "| `show_ammo_detail` | ON | 矢弾ダメージの説明を表示します。 |",
      "| `show_ammo_no_crit` | OFF | 会心なしの場合の矢弾ダメージを表示します。 |",
      "| `show_ammo_crit_ratio` | OFF | 矢弾の会心発生率を表示します。 |",
      "| `show_actual_value` | ON | 技能値などに実値を併記します。 |",
      "| `show_lore_summary` | ON | モンスターの思い出を要約表示にします。 |",
      "",
      "## ゲームプレイオプション / Game-Play Options",
      "",
      "| オプション | 初期値 | 解説 |",
      "| --- | --- | --- |",
      "| `stack_force_notes` | ON | 銘が違うアイテムもスタック時にまとめます。 |",
      "| `stack_force_costs` | OFF | 割引表示が違うアイテムもスタック時にまとめます。 |",
      "| `expand_list` | ON | 一覧系コマンドを拡張します。 |",
      "| `allow_smallest_floor` | ON | 極小フロアの自然生成を許可します。 |",
      "| `allow_largest_floor` | ON | 極大フロアの自然生成を許可します。 |",
      "| `always_small_floor` | OFF | 常に小さめのフロアを生成します。 |",
      "| `always_large_floor` | OFF | 常に大きめのフロアを生成します。 |",
      "| `allow_arena_floor` | ON | 空のアリーナフロアの自然生成を許可します。 |",
      "| `bound_walls_perm` | ON | ダンジョン外周壁を永久壁にします。 |",
      "| `last_words` | ON | 死亡時に辞世の句を残します。 |",
      "| `auto_dump` | OFF | キャラクター記録を自動でファイルに出力します。 |",
      "| `send_score` | OFF | スコアサーバーへ送信します。`WORLD_SCORE` ビルド時は初期値が ON になります。 |",
      "| `allow_debug_opts` | OFF | デバッグ/詐欺オプションの使用を許可します。 |",
      "",
      "## 行動中断オプション / Disturbance Options",
      "",
      "| オプション | 初期値 | 解説 |",
      "| --- | --- | --- |",
      "| `find_ignore_stairs` | OFF | 走行中に階段を通過します。 |",
      "| `find_ignore_doors` | ON | 走行中に開いた扉を通過します。 |",
      "| `find_cut` | OFF | 既知の角を斜めに最短距離で通過します。 |",
      "| `check_abort` | ON | 連続コマンド中のキー入力で中断します。 |",
      "| `flush_failure` | ON | 失敗時に入力をクリアします。 |",
      "| `flush_disturb` | OFF | 中断発生時に入力をクリアします。 |",
      "| `disturb_move` | OFF | どのモンスターが動いても行動を中断します。 |",
      "| `disturb_high` | ON | 高レベルモンスターの移動で中断します。 |",
      "| `disturb_unknown` | ON | レベル不明モンスターの移動で中断します。 |",
      "| `disturb_near` | ON | 視界内モンスターの移動で中断します。 |",
      "| `disturb_pets` | OFF | 視界内ペットの移動で中断します。 |",
      "| `disturb_panel` | ON | マップパネルが切り替わると中断します。 |",
      "| `disturb_state` | ON | プレイヤー状態が変わると中断します。 |",
      "| `disturb_minor` | ON | 些細な出来事でも中断します。 |",
      "| `ring_bell` | OFF | エラー時などにベルを鳴らします。 |",
      "| `disturb_trap_detect` | ON | 罠感知範囲を出る前に中断します。 |",
      "| `alert_trap_detect` | ON | 罠感知範囲を出る前に警告します。 |",
      "",
      "## 簡易自動破壊オプション / Easy Auto-Destroyer Options",
      "",
      "最初の 3 項目は簡易自動破壊をいつ適用するか、以降は破壊から保護する対象です。`do_cmd_options_aux()` ではこのページだけ、保護系項目の前に注意文が表示されます。",
      "",
      "| オプション | 初期値 | 解説 |",
      "| --- | --- | --- |",
      "| `destroy_items` | OFF | 簡易自動破壊を使います。 |",
      "| `destroy_feeling` | OFF | 雰囲気鑑定時に自動破壊を適用します。 |",
      "| `destroy_identify` | OFF | 鑑定時に自動破壊を適用します。 |",
      "| `leave_worth` | ON | 価値があると分かっているアイテムを残します。 |",
      "| `leave_equip` | OFF | 武器・防具を残します。 |",
      "| `leave_chest` | ON | 未開封の箱を残します。 |",
      "| `leave_wanted` | ON | 賞金首の死体/骨を残します。 |",
      "| `leave_corpse` | OFF | 死体と骨を残します。 |",
      "| `leave_junk` | OFF | がらくたを残します。 |",
      "| `leave_special` | ON | 種族/職業で特別に必要なアイテムを残します。 |",
      "",
      "## プレイ記録オプション / Play record Options",
      "",
      "| オプション | 初期値 | 解説 |",
      "| --- | --- | --- |",
      "| `record_fix_art` | ON | 固定アーティファクトの入手を記録します。 |",
      "| `record_rand_art` | ON | ランダムアーティファクトの入手を記録します。 |",
      "| `record_destroy_uniq` | ON | ユニークモンスター撃破を記録します。 |",
      "| `record_fix_quest` | ON | 固定クエスト達成を記録します。 |",
      "| `record_rand_quest` | ON | ランダムクエスト達成を記録します。 |",
      "| `record_maxdepth` | ON | 最深階更新を記録します。 |",
      "| `record_stair` | ON | 帰還と階段移動を記録します。 |",
      "| `record_buy` | ON | アイテム購入を記録します。 |",
      "| `record_sell` | OFF | アイテム売却を記録します。 |",
      "| `record_danger` | ON | HP 警告状態を記録します。 |",
      "| `record_arena` | ON | 闘技場勝利を記録します。 |",
      "| `record_ident` | ON | 初鑑定アイテムを記録します。 |",
      "| `record_named_pet` | OFF | 名前付きペットの情報を記録します。 |",
      "",
      "## 出生・自動セーブ・詐欺オプション",
      "",
      "- 出生オプションはキャラクター作成後には通常変更できず、ゲーム中メニューでは閲覧のみです。スコアや難易度に関わる主要項目は [ゲームモード](GameModes) を参照してください。",
      "- 自動セーブは `autosave_l`（新しい階へ入る時）と `autosave_t`（一定ターンごと）の 2 項目です。`F` で頻度を `0, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 25000` ターンの順に切り替えます。",
      "- 詐欺オプションは `cheat_*` 系です。一度でも ON にすると `InnerGameData::add_no_score()` によりスコア登録対象外になります。",
      "",
      "## 関連ページ",
      "",
      "- [ゲームモード](GameModes)",
      "- [鉄人オプション](Ironman)",
      "- [自動拾い](Analysis-Autopick)",
      "- [スコアの算出方法](Score)",
    ].join("\n") +
    guideFooter("`src/game-option/option-types-table.cpp`, `src/cmd-io/cmd-gameoption.cpp`");

  const score =
    [
      "# スコアの算出方法",
      "",
      "変愚蛮怒のハイスコアは **「基礎点 × 難易度倍率」＋「闘技場ボーナス」** を柱に、最後に特殊補正を掛けて算出されます。実装は `src/player/player-status.cpp` の `calc_score()` にまとまっています。",
      "",
      "## 難易度倍率（mult）",
      "",
      "基準値 100 に対し、有効なゲームオプションに応じて加減算されます。",
      "",
      "| 条件 | 倍率変化 | 意味 |",
      "| --- | --- | --- |",
      "| `preserve_mode` が無効 | +10 | アーティファクト再生成なし |",
      "| `autoroller` が無効 | +10 | オートローラー未使用 |",
      "| `smart_learn` が無効 | −20 | モンスターが賢く立ち回らない |",
      "| `smart_cheat` が有効 | +30 | モンスターが手の内を読む |",
      "| `ironman_shops` が有効 | +50 | [店を使用しない](Ironman-Shops) |",
      "| `ironman_smallest_floor` が有効 | +10 | [最小フロア](Ironman-SmallestFloor) |",
      "| `ironman_force_arena_floor` が有効 | +20 | [アリーナフロア強制](Ironman-ForceArenaFloor) |",
      "| `powerup_home` が無効 | +50 | 我が家強化なし |",
      "| `ironman_rooms` が有効 | +100 | [常に特殊な部屋を生成](Ironman-Rooms) |",
      "| `ironman_nightmare` が有効 | +100 | [悪夢モード](Nightmare) |",
      "",
      "計算後、`mult` が 5 未満なら 5 に切り上げられます。各鉄人オプションの個別解説は [鉄人オプション一覧](Ironman) にまとめています。",
      "",
      "## 基礎点と倍率の適用",
      "",
      "```",
      "基礎点 ＝ max_max_exp ＋ 100 × 到達した最深ダンジョンレベル",
      "スコア ＝ 基礎点 × mult ÷ 100",
      "```",
      "",
      "- **`max_max_exp`** … 生涯で得た最大経験値。上限は `PY_MAX_EXP = 99,999,999`。",
      "- **最深ダンジョンレベル** … 全ダンジョンを通じての最深到達階。上限は実質 127（`MAX_DEPTH = 128`）。",
      "",
      "実際のコードは 16 ビットずつに分割して計算していますが、これは 32 ビット整数のオーバーフロー回避のためのテクニックで、数学的には上式と等価です。倍率適用前の基礎点の最大値は `99,999,999 ＋ 100 × 127 ＝ 100,012,699` です。",
      "",
      "## 闘技場ボーナス",
      "",
      "闘技場に一度でも挑戦していれば、勝利数に応じて加点されます。",
      "",
      "```",
      "スコア ＋= 勝利数² × （勝利数 > 29 なら 1000、それ以外は 100）",
      "```",
      "",
      "連勝するほど二次関数的に伸び、30 勝以降は係数が 100 → 1000 に跳ね上がります。",
      "",
      "## 最終補正",
      "",
      "適用順に次の補正が掛かります。",
      "",
      "- **`ironman_downward`（一方通行）** … スコアを **2 倍**。詳細は [帰還・上り階段なし](Ironman-Downward)。",
      "- **狂戦士 × 幽霊種族** … スコアを **1/5**。強力すぎる組み合わせへのペナルティ。",
      "- **性格「マンチキン」** … スコアを **1** に固定（勝利者なら 2）。ネタ性格でのスコア稼ぎを封じる措置。",
      "",
      "## 保存と表示",
      "",
      "`calc_score()` の戻り値（`uint32_t`）は `%9u` 書式の 9 桁文字列としてハイスコアファイル `lib/apex/scores.raw` に記録され、スコアサーバへの登録にも同じ値が使われます。`max_max_exp` が約 1 億で頭打ちのため、通常プレイでこの桁数を超えることはありません。",
      "",
      "## まとめ",
      "",
      "経験値と潜った深さを稼ぎ、ハードなオプションを有効にし、闘技場で連勝するほど高得点になります。難易度を下げる設定や、一部の強力なキャラクター構成・ネタ性格には抑制が掛かる設計です。",
    ].join("\n") + guideFooter("`src/player/player-status.cpp` の `calc_score()`");

  // Per-option ironman guide pages. Each `body` is the markdown after the H1 +
  // shared nav line; `file` is the output name (Nightmare keeps its short URL).
  const ironmanNav = "[← 鉄人オプション / Ironman Options](Ironman) ・ [スコアの算出方法 / Scoring](Score)";
  const IRONMAN = [
    {
      file: "Ironman-Shops",
      ja: "店を使用しない",
      src: "`src/store/cmd-store.cpp`",
      body: [
        "`ironman_shops` は「(鉄人用)店を使用しない」オプションです。有効にすると、街の全ての店が常に施錠され、ゲームを通じて一切利用できません。",
        "",
        "## 効果",
        "",
        "- 店に入ろうとすると **「ドアに鍵がかかっている。」** と表示され、入店できません。",
        "- 武器・防具・巻物・薬などの **購入・売却が一切不可**。鑑定や回復などの店舗サービスも受けられません。",
        "- **我が家（ホーム）や博物館を含む全ての施設** が対象です。アイテムを預けて整理することもできません。",
        "- ダンジョン内で手に入れたものだけで攻略する、資源管理の厳しいプレイになります。",
        "",
        "## スコアへの影響",
        "",
        "難易度倍率（mult）に **+50** が加算されます。詳しくは [スコアの算出方法](Score) を参照してください。",
      ],
    },
    {
      file: "Ironman-SmallestFloor",
      ja: "最小フロアの強制生成",
      src: "`src/system/floor/floor-info.cpp`",
      body: [
        "`ironman_smallest_floor` は「(鉄人用)常に非常に小さいフロアを生成」するオプションです。",
        "",
        "## 効果",
        "",
        "- 通常はフロアの広さが階ごとにランダムに決まりますが、このオプションでは **常に最小サイズ** のフロアが生成されます。",
        "- 探索範囲が狭いため階段やアイテムに早く到達できる反面、逃走や立て直しの余地も乏しくなります。",
        "- [常に特殊な部屋](Ironman-Rooms)（`ironman_rooms`）を併用し、かつヴォールト生成が禁止されていないダンジョンでは、グレーターヴォールトを収めるためフロアが 2×1 ブロックに拡張されます。",
        "",
        "## スコアへの影響",
        "",
        "難易度倍率（mult）に **+10** が加算されます。詳しくは [スコアの算出方法](Score) を参照してください。",
      ],
    },
    {
      file: "Ironman-ForceArenaFloor",
      ja: "アリーナフロアの強制生成",
      src: "`src/floor/cave-generator.cpp`",
      body: [
        "`ironman_force_arena_floor` は「(鉄人用)常に空っぽの「アリーナ」フロアを生成」するオプションです。",
        "",
        "## 効果",
        "",
        "- 通常はアリーナ属性を持つ一部のダンジョンで稀（約 1/24）にしか出現しない **空っぽの「アリーナ」フロア** を、全ての階で強制的に生成します。",
        "- アリーナフロアは部屋や通路のない、遮蔽物のまったくない開けた床です。",
        "- 壁や物陰に隠れられず、モンスターとの間に常に視線が通るため、遠距離攻撃やブレスをまともに受けやすくなります。",
        "",
        "## スコアへの影響",
        "",
        "難易度倍率（mult）に **+20** が加算されます。詳しくは [スコアの算出方法](Score) を参照してください。",
      ],
    },
    {
      file: "Ironman-Rooms",
      ja: "常に特殊な部屋を生成",
      src: "`src/room/room-generator.cpp`",
      body: [
        "`ironman_rooms` は「(鉄人用)常に普通でない部屋を生成する」オプションです。",
        "",
        "## 効果",
        "",
        "- 部屋の生成が **グレーターヴォールト（Greater Vault）のみ** に限定されます（BEGINNER / CHAMELEON / SMALLEST 属性のないダンジョンの場合）。",
        "- グレーターヴォールトは強力なモンスターと財宝が密集する、ゲーム内でも最高難度の部屋構造です。それが毎フロア出現します。",
        "- 格上のモンスターに囲まれる危険と引き換えに、優れた戦利品を得る機会が増える、ハイリスク・ハイリターンなオプションです。",
        "- [最小フロア](Ironman-SmallestFloor)（`ironman_smallest_floor`）併用時は、ヴォールトを収めるためフロアが 2×1 ブロックに拡張されます。",
        "",
        "## スコアへの影響",
        "",
        "難易度倍率（mult）に **+100** が加算されます（最大級の加点）。詳しくは [スコアの算出方法](Score) を参照してください。",
      ],
    },
    {
      file: "Nightmare",
      ja: "悪夢モードの詳細",
      src: "`ironman_nightmare` 関連処理（各所）",
      body: [
        "**悪夢モード**（`ironman_nightmare`）はキャラクター作成時に設定する「鉄人用」オプションのひとつです。ゲーム内の説明文は「(鉄人用)悪夢モード(これは全く不条理です！)」で、名前どおり理不尽な難易度になります。",
        "",
        "## モンスターの強化",
        "",
        "| 効果 | 内容 |",
        "| --- | --- |",
        "| HP が 2 倍 | 生成時・進化時・再計算時のいずれでも最大 HP が 2 倍（上限 `MONSTER_MAXHP`）。 |",
        "| 速度 +5 | 常時加速状態。 |",
        "| 初期エネルギーが 2 倍速 | 出現直後から早く行動を開始する。 |",
        "| 覚醒判定が 2 倍敏感 | 睡眠中でもプレイヤーに気づきやすい。 |",
        "| 初期状態で眠らない | 出現時に睡眠状態を持たない。 |",
        "| 即座に魔法を撃つ | 出現直後の魔法抑制が付かない。 |",
        "| 格上モンスターが頻出 | 階層より強いモンスターが出やすくなる。 |",
        "| クエスト対象扱いが拡大 | クエスト指定外のモンスターも逃げにくくなる。 |",
        "| 自然回復が 2 倍 | モンスターの体力回復が速い。 |",
        "| 呪文ダメージが 2 倍 | HP 最大ロール基準の呪文ダメージが倍化する。 |",
        "",
        "## プレイヤーへの不利・悪夢演出",
        "",
        "| 効果 | 内容 |",
        "| --- | --- |",
        "| 眠ると正気度崩壊 | 宿屋での宿泊・睡眠効果・睡眠トラップで「悪夢」を見て正気度が削られる。 |",
        "| 真夜中の凶兆 | 23 時台に不気味な鐘が鳴り、凶悪な呪い `TY_CURSE` が発動する。 |",
        "| 維持を貫通する能力減少 | 能力値ドレインが維持（sustain）を無視して減少させることがある。 |",
        "| 帰還時の階層跳躍 | 帰還（リコール）時、稀（1/666）に到達階が大きく跳ね上がる。 |",
        "| 図鑑表示の変化 | モンスター図鑑（思い出）が悪夢モード補正の表示になる。 |",
        "",
        "### 帰還時の階層跳躍",
        "",
        "アングバンドでの帰還時、1/666 の確率で到達階が次のように変化します。",
        "",
        "- 50 階未満 … 深さが **2 倍** に。",
        "- 50〜98 階 … （現在階 ＋ 99）÷ 2 へ。",
        "- 100 階超 … そのダンジョンの **最深 − 1 階** へ。",
        "",
        "## スコアへの影響",
        "",
        "悪夢モードはスコア倍率に **+100** の加点を与えます。これは `ironman_rooms`（+100）と並ぶ最大級のボーナスで、この理不尽な難易度がスコアで報われる設計になっています。詳しくは [スコアの算出方法](Score) を参照してください。",
        "",
        "## まとめ",
        "",
        "敵は倍の HP・常時加速・即魔法・格上頻出、眠れば発狂、夜中に呪い、帰還で奈落へ、という正気では勧められない最高難度モードです。",
      ],
    },
    {
      file: "Ironman-Downward",
      ja: "帰還と上り階段なし（一方通行）",
      src: "`src/spell-kind/spells-world.cpp`, `src/cmd-action/cmd-move.cpp` ほか",
      body: [
        "`ironman_downward` は「(鉄人用)帰還と上り階段なし」オプションです。潜り始めたら二度と引き返せない、一方通行の潜行モードになります。",
        "",
        "## 効果",
        "",
        "- **アングバンド以外のダンジョンに入れません。** 他のダンジョン入口に立つと「ダンジョンの入口は塞がれている！」と表示されます。",
        "- **上り階段が生成されません。** 進めるのは下りのみで、一度潜った階へ引き返すことはできません。",
        "- **帰還（リコール）が無効** です。帰還の巻物・呪文を使っても「何も起こらなかった。」となり、帰還先の階をセットすることもできません。",
        "- **現実変容（Alter Reality）も無効** です。",
        "- 街や浅い階に戻って補給・売買・休養することが原理的にできず、ひたすら深層を目指し続けることになります。",
        "",
        "## スコアへの影響",
        "",
        "最終補正で **スコアが 2 倍** になります。これは鉄人オプションで唯一の「乗算」補正で、他の倍率加算とは別に最後に掛かります。詳しくは [スコアの算出方法](Score) を参照してください。",
      ],
    },
  ];

  const ironmanPages = IRONMAN.map((e) => ({
    file: `${e.file}.md`,
    content: [`# ${e.ja}`, "", ironmanNav, "", ...e.body].join("\n") + guideFooter(e.src),
  }));

  const ironmanIndex =
    [
      "# 鉄人オプション / Ironman Options",
      "",
      "鉄人（ironman）オプションは、キャラクター作成時にのみ設定できる高難度化オプション群です。いずれも取り消し不可（説明文の `(*)` 印）で、有効にするとゲームが大きく難しくなる代わりに [スコア](Score) 倍率が上がります。",
      "",
      "| オプション | 効果 | スコア |",
      "| --- | --- | --- |",
      "| [店を使用しない](Ironman-Shops) (`ironman_shops`) | 全店舗が常に施錠、売買・鑑定不可 | 倍率 +50 |",
      "| [最小フロアの強制生成](Ironman-SmallestFloor) (`ironman_smallest_floor`) | 常に最小サイズのフロアを生成 | 倍率 +10 |",
      "| [アリーナフロアの強制生成](Ironman-ForceArenaFloor) (`ironman_force_arena_floor`) | 全ての階を空のアリーナフロアに | 倍率 +20 |",
      "| [常に特殊な部屋を生成](Ironman-Rooms) (`ironman_rooms`) | 部屋が全てグレーターヴォールト | 倍率 +100 |",
      "| [悪夢モード](Nightmare) (`ironman_nightmare`) | 敵の大幅強化・各種悪夢演出 | 倍率 +100 |",
      "| [帰還と上り階段なし](Ironman-Downward) (`ironman_downward`) | 一方通行（下りのみ・帰還不可） | スコア ×2 |",
      "",
      "各オプションの詳細は上記リンク先を参照してください。スコア倍率の仕組みは [スコアの算出方法](Score) にまとめています。",
    ].join("\n") + guideFooter("`src/game-option/option-types-table.cpp`（鉄人オプション定義）");

  return [
    { file: "GameModes.md", content: gameModes },
    { file: "GameOptions.md", content: gameOptions },
    { file: "Score.md", content: score },
    { file: "Ironman.md", content: ironmanIndex },
    ...ironmanPages,
  ];
}

function attributeTypeLabel(token) {
  const labels = {
    NONE: "なし",
    ELEC: "電撃",
    POIS: "毒",
    ACID: "酸",
    COLD: "冷気",
    FIRE: "火炎",
    PSY_SPEAR: "光の剣",
    MISSILE: "魔力の矢",
    DEBUG: "デバッグ",
    PLASMA: "プラズマ",
    WATER: "水",
    LITE: "閃光",
    DARK: "暗黒",
    LITE_WEAK: "弱い閃光",
    DARK_WEAK: "弱い暗黒",
    SHARDS: "破片",
    SOUND: "轟音",
    CONFUSION: "混乱",
    FORCE: "フォース",
    INERTIAL: "遅鈍",
    MANA: "魔力",
    METEOR: "隕石",
    ICE: "極寒",
    CHAOS: "カオス",
    NETHER: "地獄",
    DISENCHANT: "劣化",
    NEXUS: "因果混乱",
    TIME: "時間逆転",
    GRAVITY: "重力",
    KILL_WALL: "岩石溶解",
    KILL_DOOR: "ドア破壊",
    KILL_TRAP: "トラップ破壊",
    MAKE_WALL: "壁生成",
    MAKE_DOOR: "ドア生成",
    MAKE_TRAP: "トラップ生成",
    MAKE_TREE: "森生成",
    OLD_CLONE: "クローン・モンスター",
    OLD_POLY: "チェンジ・モンスター",
    OLD_HEAL: "回復モンスター",
    OLD_SPEED: "スピード・モンスター",
    OLD_SLOW: "スロウ・モンスター",
    OLD_CONF: "パニック・モンスター",
    OLD_SLEEP: "スリープ・モンスター",
    HYPODYNAMIA: "衰弱",
    AWAY_UNDEAD: "アンデッド・アウェイ",
    AWAY_EVIL: "邪悪退散",
    AWAY_ALL: "テレポート・アウェイ",
    TURN_UNDEAD: "アンデッド恐怖",
    TURN_EVIL: "邪悪恐怖",
    TURN_ALL: "モンスター恐怖",
    DISP_UNDEAD: "アンデッド退散",
    DISP_EVIL: "邪悪退散ダメージ",
    DISP_ALL: "全モンスター退散",
    DISP_DEMON: "悪魔退散",
    DISP_LIVING: "生命退散",
    ROCKET: "ロケット",
    NUKE: "放射性廃棄物",
    MAKE_RUNE_PROTECTION: "守りのルーン生成",
    STASIS: "モンスター拘束",
    STONE_WALL: "壁生成",
    DEATH_RAY: "死の光線",
    STUN: "朦朧",
    HOLY_FIRE: "聖なる炎",
    HELL_FIRE: "地獄の劫火",
    DISINTEGRATE: "分解",
    CHARM: "モンスター魅了",
    CONTROL_UNDEAD: "アンデッド支配",
    CONTROL_ANIMAL: "動物支配",
    PSI: "精神攻撃",
    PSI_DRAIN: "精神吸収",
    TELEKINESIS: "念動力",
    JAM_DOOR: "施錠",
    DOMINATION: "精神支配",
    DISP_GOOD: "善良退散",
    DRAIN_MANA: "魔力吸収",
    MIND_BLAST: "精神攻撃",
    BRAIN_SMASH: "脳攻撃",
    CAUSE_1: "軽傷の呪い",
    CAUSE_2: "重傷の呪い",
    CAUSE_3: "致命傷の呪い",
    CAUSE_4: "秘孔を突く",
    HAND_DOOM: "破滅の手",
    CAPTURE: "捕獲",
    ANIM_DEAD: "死者復活",
    CHARM_LIVING: "生命魅了",
    IDENTIFY: "鑑定",
    ATTACK: "白兵攻撃",
    ENGETSU: "円月",
    GENOCIDE: "抹殺",
    PHOTO: "撮影",
    CONTROL_DEMON: "悪魔支配",
    LAVA_FLOW: "溶岩流",
    BLOOD_CURSE: "血の呪い",
    SEEKER: "シーカーレイ",
    SUPER_RAY: "スーパーレイ",
    STAR_HEAL: "星の癒し",
    WATER_FLOW: "流水",
    CRUSADE: "聖戦",
    STASIS_EVIL: "邪悪拘束",
    WOUNDS: "創傷",
    E_GENOCIDE: "元素抹殺",
    VOID_MAGIC: "虚無",
    ABYSS: "深淵",
    HUNGRY: "空腹",
    PLAYER_SHOOT: "プレイヤー射撃",
    PLAYER_MELEE: "プレイヤー近接",
    MONSTER_SHOOT: "モンスター射撃",
    MONSTER_MELEE: "モンスター近接",
  };
  return labels[token] || token.replace(/_/g, " ").toLowerCase();
}

function attributeTypeCategory(token) {
  if (/^(ELEC|POIS|ACID|COLD|FIRE|PLASMA|WATER|LITE|DARK|LITE_WEAK|DARK_WEAK|SHARDS|SOUND|CONFUSION|FORCE|INERTIAL|MANA|METEOR|ICE|CHAOS|NETHER|DISENCHANT|NEXUS|TIME|GRAVITY|ROCKET|NUKE|HOLY_FIRE|HELL_FIRE|DISINTEGRATE|PSY_SPEAR|MISSILE|SEEKER|SUPER_RAY|VOID_MAGIC|ABYSS)$/.test(token)) return "ダメージ / Damage";
  if (/^(KILL_|MAKE_)/.test(token) || /^(JAM_DOOR|STONE_WALL|LAVA_FLOW|WATER_FLOW|MAKE_RUNE_PROTECTION)$/.test(token)) return "地形 / Feature";
  if (/^(OLD_|AWAY_|TURN_|DISP_|CONTROL_)/.test(token) || /^(STASIS|STASIS_EVIL|STUN|CHARM|DOMINATION|CAPTURE|GENOCIDE|E_GENOCIDE|PHOTO|ANIM_DEAD|CHARM_LIVING|ENGETSU|CRUSADE|HYPODYNAMIA|WOUNDS)$/.test(token)) return "モンスター制御 / Monster utility";
  if (/^CAUSE_/.test(token) || /^(PSI|PSI_DRAIN|TELEKINESIS|DRAIN_MANA|MIND_BLAST|BRAIN_SMASH|HAND_DOOM|DEATH_RAY|BLOOD_CURSE)$/.test(token)) return "精神・呪い / Mind or curse";
  if (/^(PLAYER_|MONSTER_)/.test(token) || token === "ATTACK") return "内部処理 / Internal";
  return "その他 / Other";
}

function parseAttributeSwitchHandlers(rel, prefix) {
  const src = readSource(rel);
  const handlers = new Map();
  let pending = [];
  for (const line of src.split(/\r?\n/)) {
    const caseMatch = line.match(/case\s+AttributeType::([A-Z0-9_]+)\s*:/);
    if (caseMatch) {
      pending.push(caseMatch[1]);
      continue;
    }
    const fnMatch = line.match(new RegExp(`\\b(${prefix}[A-Za-z0-9_]+)\\b`));
    const attackMatch = line.includes("do_cmd_attack") ? ["do_cmd_attack"] : null;
    const action = fnMatch?.[1] || attackMatch?.[0];
    if (action && pending.length) {
      for (const token of pending) handlers.set(token, action);
      pending = [];
    }
    if (/default\s*:/.test(line)) pending = [];
  }
  return handlers;
}

function parseAttributeColorMap() {
  const src = readSource("src/term/gameterm.cpp");
  const colors = new Map();
  let pending = [];
  for (const line of src.split(/\r?\n/)) {
    const caseMatch = line.match(/case\s+AttributeType::([A-Z0-9_]+)\s*:/);
    if (caseMatch) {
      pending.push(caseMatch[1]);
      continue;
    }
    const returnMatch = line.match(/return\s+([^;]+);/);
    if (returnMatch && pending.length) {
      for (const token of pending) colors.set(token, returnMatch[1].trim());
      pending = [];
    }
    if (/default\s*:/.test(line)) pending = [];
  }
  return colors;
}

function attributeMentions(rel) {
  const src = readSource(rel);
  return new Set([...src.matchAll(/AttributeType::([A-Z0-9_]+)/g)].map((m) => m[1]));
}

function buildAttributeTypeAnalysisPages() {
  const enumMap = enumConstantMap("src/effect/attribute-types.h", "enum class AttributeType");
  const playerHandlers = parseAttributeSwitchHandlers("src/effect/effect-player-switcher.cpp", "effect_player_");
  const monsterHandlers = parseAttributeSwitchHandlers("src/effect/effect-monster-switcher.cpp", "effect_monster_");
  const featureMentions = attributeMentions("src/effect/effect-feature.cpp");
  const itemMentions = attributeMentions("src/effect/effect-item.cpp");
  const colors = parseAttributeColorMap();
  const attrs = [...enumMap].map(([token, value]) => ({
    token,
    value,
    label: attributeTypeLabel(token),
    category: attributeTypeCategory(token),
    player: playerHandlers.get(token) || "",
    monster: monsterHandlers.get(token) || "",
    feature: featureMentions.has(token),
    item: itemMentions.has(token),
    color: colors.get(token) || "",
    file: `Analysis-AttributeType-${token}`,
  }));

  const mark = (v) => (v ? "○" : "-");
  const indexRows = attrs.map((a) => [
    String(a.value),
    `[${a.label}<br><code>AttributeType::${a.token}</code>](${a.file})`,
    a.category,
    a.player ? `\`${a.player}()\`` : "-",
    a.monster ? `\`${a.monster}()\`` : "-",
    mark(a.feature),
    mark(a.item),
    a.color ? `\`${a.color}\`` : "-",
  ]);
  const index =
    [
      "# AttributeType 一覧",
      "",
      "[← 解析 / Analysis](Analysis)",
      "",
      "`AttributeType` は投射・ブレス・ボルト・LOS効果などで使われる効果属性IDです。値は `src/effect/attribute-types.h`、対象別の処理先は `src/effect/effect-*-switcher.cpp`、地形・アイテムへの副作用は `effect-feature.cpp` / `effect-item.cpp`、描画色は `src/term/gameterm.cpp` に基づきます。",
      "",
      mdTable(["ID", "属性 / AttributeType", "分類", "プレイヤー処理", "モンスター処理", "地形", "アイテム", "弾色"], indexRows),
    ].join("\n") +
    guideFooter("`src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`");

  // Hand-authored, source-derived detail prose lives in tools/attribute/Attribute-<PascalSlug>.md
  // (one file per attribute, real markdown). Grafted below the auto-derived reference table.
  const attrSlug = (t) => t.toLowerCase().split("_").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("");
  const readAttrProse = (t) => {
    try {
      return readFileSync(join(__dirname, "attribute", `Attribute-${attrSlug(t)}.md`), "utf8").replace(/\r?\n/g, "\n").trim();
    } catch {
      return "";
    }
  };
  const genericHowto = [
    "## 処理の読み方",
    "",
    "- プレイヤーが効果を受ける場合は `switch_effects_player()` の分岐が使われます。",
    "- モンスターが効果を受ける場合は `switch_effects_monster()` の分岐が使われます。",
    "- 地形・アイテム欄が `○` の属性は、ダメージ以外に床/壁/ドア/罠/アイテム破壊などの副作用を持つ可能性があります。",
    "- 弾色は `spell_color()` の新グラフィック分岐から抽出しています。通常表示では `gf_colors` のランダム色が使われる場合があります。",
  ].join("\n");
  const detailPages = attrs.map((a) => {
    const rows = [
      ["ID", String(a.value)],
      ["enum", `\`AttributeType::${a.token}\``],
      ["分類", a.category],
      ["プレイヤー処理", a.player ? `\`${a.player}()\`` : "未処理（defaultでダメージ0）"],
      ["モンスター処理", a.monster ? `\`${a.monster}()\`` : "未処理（defaultでスキップ/ダメージ0）"],
      ["地形処理", a.feature ? "`effect-feature.cpp` で参照" : "-"],
      ["アイテム処理", a.item ? "`effect-item.cpp` で参照" : "-"],
      ["描画色", a.color ? `\`${a.color}\`` : "既定色"],
    ];
    const prose = readAttrProse(a.token);
    const body = [
      `# ${a.label} / AttributeType::${a.token}`,
      "",
      "[← AttributeType 一覧](Analysis-AttributeTypes)",
      "",
      mdTable(["項目", "内容"], rows),
      "",
      prose || genericHowto,
    ].join("\n") +
    guideFooter("`src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`");
    return { file: `${a.file}.md`, content: body };
  });

  return [{ file: "Analysis-AttributeTypes.md", content: index }, ...detailPages];
}

// ---- 解析 / Analysis pages: source-derived deep-dives into game mechanics.
// Ported & re-verified from the old PukiWiki (mars.kmc.gr.jp/~dis/heng_wiki 解析/*)
// against the CURRENT C++ source. Same array-driven template as the ironman set.
// Being filled in incrementally; each entry is fully re-derived, not copied.

// Analysis metadata at MODULE scope so buildAnalysis() AND buildSidebar() share ONE list:
// add an entry here and it appears in both the index page and the sidebar automatically.
// Body markdown lives in tools/analysis/<file>.md (kept out of this script so the long,
// code-fence-heavy prose isn't JS-escaped). Each was re-derived from current C++ source.
const ANALYSIS = [
    { file: "Analysis-MeleeWeapon", ja: "近接武器攻撃", cat: "combat", desc: "近接武器のダメージ計算（ダイス・スレイ・会心・各種ボーナス）", src: "`src/player-attack/player-attack.cpp`, `src/combat/slaying.cpp` ほか" },
    { file: "Analysis-MartialArts", ja: "近接素手攻撃", cat: "combat", desc: "モンク等の武術打撃テーブルとダメージ", src: "`src/mind/monk-attack.cpp`, `src/combat/martial-arts-table.cpp`" },
    { file: "Analysis-Shooting", ja: "射撃攻撃", cat: "combat", desc: "弓・弩の射撃ダメージ・命中・射程・矢弾破損", src: "`src/combat/shoot.cpp`, `src/system/baseitem/baseitem-key.cpp`" },
    { file: "Analysis-Critical", ja: "会心の一撃", cat: "combat", desc: "近接・射撃のクリティカル判定式と威力倍率", src: "`src/combat/attack-criticality.cpp`, `src/combat/shoot.cpp`" },
    { file: "Analysis-Blows", ja: "攻撃回数", cat: "combat", desc: "近接の攻撃回数（num_blow）の決定ルール", src: "`src/player/player-status.cpp`, `src/combat/attack-power-table.cpp`" },
    { file: "Analysis-HitChance", ja: "命中率計算", cat: "combat", desc: "基本命中値とACから命中率(%)を求める式、近接/射撃/投擲の命中値合成、モンスター側の命中判定", src: "`src/combat/attack-accuracy.cpp`, `src/player/player-status.cpp`, `src/mind/mind-samurai.cpp`" },
    { file: "Analysis-MonsterGen", ja: "モンスター生成", cat: "monster", desc: "フロア初期配置・継続スポーン・階層による選択・経過日数のOOD（格上）化・グループ/護衛/大群・生成時の睡眠", src: "`src/monster-floor/monster-generator.cpp`, `src/monster/monster-list.cpp`（get_mon_num）, `src/monster-floor/one-monster-placer.cpp`, `src/floor/cave-generator.cpp`, `src/world/world-turn-processor.cpp`" },
    { file: "Analysis-SpecialRooms", ja: "特殊部屋生成", cat: "monster", desc: "巣・巣窟・ヴォールトの出現条件（部屋タイプ別の最小階と階層別頻度）、巣/巣窟のテーマ別最小階、記号別の格上モンスター生成レベル", src: "`src/room/room-info-table.cpp`, `src/room/room-generator.cpp`, `src/room/rooms-nest.cpp`, `src/room/rooms-pit.cpp`, `src/room/pit-nest-util.cpp`, `src/room/rooms-vault.cpp`, `src/room/treasure-deployment.cpp`" },
    { file: "Analysis-MonsterMelee", ja: "モンスターの近接攻撃", cat: "monster", desc: "モンスター打撃の命中・効果・状態異常", src: "`src/monster-attack/`" },
    { file: "Analysis-MonsterSpells", ja: "モンスターの攻撃魔法", cat: "monster", desc: "ブレス/ボルト/ボール等のダメージ式", src: "`src/mspell/mspell-damage-calculator.cpp`" },
    { file: "Analysis-MonsterFlags", ja: "モンスターフラグ", cat: "monster", desc: "種族フラグの分類と意味", src: "`src/monster-race/`" },
    { file: "Analysis-MonsterAI", ja: "モンスターの行動決定", cat: "monster", desc: "1ターンの行動決定フロー（エネルギーと距離による足切り・起床判定・魔法詠唱の可否と選択優先順位・SMART_LEARN耐性回避・移動方向決定・逃走判断・移動先グリッド探索）", src: "`src/monster/monster-processor.cpp`, `src/monster-floor/monster-direction.cpp`, `src/monster-floor/monster-sweep-grid.cpp`, `src/monster-floor/monster-safety-hiding.cpp`, `src/monster-floor/monster-runaway.cpp`, `src/mspell/mspell-attack.cpp`, `src/mspell/mspell-selector.cpp`, `src/mspell/improper-mspell-remover.cpp`, `src/monster/monster-status.cpp`" },
    { file: "Analysis-MonsterDeath", ja: "モンスター死亡処理", cat: "monster", desc: "死亡時のドロップ・召喚・クエスト処理", src: "`src/monster-floor/monster-death.cpp` ほか" },
    { file: "Analysis-Experience", ja: "経験値", cat: "chara", desc: "レベルアップ閾値とモンスター撃破経験値の計算", src: "`src/monster/monster-damage.cpp`, `src/player/player-status-table.cpp`" },
    { file: "Analysis-HitPoints", ja: "最大HP（ヒットポイント）", cat: "chara", desc: "体力ロール配列・ヒットダイス・CON補正・職業補正（狂戦士/スペルマスター）・一時効果による最大HPの計算", src: "`src/player/player-status.cpp`（update_max_hitpoints）, `src/spell/spells-status.cpp`（roll_hitdice）, `src/player/player-status-table.cpp`（adj_con_mhp）" },
    { file: "Analysis-StatMax", ja: "能力の最大値", cat: "chara", desc: "能力値の内部表現と上限（18/xx の仕組み）", src: "`src/birth/birth-stat.cpp`, `src/player/player-status.cpp`" },
    { file: "Analysis-StatGain", ja: "能力が上昇時にどれだけ増えるか", cat: "chara", desc: "能力上昇時の増加量の計算", src: "`src/status/base-status.cpp`（inc_stat）" },
    { file: "Analysis-Skills", ja: "技能・熟練度", cat: "chara", desc: "武器・素手・二刀流・乗馬・盾・呪文の熟練度：ランク閾値、上昇の契機と上昇量・条件、命中/AC/消費MP/失率などへの効果、職業別の上限一覧", src: "`src/player/player-skill.cpp`, `src/player/player-status.cpp`, `src/spell/spell-info.cpp`, `lib/edit/ClassSkillDefinitions.jsonc`" },
    { file: "Analysis-Regen", ja: "自然回復", cat: "chara", desc: "HP/MP の自然回復量の計算", src: "`src/hpmp/hp-mp-processor.cpp`, `src/hpmp/hp-mp-regenerator.cpp`" },
    { file: "Analysis-Speed", ja: "加速内部値", cat: "chara", desc: "速度の内部値と行動頻度の関係", src: "`src/core/speed-table.cpp`, `src/system/gamevalue.h`" },
    { file: "Analysis-TimedEffects", ja: "一時的効果", cat: "chara", desc: "加速・ヒーロー等の一時ステータス一覧", src: "`src/status/buff-setter.cpp` ほか" },
    { file: "Analysis-Stun", ja: "朦朧処理", cat: "chara", desc: "プレイヤーとモンスターの朦朧蓄積・効果・自然回復", src: "`src/timed-effect/player-stun.cpp`, `src/status/bad-status-setter.cpp`, `src/core/magic-effects-timeout-reducer.cpp`, `src/monster/monster-status.cpp`" },
    { file: "Analysis-SavingThrow", ja: "魔法防御", cat: "chara", desc: "セービングスローの算出式と抵抗判定", src: "`src/player/player-status.cpp`, `src/spell/spells-diceroll.cpp`" },
    { file: "Analysis-Mutation", ja: "突然変異", cat: "chara", desc: "突然変異の分類・獲得契機・効果", src: "`src/mutation/`" },
    { file: "Analysis-Curse", ja: "呪い", cat: "chara", desc: "装備の呪いの種類と効果", src: "`src/inventory/inventory-curse.cpp`, `src/object-enchant/object-curse.cpp`" },
    { file: "Analysis-MagicAttribute", ja: "魔術属性攻撃", cat: "combat", desc: "武器の魔術属性(TR_BRAND_MAGIC)のランダム発動効果", src: "`src/player-attack/player-attack.cpp`, `src/player-attack/attack-chaos-effect.cpp`" },
    { file: "Analysis-ChaosEffect", ja: "カオス的効果", cat: "combat", desc: "カオスブランド武器が起こすランダム効果", src: "`src/player-attack/attack-chaos-effect.cpp`" },
    { file: "Analysis-DrainCharge", ja: "敵打撃の充填魔力吸収処理", cat: "monster", desc: "敵打撃による杖・魔法棒・MPの吸収", src: "`src/monster-attack/monster-eating.cpp`, `src/monster-attack/monster-attack-switcher.cpp`" },
    { file: "Analysis-Android", ja: "アンドロイドのレベル", cat: "chara", desc: "経験値でなく装備の価値で決まるレベル", src: "`src/racial/racial-android.cpp`, `src/player/player-status.cpp`" },
    { file: "Analysis-Autoroller", ja: "オートローラー", cat: "chara", desc: "能力値のダイスと自動振り直しの仕組み", src: "`src/birth/auto-roller.cpp`, `src/birth/birth-stat.cpp`" },
    { file: "Analysis-ChaosPatron", ja: "カオスパトロンからの報酬", cat: "chara", desc: "カオスの守護悪魔が与える報酬・懲罰", src: "`src/player/patron.cpp`" },
    { file: "Analysis-ClassMagicDerivation", ja: "職業魔法の習得レベル・消費MP・難易度（得意さの段階）", cat: "chara", desc: "職業別の魔法の習得レベル・消費MP・難易度を「魔法の基準値＋職業×領域の得意さの段階」から求める仕組み（develop にマージ済みの式・職業×領域の段階・例外・定義の書き方・仮仕様から変わった点）", src: "`lib/edit/ClassMagicDefinitions.jsonc`, `lib/edit/ClassMagicDefinitions.md`, `lib/edit/SpellDefinitions.jsonc`, `src/spell/magic-aptitude.cpp`, `src/definitions-reader/magic-reader.cpp`, `src/player/player-realm.cpp`" },
    { file: "Analysis-DarkRealmPenalty", ja: "暗黒領域の失敗ペナルティ", cat: "chara", desc: "死の領域などの詠唱失敗時の副作用", src: "`src/cmd-action/cmd-spell.cpp`, `src/realm/realm-death.cpp`" },
    { file: "Analysis-ArmorManaPenalty", ja: "最大MPへの装備重量ペナルティ", cat: "chara", desc: "装備重量・籠手による最大MP減少", src: "`src/player/player-status.cpp`（calc_mana）" },
    { file: "Analysis-Riding", ja: "騎乗時処理", cat: "chara", desc: "騎乗の速度・落馬判定・戦闘への影響", src: "`src/pet/pet-fall-off.cpp`, `src/mind/mind-cavalry.cpp`" },
    { file: "Analysis-ItemGeneration", ja: "アイテム生成（良品・優品・エゴ・アーティファクト）", cat: "item", desc: "種類の抽選から品質判定までの流れと、ダンジョンの良品・優品判定率の上限", src: "`src/floor/floor-object.cpp`, `src/system/floor/floor-info.cpp`, `src/system/baseitem/baseitem-allocation.cpp`, `src/object-enchant/item-magic-applier.cpp`, `src/system/item/item-entity.cpp`, `src/object-enchant/weapon/melee-weapon-enchanter.cpp`" },
    { file: "Analysis-ItemLevel", ja: "アイテムレベルが決まるルール", cat: "item", desc: "アイテムの抽選深度と強化度を決める生成レベル", src: "`src/floor/floor-object.cpp`, `src/object-enchant/item-magic-applier.cpp`" },
    { file: "Analysis-DeviceUse", ja: "魔法道具使用成功率", cat: "item", desc: "杖・魔法棒・ロッドの使用成否（使用魔法道具技能とアイテムレベルの判定式・成功率）とキャラ画面表示との対応", src: "`src/object-use/zapwand-execution.cpp`, `src/object-use/use-execution.cpp`, `src/object-use/zaprod-execution.cpp`, `src/player/player-status.cpp`（calc_device_ability）, `src/view/status-first-page.cpp`（likert）, `src/system/gamevalue.h`" },
    { file: "Analysis-EatMagic", ja: "魔力喰い", cat: "item", desc: "杖・魔法棒・ロッドから魔力を吸収してMPへ変換する能力の成功率・MP回復量・暴発時の破損率", src: "`src/mind/mind-mage.cpp`（eat_magic）, `src/racial/racial-switcher.cpp`, `src/action/mutation-execution.cpp`" },
    { file: "Analysis-WeaponRepair", ja: "折れた武器修復", cat: "item", desc: "折れた武器・アーティファクトの修復サービス", src: "`src/market/building-craft-fix.cpp`" },
    { file: "Analysis-Recharge", ja: "魔力充填", cat: "item", desc: "魔法棒・杖・ロッドへの魔力充填の充填パワー・成否判定・充填量・失敗時の破損率（クラス別）", src: "`src/spell-kind/magic-item-recharger.cpp`" },
    { file: "Analysis-FloorGeneration", ja: "フロア生成", cat: "system", desc: "ダンジョン階の生成手順（フロアサイズ・洞窟/湖/破壊・部屋とトンネル・階段・物とモンスターの配置・連結性チェック・雰囲気）と特殊フロア", src: "`src/floor/floor-generator.cpp`, `src/floor/cave-generator.cpp`, `src/room/room-generator.cpp`, `src/grid/feature-generator.cpp`, `src/floor/floor-events.cpp`" },
    { file: "Analysis-Store", ja: "店舗", cat: "system", desc: "店の在庫更新と売買価格の計算", src: "`src/store/`" },
    { file: "Analysis-Rumor", ja: "噂", cat: "system", desc: "噂の階級・種類・取得方法（宿屋/店主/巻物）と副次効果（街解禁・帰還・知識）", src: "`src/rumor/`, `src/store/rumor.cpp`, `src/store/say-comments.cpp`, `src/cmd-building/cmd-inn.cpp`" },
    { file: "Analysis-Autopick", ja: "自動拾い", cat: "system", desc: "自動拾い設定の書式とマッチング判定", src: "`src/autopick/`" },
    { file: "Analysis-Glass", ja: "ガラス地形", cat: "system", desc: "ガラス地形の性質（視線・破壊・通過）", src: "`lib/edit/TerrainDefinitions.jsonc`, `src/system/enums/terrain/terrain-characteristics.h`" },
    { file: "Analysis-AncientGrudge", ja: "太古の怨念", cat: "system", desc: "TY_CURSE が起こす凶悪なランダム効果", src: "`src/spell-kind/spells-random.cpp`" },
    { file: "Analysis-WizardCommand", ja: "ウィザードコマンド", cat: "system", desc: "デバッグ用ウィザードコマンド一覧", src: "`src/wizard/`" },
    { file: "Analysis-LaunchOptions", ja: "起動オプション", cat: "system", desc: "コマンドライン起動オプション（Windows版＝セーブファイル指定＋デバッグ用＋Bot向けJSON出力・設定はINI＋オプションメニュー／POSIX版＝1文字オプション一覧・-dによるlibディレクトリ再定義・--以降の表示モジュールサブオプション・環境変数ANGBAND_PATH・usageに載るが未実装の-f/-w）", src: "`src/main.cpp`, `src/main-win.cpp`, `src/main-win/commandline-win.cpp`" },
    { file: "Analysis-LaunchOptions", ja: "起動オプション", cat: "system", desc: "コマンドライン起動オプション（Windows版＝セーブファイル指定＋デバッグ用＋Bot向けJSON出力・設定はINI＋オプションメニュー／POSIX版＝1文字オプション一覧・-dによるlibディレクトリ再定義・--以降の表示モジュールサブオプション・環境変数ANGBAND_PATH・usageに載るが未実装の-f/-w）", src: "`src/main.cpp`, `src/main-win.cpp`, `src/main-win/commandline-win.cpp`" },
    { file: "Analysis-BotJsonOutput", ja: "Bot向けJSON出力モード", cat: "dev", desc: "`--bot-json-output` で有効になるJSON Lines出力（5種のスナップショットとその出力タイミング・共通スナップショットの全フィールド・記憶マップ/モンスター3系統/アイテムの鑑定段階・store/character/knowledge/lookの各ブロック・ファイル運用とフェアプレイのための伏せ字規則）", src: "`src/bot/bot-json-output.cpp`, `src/bot/bot-json-output.h`, `src/game-option/runtime-arguments.cpp`, `src/main.cpp`, `src/main-win/commandline-win.cpp`" },
    { file: "Analysis-FixedQuestJsonc", ja: "固定クエストのJSONC移行", cat: "dev", desc: "固定クエスト定義の .txt → per-quest JSONC 移行の仕様（ファイル構成・スキーマ・データモデル・旧 parse_qtw_* との挙動対応）とフォローアップ予定", src: "`lib/edit/quests/*.jsonc`, `src/info-reader/quest-reader.cpp`, `src/system/dungeon/quest-fixed-map.cpp`, `src/floor/fixed-map-generator.cpp`, `schema/Quest.schema.json`" },
    { file: "Analysis-ClassMagicAptitude", ja: "職業魔法の得意さの段階（仮仕様）", cat: "dev", desc: "ClassMagicDefinitions を「魔法の基準表＋得意さの段階」に変える仮仕様（データ形式・導出の式・職業×領域の段階・移行）と、職業別の現行値との差分一覧", src: "`lib/edit/ClassMagicDefinitions.jsonc`, `lib/edit/SpellDefinitions.jsonc`, `src/info-reader/magic-reader.cpp`, `src/spell/technic-info-table.cpp`" },
    { file: "Analysis-SnatcherPort", ja: "憑依術師の移植案（仮仕様）", cat: "dev", desc: "XAngband の職業「憑依術師（Snatcher）」を変愚蛮怒へ移植する設計案（憑依の条件、身体から得る速度・HP・AC・耐性、身体の魔法、素手の打撃と打撃回数、触るソース、判断が要る点）", src: "XAngband 1.3.1 `src/snatch.c`, `src/mspells3.c`, `src/cmd1.c`; 変愚蛮怒 `src/player/player-status.cpp`, `lib/edit/MonraceDefinitions.jsonc`" },
    { file: "Analysis-SnatcherPort-Appendix", ja: "憑依術師の移植案（仮仕様）: 試算の付録", cat: "dev", desc: "憑依できる 930 種族について、身体のヒットダイス・速度・AC・素手の打撃ダメージ・打撃回数を試算した表", src: "`lib/edit/MonraceDefinitions.jsonc`, `src/combat/attack-accuracy.cpp`, `src/combat/attack-power-table.cpp`" },
    { file: "Analysis-DeathRealmRework", ja: "暗黒領域の調整案（仮仕様）", cat: "dev", desc: "暗黒領域を近接主体のキャラクターにも魅力のある領域にする調整の仮案（削除・追加・巻の移動の一覧、調整後の 4 冊の配置、追加する呪文の仮仕様、残っている論点、職業への影響）", src: "`lib/edit/SpellDefinitions.jsonc`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/realm/realm-death.cpp`, `src/mspell/mspell-damage-calculator.cpp`" },
  ];
  // Categorised to match the sidebar's Analysis grouping (buildSidebar): Resistances and
  // Mutations sit under Character, AttributeType under System (last, after the system prose
  // pages). Score is injected at the top of the System section in the index loop below.
  const GENERATED_ANALYSIS = [
    { file: "Resistances", ja: "プレイヤー耐性一覧", cat: "chara", desc: "耐性・免疫・弱点・能力値維持・防御能力の具体的効果（耐性→軽減の逆引き）", src: "`src/object-enchant/tr-types.h`" },
    { file: "Mutations", ja: "突然変異一覧", cat: "chara", desc: "発動型・ランダム発動型・常時型の全96種を種類別に分類", src: "`src/mutation/mutation-flag-types.h`" },
    { file: "Analysis-AttributeTypes", ja: "AttributeType 一覧", cat: "system", desc: "効果属性ID（酸・火炎…）別の対象別処理（属性→効果の順引き）", src: "`src/effect/attribute-types.h`, `src/effect/effect-*-switcher.cpp`" },
  ];

// Sidebar shares ANALYSIS above; these are the per-category groups it renders (combat/
// monster/chara/item/system), in order, with labels matching the Analysis index's CATS.
const ANALYSIS_SIDEBAR_CATS = [
  ["combat", "⚔️ 戦闘 / Combat"],
  ["monster", "👹 モンスター / Monsters"],
  ["chara", "🧙 キャラクター / Character"],
  ["item", "🎒 アイテム / Items"],
  ["system", "⚙️ システム・その他 / System"],
  ["dev", "🛠️ 開発 / Development"],
];

// Generated tables that an analysis body can embed with a `<!--GEN:name-->` line of its own.
// Keeps the long prose in tools/analysis/*.md while the data-derived tables stay derived.
const ANALYSIS_TABLES = {
  // 得意さの段階 1 つあたりの動き (ClassMagicDefinitions の aptitude_steps)。
  "class-magic-aptitude-steps": () => {
    const steps = load("ClassMagicDefinitions.jsonc").aptitude_steps;
    return mdTable(
      ["記号", "項目", "値", "意味"],
      [
        ["L", "`learn_level_percent`", String(steps.learn_level_percent), "習得レベルの動き（基準 × (50 − 基準) / 50 に対する百分率）"],
        ["M", "`mana_cost_percent`", String(steps.mana_cost_percent), "消費MP の倍率の動き（百分率）"],
        ["D", "`difficulty`", String(steps.difficulty), "難易度の動き"],
      ],
    );
  },
  // 段階 −3〜+3 の早見表。消費MP の倍率・難易度の増減・基準の習得レベルごとの習得レベル。
  "class-magic-aptitude-quick": () => {
    const steps = load("ClassMagicDefinitions.jsonc").aptitude_steps;
    const stages = [-3, -2, -1, 0, 1, 2, 3];
    const head = (a) => (a > 0 ? `+${a}` : a < 0 ? `−${-a}` : "0");
    const baseLevels = [1, 2, 3, 5, 7, 10, 12, 15, 20, 25, 30, 35, 40, 45, 48, 50];
    const general = mdTable(
      ["段階", ...stages.map(head)],
      [
        ["消費MP", ...stages.map((a) => `×${100 - steps.mana_cost_percent * a}%`)],
        ["難易度", ...stages.map((a) => { const d = -steps.difficulty * a; return d > 0 ? `+${d}` : d < 0 ? `−${-d}` : "0"; })],
      ],
    );
    const levels = mdTable(
      ["基準 Lv", ...stages.map(head)],
      baseLevels.map((lv) => [
        String(lv),
        ...stages.map((a) => String(deriveMagicByAptitude(steps, { learn_level: lv, mana_cost: 1, difficulty: 0 }, a).learn_level)),
      ]),
    );
    return `${general}\n\n習得レベル（左端が基準の習得レベル）:\n\n${levels}`;
  },
  // 職業 × 領域の得意さの段階と例外の数。
  "class-magic-aptitude": () => {
    const L = legends("ClassMagic");
    const signed = (a) => (a > 0 ? `+${a}` : a < 0 ? `−${-a}` : "0");
    const rows = [];
    for (const c of D.ClassMagic) {
      const lbl = L.classLabel.get(c.name) || { ja: c.name };
      (c.realms || []).forEach((r, i) => {
        const rl = (L.realmLabel && L.realmLabel.get(r.name)) || { ja: r.name };
        const byStage = new Map();
        for (const o of r.overrides || []) byStage.set(o.aptitude, (byStage.get(o.aptitude) || 0) + 1);
        const overrides = [...byStage].map(([a, n]) => `${n} 魔法は ${signed(a)}`).join("、");
        rows.push([
          i === 0 ? `[${esc(lbl.ja)}](Class-Magic-${CLASS_SLUG(c.name)})` : "",
          esc(rl.ja),
          signed(r.aptitude),
          r.aptitude_as_second !== undefined ? signed(r.aptitude_as_second) : "—",
          r.max_book !== undefined ? `${r.max_book} 冊目まで` : "4 冊すべて",
          overrides || "—",
          (r.unlearnable || []).length ? String(r.unlearnable.length) : "—",
        ]);
      });
    }
    return mdTable(["職業", "領域", "段階", "第二領域に選んだときの段階", "習得できる巻", "魔法ごとの段階", "習得できない魔法"], rows);
  },
  // 職業 × 領域の例外 (魔法ごとの段階と、習得できない魔法) の名前の一覧。
  "class-magic-aptitude-exceptions": () => {
    const L = legends("ClassMagic");
    const spellName = buildSpellNameIndex();
    const signed = (a) => (a > 0 ? `+${a}` : a < 0 ? `−${-a}` : "0");
    const nameOf = (realm, tag) => {
      const nm = spellName(realm, tag);
      return esc(nm ? nm.ja : tag);
    };
    const rows = [];
    for (const c of D.ClassMagic) {
      const lbl = L.classLabel.get(c.name) || { ja: c.name };
      for (const r of c.realms || []) {
        const rl = (L.realmLabel && L.realmLabel.get(r.name)) || { ja: r.name };
        const byStage = new Map();
        for (const o of r.overrides || []) {
          if (!byStage.has(o.aptitude)) byStage.set(o.aptitude, []);
          byStage.get(o.aptitude).push(nameOf(r.name, o.spell_tag));
        }
        for (const [a, names] of byStage) rows.push([esc(lbl.ja), esc(rl.ja), `段階 ${signed(a)}（領域は ${signed(r.aptitude)}）`, names.join("、")]);
        if ((r.unlearnable || []).length) rows.push([esc(lbl.ja), esc(rl.ja), "習得できない", r.unlearnable.map((t) => nameOf(r.name, t)).join("、")]);
      }
    }
    return mdTable(["職業", "領域", "扱い", "魔法"], rows);
  },
  // 職業 × 技能4種（素手・二刀流・乗馬・盾）の開始/上限ランク。
  "class-skill-caps": () => {
    const L = legends("ClassMagic");
    const caps = parseClassSkillCaps();
    const cell = (sk, rankFn) => {
      if (!sk) return "-";
      const start = rankFn(sk.start);
      const max = rankFn(sk.max);
      return start === max ? max : `${start} → ${max}`;
    };
    const rows = D.ClassMagic.map((c, i) => {
      const lbl = L.classLabel.get(c.name) || { ja: c.name, en: c.name };
      const s = (caps.get(c.name) || caps.get(i) || {}).skills || {};
      return [
        `[${esc(lbl.ja)}](Class-${CLASS_SLUG(c.name)})`,
        cell(s[0], weaponExpRank),
        cell(s[1], weaponExpRank),
        cell(s[2], ridingExpRank),
        cell(s[3], weaponExpRank),
      ];
    });
    return mdTable(["職業 / Class", "素手", "二刀流", "乗馬", "盾"], rows);
  },
  // 職業 × 武器分類ごとの初期/上限ランクの内訳（同一ランクの武器はまとめ、少数派を全列挙）。
  "class-weapon-caps": () => {
    const L = legends("ClassMagic");
    const caps = parseClassSkillCaps();
    // ランク別に武器をまとめる。最多のランクは「下記以外」と表記し、残りは武器名を全列挙する。
    const group = (entries, pick) => {
      const byRank = new Map();
      for (const e of entries) {
        const r = pick(e);
        if (!byRank.has(r)) byRank.set(r, []);
        byRank.get(r).push(e.ja);
      }
      if (byRank.size === 0) return "-";
      const ranks = [...byRank.keys()].sort((a, b) => SKILL_RANKS.indexOf(b) - SKILL_RANKS.indexOf(a));
      if (ranks.length === 1) return `${ranks[0]}（全て）`;
      let biggest = ranks[0];
      for (const r of ranks) {
        if (byRank.get(r).length > byRank.get(biggest).length) biggest = r;
      }
      return ranks
        .map((r) => (r === biggest ? `${r}（下記以外）` : `${r}: ${byRank.get(r).map(esc).join("、")}`))
        .join(" ／ ");
    };
    const rows = [];
    for (const [i, c] of D.ClassMagic.entries()) {
      const lbl = L.classLabel.get(c.name) || { ja: c.name, en: c.name };
      const w = (caps.get(c.name) || caps.get(i) || {}).weapons;
      for (const [catLabel, tval] of WEAPON_CATEGORIES) {
        const entries = [];
        for (const it of WEAPON_ITEMS) {
          if (it.tval !== tval) continue;
          const cap = w?.get(`${tval - 19}|${it.sval}`);
          if (!cap) continue;
          entries.push({ ja: it.ja, start: SKILL_RANKS[cap.start] ?? "-", max: SKILL_RANKS[cap.max] ?? "-" });
        }
        rows.push([
          `[${esc(lbl.ja)}](Class-${CLASS_SLUG(c.name)})`,
          catLabel.split(" / ")[0],
          group(entries, (e) => e.start),
          group(entries, (e) => e.max),
        ]);
      }
    }
    return mdTable(["職業 / Class", "分類", "初期ランク", "上限ランク"], rows);
  },
};

function buildAnalysis() {
  const analysisNav = "[← 解析 / Analysis](Analysis)";
  const ALL_ANALYSIS = [...ANALYSIS, ...GENERATED_ANALYSIS];

  const readBody = (file) =>
    readFileSync(join(__dirname, "analysis", `${file}.md`), "utf8")
      .replace(/\r?\n/g, "\n")
      .trim()
      .replace(/^<!--GEN:([\w-]+)-->$/gm, (m, key) => {
        const gen = ANALYSIS_TABLES[key];
        if (!gen) throw new Error(`unknown GEN table: ${key}`);
        return gen();
      });

  const analysisPages = ANALYSIS.map((e) => ({
    file: `${e.file}.md`,
    content: `# ${e.ja}\n\n${analysisNav}\n\n${readBody(e.file)}` + guideFooter(e.src),
  }));
  const attributeTypePages = buildAttributeTypeAnalysisPages();

  // Same categories and order as the sidebar (ANALYSIS_SIDEBAR_CATS); no separate Catalogs
  // group — its pages are folded into Character (Resistances/Mutations) and System (Score,
  // AttributeType) to mirror the sidebar exactly.
  const CATS = [
    ["combat", "⚔️ 戦闘 / Combat"],
    ["monster", "👹 モンスター / Monsters"],
    ["chara", "🧙 キャラクター / Character"],
    ["item", "🎒 アイテム / Items"],
    ["system", "⚙️ システム・その他 / System"],
    ["dev", "🛠️ 開発 / Development"],
  ];
  const idx = [
    "# 解析 / Analysis",
    "",
    "変愚蛮怒のソースコードを読んで分かる内部仕様を、項目ごとに解説します。旧 Wiki（`mars.kmc.gr.jp/~dis/heng_wiki` の「解析」）の内容を **現行ソースから再検証・再導出** して移植したものです。",
    "",
  ];
  for (const [c, label] of CATS) {
    const rows = ALL_ANALYSIS.filter((e) => e.cat === c);
    if (!rows.length) continue;
    idx.push(`## ${label}`, "", "| 項目 | 内容 |", "| --- | --- |");
    // System leads with Score (its own guide page, not in ANALYSIS), matching the sidebar.
    if (c === "system") idx.push(`| [スコアの算出方法 / Scoring](Score) | ハイスコアの計算式 |`);
    for (const e of rows) idx.push(`| [${e.ja}](${e.file}) | ${e.desc} |`);
    // Hand-maintained page published directly to gh-pages (not generated from the wiki).
    if (c === "dev") idx.push(`| [テスト対象一覧 / Test targets](Development-Tests) | 開発用のテスト対象の一覧 |`);
    idx.push("");
  }
  idx.push("※ 旧 Wiki「解析」の全項目を移植し、現行ソースで再検証・再導出済みです。関連: [鉄人オプション](Ironman)。");
  const analysisIndex = idx.join("\n") + guideFooter("`mars.kmc.gr.jp/~dis/heng_wiki` 解析/* を現行ソースで再検証");

  return [{ file: "Analysis.md", content: analysisIndex }, ...analysisPages, ...attributeTypePages];
}

// ---- プレイヤー耐性一覧 / Player Resistances (逆引き of AttributeType). Body prose in
// tools/resistance/Resistance-<Slug>.md (source-derived: damage rate / status-prevention). ----
function buildResistance() {
  const RESISTANCE = [
    { file: "Resistance-Acid", ja: "酸耐性", cat: "elem", en: "TR_RES_ACID" },
    { file: "Resistance-Elec", ja: "電撃耐性", cat: "elem", en: "TR_RES_ELEC" },
    { file: "Resistance-Fire", ja: "火炎耐性", cat: "elem", en: "TR_RES_FIRE" },
    { file: "Resistance-Cold", ja: "冷気耐性", cat: "elem", en: "TR_RES_COLD" },
    { file: "Resistance-Pois", ja: "毒耐性", cat: "elem", en: "TR_RES_POIS" },
    { file: "Resistance-Lite", ja: "閃光耐性", cat: "high", en: "TR_RES_LITE" },
    { file: "Resistance-Dark", ja: "暗黒耐性", cat: "high", en: "TR_RES_DARK" },
    { file: "Resistance-Nether", ja: "地獄耐性", cat: "high", en: "TR_RES_NETHER" },
    { file: "Resistance-Nexus", ja: "因果混乱耐性", cat: "high", en: "TR_RES_NEXUS" },
    { file: "Resistance-Chaos", ja: "カオス耐性", cat: "high", en: "TR_RES_CHAOS" },
    { file: "Resistance-Disen", ja: "劣化耐性", cat: "high", en: "TR_RES_DISEN" },
    { file: "Resistance-Sound", ja: "轟音耐性", cat: "high", en: "TR_RES_SOUND" },
    { file: "Resistance-Shards", ja: "破片耐性", cat: "high", en: "TR_RES_SHARDS" },
    { file: "Resistance-Time", ja: "時間逆転耐性", cat: "high", en: "TR_RES_TIME" },
    { file: "Resistance-Water", ja: "水耐性", cat: "high", en: "TR_RES_WATER" },
    { file: "Resistance-Conf", ja: "混乱耐性", cat: "high", en: "TR_RES_CONF" },
    { file: "Resistance-Fear", ja: "恐怖耐性", cat: "high", en: "TR_RES_FEAR" },
    { file: "Resistance-Blind", ja: "盲目耐性", cat: "high", en: "TR_RES_BLIND" },
    { file: "Resistance-Curse", ja: "呪力耐性", cat: "high", en: "TR_RES_CURSE" },
    { file: "Resistance-ImmuneAcid", ja: "酸免疫", cat: "im", en: "TR_IM_ACID" },
    { file: "Resistance-ImmuneElec", ja: "電撃免疫", cat: "im", en: "TR_IM_ELEC" },
    { file: "Resistance-ImmuneFire", ja: "火炎免疫", cat: "im", en: "TR_IM_FIRE" },
    { file: "Resistance-ImmuneCold", ja: "冷気免疫", cat: "im", en: "TR_IM_COLD" },
    { file: "Resistance-ImmuneDark", ja: "暗黒免疫", cat: "im", en: "TR_IM_DARK" },
    { file: "Resistance-ImmuneLite", ja: "閃光免疫", cat: "im", en: "TR_IM_LITE" },
    { file: "Resistance-VulAcid", ja: "酸弱点", cat: "vul", en: "TR_VUL_ACID" },
    { file: "Resistance-VulElec", ja: "電撃弱点", cat: "vul", en: "TR_VUL_ELEC" },
    { file: "Resistance-VulFire", ja: "火炎弱点", cat: "vul", en: "TR_VUL_FIRE" },
    { file: "Resistance-VulCold", ja: "冷気弱点", cat: "vul", en: "TR_VUL_COLD" },
    { file: "Resistance-VulLite", ja: "閃光弱点", cat: "vul", en: "TR_VUL_LITE" },
    { file: "Resistance-VulCurse", ja: "呪力弱点", cat: "vul", en: "TR_VUL_CURSE" },
    { file: "Resistance-SustainStr", ja: "腕力維持", cat: "sust", en: "TR_SUST_STR" },
    { file: "Resistance-SustainInt", ja: "知能維持", cat: "sust", en: "TR_SUST_INT" },
    { file: "Resistance-SustainWis", ja: "賢さ維持", cat: "sust", en: "TR_SUST_WIS" },
    { file: "Resistance-SustainDex", ja: "器用さ維持", cat: "sust", en: "TR_SUST_DEX" },
    { file: "Resistance-SustainCon", ja: "耐久力維持", cat: "sust", en: "TR_SUST_CON" },
    { file: "Resistance-SustainChr", ja: "魅力維持", cat: "sust", en: "TR_SUST_CHR" },
    { file: "Resistance-FreeAction", ja: "麻痺知らず", cat: "ability", en: "TR_FREE_ACT" },
    { file: "Resistance-HoldExp", ja: "経験値維持", cat: "ability", en: "TR_HOLD_EXP" },
    { file: "Resistance-SeeInvis", ja: "可視透明", cat: "ability", en: "TR_SEE_INVIS" },
    { file: "Resistance-Reflect", ja: "反射", cat: "ability", en: "TR_REFLECT" },
    { file: "Resistance-Levitation", ja: "浮遊", cat: "ability", en: "TR_LEVITATION" },
  ];
  const nav = "[← プレイヤー耐性一覧 / Resistances](Resistances)";
  const readBody = (file) => readFileSync(join(__dirname, "resistance", `${file}.md`), "utf8").replace(/\r?\n/g, "\n").trim();
  const pages = RESISTANCE.map((e) => ({
    file: `${e.file}.md`,
    content: `# ${e.ja}（\`${e.en}\`）\n\n${nav}\n\n${readBody(e.file)}` +
      guideFooter("`src/player/player-damage.cpp`, `src/player/player-status-resist.cpp`, `src/player/player-status-flags.cpp` ほか"),
  }));
  const CATS = [
    ["elem", "🔥 元素耐性 / Elemental"],
    ["high", "🌀 上位・状態異常耐性 / High"],
    ["im", "🛡️ 免疫 / Immunity"],
    ["vul", "⚠️ 弱点 / Vulnerability"],
    ["sust", "💪 能力値維持 / Sustain"],
    ["ability", "✨ 防御能力 / Abilities"],
  ];
  const idx = [
    "# プレイヤー耐性一覧 / Player Resistances",
    "",
    "プレイヤーが持ちうる各耐性・免疫・弱点・能力値維持・防御能力の **具体的な効果**（ダメージ倍率式・状態異常の防止条件）をソースから解説します。属性側から見た処理は [AttributeType 一覧](Analysis-AttributeTypes) を参照してください（逆引きの関係）。",
    "",
  ];
  for (const [c, label] of CATS) {
    const rows = RESISTANCE.filter((e) => e.cat === c);
    if (!rows.length) continue;
    idx.push(`## ${label}`, "", "| 耐性 | フラグ |", "| --- | --- |");
    for (const e of rows) idx.push(`| [${e.ja}](${e.file}) | \`${e.en}\` |`);
    idx.push("");
  }
  const index = idx.join("\n") + guideFooter("`src/object-enchant/tr-types.h`, `src/player/player-damage.cpp`, `src/player/player-status-flags.cpp`");
  return [{ file: "Resistances.md", content: index }, ...pages];
}

// ---- 突然変異一覧 / Mutations catalog: all 96 PlayerMutationType classified by kind.
// The enum groups them 32/32/32 (activatable 0-31, "random" 32-63, constant 64-95), but 6
// entries in the middle block (SCOR_TAIL/HORNS/BEAK/TRUNK/TENTACLES natural attacks +
// CHAOS_GIFT) have NO time-based trigger in process_world_aux_mutation(), so they're
// reclassified by behaviour into 常時型 → counts are 32/26/38. Counts below are derived
// from the actual tables. Body tables in tools/mutations/*.md (source-derived). ----
function buildMutations() {
  const MUT = [
    { file: "Mutations-Activatable", ja: "発動型突然変異", desc: "「特殊能力を使う」コマンド（U、ローグライクではO）で任意に発動する能力（最低Lv・消費MP・失率あり）" },
    { file: "Mutations-Random", ja: "ランダム発動型突然変異", desc: "時間経過で低確率に自動発動する変異（多くは有害・諸刃）" },
    { file: "Mutations-Constant", ja: "常時型突然変異", desc: "取得中つねに能力値・耐性・オーラ等に影響する変異（相反ペアが多い）" },
  ];
  const nav = "[← 突然変異一覧 / Mutations](Mutations)";
  const readBody = (file) => readFileSync(join(__dirname, "mutations", `${file}.md`), "utf8").replace(/\r?\n/g, "\n").trim();
  const pages = MUT.map((e) => ({
    file: `${e.file}.md`,
    content: `# ${e.ja}\n\n${nav}\n\n${readBody(e.file)}` +
      guideFooter("`src/mutation/mutation-flag-types.h`, `src/racial/mutation-racial-selector.cpp`, `src/mutation/mutation-processor.cpp`, `src/io/mutations-dump.cpp` ほか"),
  }));
  const index =
    [
      "# 突然変異一覧 / Mutations",
      "",
      "変愚蛮怒の突然変異（`PlayerMutationType`、全96種）を種類別に一覧化します。獲得契機・自然回復ペナルティなどの仕組みは [突然変異（解析）](Analysis-Mutation) を参照してください。",
      "",
      "| 分類 | 内容 | 数 |",
      "| --- | --- | --- |",
      ...MUT.map((e) => {
        const n = (readBody(e.file).match(/^\| *[A-Z_0-9]+\//gm) || []).length;
        return `| [${e.ja}](${e.file}) | ${e.desc} | ${n} |`;
      }),
      "",
    ].join("\n") + guideFooter("`src/mutation/mutation-flag-types.h`");
  return [{ file: "Mutations.md", content: index }, ...pages];
}

// ---- クエスト / Quests: parsed from lib/edit/quests/*.txt (old Q: format). Definition line
// Q:<id>:Q:type:num_mon:cur_num:max_num:level:r_idx:fa_id:dungeon:[flags] (per
// src/floor/fixed-map-generator.cpp). Monster/dungeon/artifact names cross-referenced. ----
function buildQuests() {
  const DUN_BY_ID = new Map(D.Dungeon.map((d) => [d.id, d]));
  const KIND = {
    1: "特定ユニーク撃破",
    2: "ランダム選出ユニーク撃破",
    3: "アーティファクト発見",
    4: "脱出",
    5: "規定数撃破",
    6: "全滅",
    7: "ランダムクエスト",
    8: "塔",
  };
  const FLAG_DEFS = [
    [0x01, "SILENT", "完了メッセージを抑止"],
    [0x02, "PRESET", "ダンジョン外（街の固定マップ）で発生"],
    [0x04, "ONCE", "フロアを出た時点で完了"],
    [0x08, "TOWER", "塔形式で進行"],
  ];
  // Enumerate quest files from the include list, then collect every Q: line across them.
  // NOTE: quests were migrated .txt -> per-quest .jsonc on branch feature/quest-jsonc;
  // once QuestDefinitionList.txt is gone this legacy .txt reader can't run. Skip quest
  // pages gracefully in that case (generate-wiki is write-only, so already-generated
  // Quest*.md stay put) until this parser is ported to the JSONC schema.
  let listSrc;
  try {
    listSrc = readSource("lib/edit/QuestDefinitionList.txt");
  } catch {
    console.warn("buildQuests: lib/edit/QuestDefinitionList.txt not found (quests migrated to JSONC?); skipping quest pages");
    return [];
  }
  const rels = [...listSrc.matchAll(/^%:(quests\/\S+\.txt)$/gm)].map((m) => `lib/edit/${m[1]}`);
  const jaName = new Map();
  const enName = new Map();
  const defs = new Map();
  const fileSrc = new Map(); // quest id -> its quest file source (for detail pages)
  const questArtifacts = new Map(); // quest id -> [候補アーティファクトID]（Q:id:R: 行）
  for (const rel of rels) {
    let src;
    try {
      src = readSource(rel);
    } catch {
      continue;
    }
    for (const m of src.matchAll(/^Q:(\d+):N:(.+)$/gm)) jaName.set(Number(m[1]), m[2].trim());
    for (const m of src.matchAll(/^Q:\$(\d+):N:(.+)$/gm)) enName.set(Number(m[1]), m[2].trim());
    for (const m of src.matchAll(/^Q:(\d+):Q:(.+)$/gm)) {
      const f = m[2].split(":").map((x) => Number(x));
      const id = Number(m[1]);
      defs.set(id, {
        type: f[0], num_mon: f[1], max_num: f[3], level: f[4],
        r_idx: f[5], fa_id: f[6], dungeon: f[7], flags: f[8] || 0,
      });
      fileSrc.set(id, src);
    }
    for (const m of src.matchAll(/^Q:(\d+):R:(.+)$/gm)) {
      questArtifacts.set(Number(m[1]), m[2].split(":").map((x) => Number(x)).filter((n) => n > 0));
    }
  }
  const ids = [...defs.keys()].sort((a, b) => a - b);
  const goal = (q) => {
    switch (q.type) {
      case 1: case 2: {
        const m = MON_BY_ID.get(q.r_idx);
        const nm = m ? monLink(m) : `#${q.r_idx}`;
        return q.max_num > 1 ? `${nm} ×${q.max_num}` : nm;
      }
      case 3: {
        const a = ART_BY_ID.get(q.fa_id);
        return a?.name ? `★[${esc(a.name.ja)} / ${esc(a.name.en)}](${artTarget(a)})` : "候補アーティファクトから1つを発見（個別ページに一覧）";
      }
      case 4: return "フロアから脱出";
      case 5: return `モンスターを ${q.max_num} 体撃破`;
      case 6: return "エリア内の全モンスターを撃破";
      case 7: return "選出されたユニーク1体を撃破";
      case 8: return "全エリアの全モンスターを撃破";
      default: return "-";
    }
  };
  const flagText = (fl) => FLAG_DEFS.filter(([b]) => fl & b).map(([, n]) => n).join(" / ") || "-";
  const dunText = (id) => {
    const d = DUN_BY_ID.get(id);
    return id === 0 ? "—（街固定マップ）" : d ? `${esc(d.name && d.name.ja)}` : `#${id}`;
  };

  // --- 受注箇所（町・建物）・受注順（チェーン）・報酬: 通常荒野（$WILDERNESS NORMAL）の町マップから抽出 ---
  // 各町には受注できる建物（BUILDING_x、末尾=クエストID）が1か所以上あり、それぞれ「達成(status3)で次を
  // 提示」する独立した連鎖を持つ。受託するとクエスト入口(QUEST_ENTER)が出現。報酬は達成ブロックの
  // FLOORタイル（object=ベースアイテムID / artifact=固定アーティファクトID）から取得（コメントは古い場合あり）。
  const BI_BY_ID = new Map(D.Baseitem.map((b) => [b.id, b]));
  const cleanName = (s) => esc(String(s || "").replace(/[&~]/g, "").replace(/\s+/g, " ").trim());
  // 職業名 英→日（`$CLASS` トークンは class-info.cpp の英語名と一致）
  const CLASS_JA = new Map();
  {
    const cs = readSource("src/player-info/class-info.cpp");
    const at = cs.indexOf("class_info =");
    const end = cs.indexOf("player_titles =");
    for (const m of cs.slice(at, end > at ? end : undefined).matchAll(/\{\s*\{\s*"([^"]+)",\s*"([^"]+)"\s*\}/g)) CLASS_JA.set(m[2], m[1]);
  }
  const TOWNS = [
    { file: "lib/edit/towns/01_Outpost_Full.txt", ja: "辺境の町（アウトポスト）" },
    { file: "lib/edit/towns/02_Telmora.txt", ja: "テルモラ" },
    { file: "lib/edit/towns/03_Morivant.txt", ja: "モリバント" },
    { file: "lib/edit/towns/04_Angwil.txt", ja: "アングウィル" },
    { file: "lib/edit/towns/05_Zul.txt", ja: "ズル" },
  ];
  const RE_GIVER = /:(BUILDING_\d+):\d+:\d+:\d+:\d+:\d+:[A-Z_]+:(\d+)\s*$/;
  const RE_QG = /\[EQU \$QUEST(\d+) 3\]/;
  const questTown = new Map();
  const prereq = new Map();
  const townGivers = new Map(); // town ja -> Map(bType -> Set(qid))
  const reward = new Map(); // qid -> { def:{obj,art}|null, variants:[{classes|realm, obj, art}] }
  for (const t of TOWNS) {
    let src;
    try {
      src = readSource(t.file);
    } catch {
      continue;
    }
    const givers = new Map();
    let guard = "";
    for (const line of src.split(/\r?\n/)) {
      if (line.startsWith("?:")) { guard = line; continue; }
      const gm = line.match(RE_GIVER);
      if (gm) {
        const bType = gm[1], off = Number(gm[2]);
        if (defs.has(off) && defs.get(off).type !== 7) {
          if (!givers.has(bType)) givers.set(bType, new Set());
          givers.get(bType).add(off);
          const pm = guard.match(RE_QG);
          if (pm && Number(pm[1]) !== off && !prereq.has(off)) prereq.set(off, Number(pm[1]));
        }
      }
      // 報酬タイル: 地形はFLOORとは限らない（ズルはGRASSに置く）。任意の地形フィーチャの
      // object/artifact フィールドを見る。BUILDING/QUEST_ENTER は当該フィールドが0なので除外される。
      if (/^F:.:[A-Z_0-9]+:/.test(line)) {
        const pm = guard.match(RE_QG);
        if (pm) {
          const qid = Number(pm[1]);
          const p = line.split(":");
          const obj = Number(p[5] || 0), art = Number(p[7] || 0);
          if (obj > 0 || art > 0) {
            if (!reward.has(qid)) reward.set(qid, { def: null, variants: [] });
            const rec = reward.get(qid);
            const cm = guard.match(/\[EQU \$CLASS ([^\]]+)\]/);
            const rlm = guard.match(/\[EQU \$REALM1? ([^\]]+)\]/);
            if (cm) rec.variants.push({ classes: cm[1].trim().split(/\s+/), realm: rlm ? rlm[1].trim().split(/\s+/) : null, obj, art });
            else if (rlm) rec.variants.push({ classes: null, realm: rlm[1].trim().split(/\s+/), obj, art });
            else if (!rec.def) rec.def = { obj, art };
          }
        }
      }
    }
    townGivers.set(t.ja, givers);
    for (const set of givers.values()) for (const q of set) if (!questTown.has(q)) questTown.set(q, t.ja);
  }
  // 報酬アイテム名（obj=ベースアイテム / art=固定アーティファクト）
  const rewardItem = (r) => {
    if (!r) return "—";
    if (r.art > 0) {
      const a = ART_BY_ID.get(r.art);
      return a?.name ? `★[${cleanName(a.name.ja)}${a.name.en ? " / " + cleanName(a.name.en) : ""}](${artTarget(a)})` : `★#${r.art}`;
    }
    if (r.obj > 0) {
      const b = BI_BY_ID.get(r.obj);
      if (!b) return `#${r.obj}`;
      const n = baseitemInGameName(b);
      return `${esc(n.ja)}${n.en ? " / " + esc(n.en) : ""}`;
    }
    return "—";
  };
  // 一覧表のセル: 既定報酬＋職業別の件数（全列挙は個別ページ）
  const rewardText = (qid) => {
    const rec = reward.get(qid);
    if (!rec) return "—";
    let s = rewardItem(rec.def);
    if (rec.variants.length) s += `${s === "—" ? "" : "／"}職業別 ${rec.variants.length}種（下記・個別ページに全列挙）`;
    return s;
  };
  // 個別ページ用: 全職業・全報酬を列挙するブロック（省略しない）
  const rewardEnum = (qid) => {
    const rec = reward.get(qid);
    if (!rec) return "";
    if (!rec.variants.length) {
      return "## 報酬 / Reward\n\n達成後、依頼建物の前に出現する。\n\n- " + rewardItem(rec.def) + "\n\n";
    }
    const rows = rec.variants.map((v) => [
      (v.classes ? v.classes.map((c) => esc(CLASS_JA.get(c) || c)).join("・") : "全職業") +
        (v.realm ? `（領域: ${v.realm.map((r) => esc(r)).join("・")}）` : ""),
      rewardItem(v),
    ]);
    rows.push(["上記以外の職業（既定）", rewardItem(rec.def)]);
    return "## 報酬 / Reward\n\n達成後、依頼建物の前に出現する。**職業により異なるため全職業分を列挙**（`$CLASS` 条件つき報酬タイル由来）。\n\n" +
      mdTable(["対象職業", "報酬"], rows) + "\n\n";
  };
  // 候補アーティファクト（Q:id:R: 行）。宝物庫(FIND_ARTIFACT)は対象、他は報酬候補。
  const artifactCandidates = (id) => {
    const arts = questArtifacts.get(id);
    if (!arts || !arts.length) return "";
    const isFind = defs.get(id).type === 3;
    const rows = arts.map((aid) => {
      const a = ART_BY_ID.get(aid);
      return [`\`${aid}\``, a?.name ? `★[${cleanName(a.name.ja)} / ${cleanName(a.name.en)}](${artTarget(a)})` : `#${aid}`];
    });
    const title = isFind ? "対象アーティファクト候補 / Target artifact candidates" : "報酬アーティファクト候補 / Reward artifact candidates";
    const note = isFind
      ? `このクエストは下記 **${arts.length} 種** のうち、まだ生成されていない1つがランダムに対象アーティファクトとして選ばれる（`+"`parse_qtw_QR`、`src/floor/fixed-map-generator.cpp`"+`）。すべて生成済みの場合は「全滅」クエストに変化する。`
      : `達成時、下記 **${arts.length} 種** のうちまだ生成されていない1つがランダムに報酬アーティファクトとなる。`;
    return `## ${title}\n\n${note}\n\n` + mdTable(["ID", "アーティファクト"], rows) + "\n\n";
  };
  // チェーン順（前提が先に来るよう並べる。同順位はID昇順）
  const chainOrder = (list) => {
    const remaining = new Set(list);
    const placed = [];
    while (remaining.size) {
      let cand = [...remaining].filter((id) => { const p = prereq.get(id); return p == null || !remaining.has(p); });
      if (!cand.length) cand = [...remaining];
      cand.sort((a, b) => a - b);
      placed.push(cand[0]);
      remaining.delete(cand[0]);
    }
    return placed;
  };

  const fixed = ids.filter((id) => defs.get(id).type !== 7);
  const questSlug = (id) => `Quest-${id}-${slugify(enName.get(id) || String(id))}`;
  const questCell = (id) => `[${esc(jaName.get(id) || String(id))}](${questSlug(id)})<br>${esc(enName.get(id) || "")}`;
  const townRow = (id) => {
    const q = defs.get(id);
    const p = prereq.get(id);
    const preTxt = p != null ? `${p}: ${esc(jaName.get(p) || "")}` : "—（最初）";
    return [
      String(id),
      questCell(id),
      esc(KIND[q.type] || q.type),
      String(q.level),
      goal(q),
      preTxt,
      rewardText(id),
    ];
  };
  const townHeaders = ["No", "クエスト / Quest", "種別", "対象Lv", "目標", "前提", "報酬"];

  // 町に属さない固定クエスト: ダンジョン守護者（オベロン/サーペント）と、塔の上層（TOWERフラグ）を分離
  const orphan = fixed.filter((id) => !questTown.has(id)).sort((a, b) => a - b);
  const guardians = orphan.filter((id) => !(defs.get(id).flags & 0x08));
  const towerFloors = orphan.filter((id) => defs.get(id).flags & 0x08);

  const randomIds = ids.filter((id) => defs.get(id).type === 7);
  const randomLevels = randomIds.map((id) => defs.get(id).level).sort((a, b) => a - b);

  const kindRows = Object.entries(KIND).map(([v, ja]) => [`\`${v}\``, esc(ja)]);
  const flagRows = FLAG_DEFS.map(([b, n, d]) => [`\`0x${b.toString(16).padStart(2, "0")}\``, `\`${n}\``, esc(d)]);

  const CIRC = ["①", "②", "③", "④", "⑤", "⑥"];
  let townSections = "";
  for (const t of TOWNS) {
    const givers = townGivers.get(t.ja);
    if (!givers || !givers.size) continue;
    const bEntries = [...givers.entries()]
      .map(([bType, set]) => ({ bType, quests: chainOrder([...set]) }))
      .sort((a, b) => a.quests[0] - b.quests[0]);
    const total = bEntries.reduce((s, e) => s + e.quests.length, 0);
    townSections += `### ${esc(t.ja)}（${total}件${bEntries.length > 1 ? ` / 受注箇所 ${bEntries.length} か所` : ""}）\n\n`;
    if (bEntries.length > 1) {
      townSections += `この町には独立した受注建物が **${bEntries.length} か所** あり、それぞれ別のクエスト連鎖を持つ（建物ごとに前のクエスト達成で次を提示）。\n\n`;
    }
    bEntries.forEach((e, i) => {
      if (bEntries.length > 1) townSections += `#### 受注箇所${CIRC[i]}（依頼建物 \`${e.bType}\`・${e.quests.length}件）\n\n`;
      townSections += mdTable(townHeaders, e.quests.map(townRow)) + "\n\n";
    });
  }

  // ---- 各固定クエストの個別ページ: 達成条件・報酬・地形・出現モンスター・メッセージ ----
  const TERRAIN_JA = new Map(D.Terrain.map((f) => [f.tag || f.key, f.name && f.name.ja]));
  // Default map symbols shared by all quests (QuestPreferences.txt).
  const prefSym = new Map();
  try {
    for (const line of readSource("lib/edit/QuestPreferences.txt").split(/\r?\n/)) {
      const m = line.match(/^F:(.):([A-Z_0-9]+)(?::(.*))?$/);
      if (m) prefSym.set(m[1], { feature: m[2], rest: (m[3] || "").split(":") });
    }
  } catch { /* optional */ }
  const monFromField = (f) => (f && f !== "0" && !f.startsWith("*") ? Number(f.replace(/[^0-9]/g, "")) : null);
  const cellGlyph = (ch, symbols, prefSym) => {
    const info = symbols.get(ch) || prefSym.get(ch);
    const monField = info && (info.monster != null ? info.monster : (info.rest && info.rest[1]));
    const mid = monField != null ? monFromField(monField) : null;
    if (mid != null) {
      const m = MON_BY_ID.get(mid);
      if (m && m.symbol) return { character: m.symbol.character, color: m.symbol.color || "White" };
    }
    if (info && info.feature) {
      const t = TERR_BY_KEY.get(info.feature);
      if (t && t.symbol) return { character: t.symbol.character, color: t.symbol.color || "White" };
    }
    return { character: ch === " " ? " " : ch, color: "White" };
  };
  const glyphText = (s) => s ? `${esc((s.character || " ") === " " ? "␣" : s.character)}（${esc(s.color || "White")}）` : "";
  const questMapSvg = (mapRows, symbols, prefSym) => {
    const cellW = 12, cellH = 16, fontSize = 14;
    const cols = Math.max(0, ...mapRows.map((row) => row.length));
    const width = cols * cellW, height = mapRows.length * cellH;
    let body = `<rect width="${width}" height="${height}" fill="#000000"/>`;
    for (let r = 0; r < mapRows.length; r++) {
      const row = mapRows[r];
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        if (ch === " ") continue;
        const g = cellGlyph(ch, symbols, prefSym);
        if (!g.character || g.character === " ") continue;
        const hex = LIT_GLYPH[g.color] || COLOR_HEX[g.color] || "#FFFFFF";
        body += `<text x="${c * cellW + cellW / 2}" y="${r * cellH + Math.round(cellH * 0.75)}" font-family="Consolas,'DejaVu Sans Mono',Menlo,monospace" font-size="${fontSize}" fill="${hex}" text-anchor="middle">${xmlText(g.character)}</text>`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>\n`;
  };
  // 塔クエスト（type 8=TOWER）は複数フロアが連続する1つの塔。ID昇順で 1F/2F/3F… と扱い、
  // 各フロアのページに全フロアのマップを横並びで表示する。
  const towerIds = fixed.filter((x) => defs.get(x).type === 8).sort((a, b) => a - b);
  const towerLabel = new Map(towerIds.map((tid, i) => [tid, `${i + 1}F`]));
  // クエストファイルからモンスター配置を集計: key(monster identity) -> {mid, mon, label, count}
  const floorMonsters = (src) => {
    const monByChar = new Map();
    const rows = [];
    for (const line of (src || "").split(/\r?\n/)) {
      const fm = line.match(/^F:(.):[A-Z_0-9]+(?::(.*))?$/);
      if (fm) { monByChar.set(fm[1], ((fm[2] || "").split(":"))[1] || "0"); continue; }
      if (line.startsWith("D:")) rows.push(line.slice(2));
    }
    const mapText = rows.join("\n");
    const out = new Map();
    for (const [ch, field] of monByChar) {
      const mid = monFromField(field);
      const isRand = field.startsWith("*");
      if (mid == null && !isRand) continue;
      const count = mapText.split("").filter((c) => c === ch).length;
      if (!count) continue;
      const key = mid != null ? `m${mid}` : `r${field}`;
      const mon = mid != null ? MON_BY_ID.get(mid) : null;
      const label = isRand ? `ランダムモンスター（\`${field}\`）` : (mon ? monLink(mon) : `#${mid}`) + (/^c/.test(field) ? "（増殖）" : "");
      const rec = out.get(key) || { mid: mid || 0, mon, label, count: 0 };
      rec.count += count;
      out.set(key, rec);
    }
    return out;
  };
  const detailPages = [];
  for (const id of fixed) {
    const src = fileSrc.get(id);
    if (!src) continue;
    const q = defs.get(id);
    // messages by state
    const msg = { request: [], reward: [], failed: [] };
    let g = null;
    const symbols = new Map(); // char -> {feature, monster, object, artifact}
    const mapRows = [];
    for (const line of src.split(/\r?\n/)) {
      if (line.startsWith("?:")) {
        g = /\[LEQ \$QUEST\d+ 2\]/.test(line) ? "request"
          : /\[EQU \$QUEST\d+ 3\]/.test(line) ? "reward"
          : /\[EQU \$QUEST\d+ 5\]/.test(line) ? "failed" : null;
        continue;
      }
      const tm = line.match(/^Q:\d+:T:(.*)$/); // ja text (no $)
      if (tm && g) { msg[g].push(tm[1]); continue; }
      const fm = line.match(/^F:(.):([A-Z_0-9]+)(?::(.*))?$/);
      if (fm) {
        const p = (fm[3] || "").split(":");
        symbols.set(fm[1], { feature: fm[2], monster: p[1] || "0", object: p[2] || "0", artifact: p[4] || "0" });
        continue;
      }
      if (line.startsWith("D:")) mapRows.push(line.slice(2));
    }
    const mapText = mapRows.join("\n");
    // monsters present: symbol -> monster, counted from map
    const monRows = [];
    for (const [ch, info] of symbols) {
      const mid = monFromField(info.monster);
      const isRand = info.monster.startsWith("*");
      if (mid == null && !isRand) continue;
      const count = mapText.split("").filter((c) => c === ch).length;
      if (!count) continue;
      const mon = mid != null ? MON_BY_ID.get(mid) : null;
      const label = isRand ? `ランダムモンスター（\`${info.monster}\`）`
        : (mon ? monLink(mon) : `#${mid}`) + (/^c/.test(info.monster) ? "（増殖）" : "");
      monRows.push({ ch, label, count, sort: mid || 0, mon });
    }
    monRows.sort((a, b) => b.count - a.count || a.sort - b.sort);
    // terrain legend: non-monster symbols used in the map
    const usedChars = new Set(mapText.split("").filter((c) => c !== "\n"));
    const terrRows = [];
    for (const ch of usedChars) {
      if (symbols.has(ch) && monFromField(symbols.get(ch).monster) != null) continue; // monster symbol
      const info = symbols.get(ch) || prefSym.get(ch);
      let feat = info && info.feature;
      if (!feat) continue;
      const ja = TERRAIN_JA.get(feat) || feat;
      const extra = symbols.get(ch);
      let note = "";
      if (extra && extra.artifact !== "0" && !extra.artifact.startsWith("*")) {
        const a = ART_BY_ID.get(Number(extra.artifact));
        note = a?.name ? ` ＋ ★[${cleanName(a.name.ja)}](${artTarget(a)})` : "";
      } else if (extra && extra.object && extra.object !== "0") {
        note = extra.object.startsWith("*") ? "（ランダムアイテム）" : (() => { const b = BI_BY_ID.get(Number(extra.object)); return b ? ` ＋ ${cleanName(b.name && b.name.ja)}` : ""; })();
      } else if (info && info.rest && info.rest[1] && info.rest[1].startsWith("*")) {
        note = "（ランダムアイテム）";
      }
      const t = TERR_BY_KEY.get(feat);
      terrRows.push([`\`${ch === " " ? "␣" : ch}\``, glyphText(t && t.symbol), esc(ja) + note]);
    }
    const mapImage = mapRows.length
      ? (() => {
        const filename = `quest-map-${id}.svg`;
        SYM_ASSETS.set(filename, questMapSvg(mapRows, symbols, prefSym));
        return `<img src="${RAW_WIKI}images/${filename}" alt="quest map">`;
      })()
      : "";
    const bldg = questTown.has(id)
      ? (() => { const gs = townGivers.get(questTown.get(id)); for (const [bt, s] of gs) if (s.has(id)) return `${questTown.get(id)}（\`${bt}\`）`; return questTown.get(id); })()
      : "鉄獄（自動受託）";
    const pre = prereq.get(id);
    const overview = mdTable(["項目", "内容"], [
      ["受注箇所", esc(bldg)],
      ["種別", esc(KIND[q.type] || String(q.type))],
      ["対象Lv（危険度）", String(q.level)],
      ["目標", goal(q)],
      ["前提クエスト", pre != null ? `${pre}: ${esc(jaName.get(pre) || "")}` : "—"],
      ["報酬", rewardText(id)],
      ["フラグ", flagText(q.flags)],
    ]);
    const cond =
      q.type === 6 ? "クエストフロアに出現する **全モンスターを撃破** すると達成。"
      : q.type === 8 ? "**塔の全フロアの全モンスターを撃破** すると達成。"
      : q.type === 4 ? "クエストフロアから **脱出（下り階段に到達）** すると達成。"
      : q.type === 3 ? "指定の **アーティファクトを発見** すると達成。"
      : q.type === 5 ? `指定モンスターを **${q.max_num} 体撃破** すると達成。`
      : (q.type === 1 || q.type === 2) ? `目標モンスターを **${q.max_num > 1 ? q.max_num + " 体" : "1 体"}撃破** すると達成。`
      : "";
    const msgBlock = (title, lines) => lines.length ? `**${title}**\n\n> ${lines.map(esc).join("<br>")}\n\n` : "";
    // 塔クエストは 1F〜最上階のモンスターを合算して表示（フロア別内訳＋合計）
    const isTower = q.type === 8 && towerIds.length > 1;
    let towerMon = null;
    if (isTower) {
      const perFloor = towerIds.map((tid) => floorMonsters(fileSrc.get(tid)));
      const keys = new Set();
      perFloor.forEach((m) => m.forEach((_, k) => keys.add(k)));
      towerMon = [...keys].map((k) => {
        const rec = perFloor.map((m) => m.get(k)).find(Boolean);
        const counts = perFloor.map((m) => (m.get(k) ? m.get(k).count : 0));
        return { label: rec.label, mon: rec.mon, mid: rec.mid, counts, total: counts.reduce((a, b) => a + b, 0) };
      }).sort((a, b) => b.total - a.total || a.mid - b.mid);
    }
    const lg = { ja: jaName.get(id) || String(id), en: enName.get(id) || "" };
    const content =
      pageHead(lg.ja, lg.en, `固定クエスト「${lg.ja}」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。`, `Fixed quest "${lg.en}": objective, reward, terrain, monsters and messages.`) +
      `\n[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)\n\n` +
      "## 概要 / Overview\n\n" + overview + "\n\n" +
      (cond ? "## 達成条件 / Objective\n\n" + cond + "\n\n" : "") +
      artifactCandidates(id) +
      rewardEnum(id) +
      (msg.request.length || msg.reward.length || msg.failed.length
        ? "## クエストメッセージ / Messages\n\n" + msgBlock("依頼時", msg.request) + msgBlock("達成（報酬）時", msg.reward) + msgBlock("失敗時", msg.failed)
        : "") +
      (isTower
        ? (towerMon.length
            ? "## 出現モンスター（塔 全" + towerIds.length + "フロア合算） / Monsters\n\n各フロアの内訳と合計。\n\n" +
              mdTable(["表示", "モンスター", ...towerIds.map((tid) => `塔${towerLabel.get(tid)}`), "合計"],
                towerMon.map((r) => [glyphText(r.mon && r.mon.symbol), r.label, ...r.counts.map(String), String(r.total)])) + "\n\n"
            : "")
        : (monRows.length
            ? "## 出現モンスター / Monsters\n\n" + mdTable(["記号", "表示", "モンスター", "体数"], monRows.map((r) => [`\`${r.ch === " " ? "␣" : r.ch}\``, glyphText(r.mon && r.mon.symbol), r.label, String(r.count)])) + "\n\n"
            : "")) +
      (mapRows.length
        ? (q.type === 8 && towerIds.length > 1
            ? "## 地形・マップ（塔 全" + towerIds.length + "フロア） / Map\n\n塔は複数フロアが連続する。下は全フロアのマップを下層→上層の順に横並びで表示（このページは **塔 " + towerLabel.get(id) + "**）。各フロアの全モンスターを撃破すると次フロアへ進む。\n\n" +
              mdTable(towerIds.map((tid) => `塔 ${towerLabel.get(tid)}${tid === id ? "（現在）" : ""}`),
                [towerIds.map((tid) => `<img src="${RAW_WIKI}images/quest-map-${tid}.svg" alt="tower ${towerLabel.get(tid)}">`)]) + "\n\n"
            : "## 地形・マップ / Map\n\n初期位置と固定配置。記号の意味は下の凡例を参照。\n\n" + mapImage + "\n\n") +
          "<details><summary>ASCIIマップ" + (q.type === 8 ? `（塔 ${towerLabel.get(id)}）` : "") + "</summary>\n\n```\n" + mapText + "\n```\n\n</details>\n\n" +
          (terrRows.length ? "**地形の凡例" + (q.type === 8 ? `（塔 ${towerLabel.get(id)}）` : "") + "**\n\n" + mdTable(["記号", "表示", "地形 / 内容"], terrRows) + "\n\n" : "")
        : "") +
      guideFooter("`lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`");
    detailPages.push({ file: `${questSlug(id)}.md`, content });
  }

  const body =
    pageHead(
      "クエスト", "Quests",
      "変愚蛮怒のクエスト（`lib/edit/quests/*.txt` の定義）を、**受注箇所（町）・受注順・発生条件** が分かる形で整理します。最終目標は **混沌のサーペント（100階）** の討伐で、その手前で **オベロン（99階）** を倒す必要があります。",
      "All quests defined in `lib/edit/quests/*.txt`, organised by where/when they are offered; cross-referenced to monster / dungeon / artifact data."
    ) +
    "\n[🏠 ホーム / Home](Home)\n\n" +
    "## 受注の仕組み / How quests are taken\n\n" +
    "- **受注箇所**: 街の依頼建物に入ると、その建物が担当する未受注クエストを1件だけ提示する（`castle_quest`、`src/market/building-quest.cpp`）。受けると状態が受託（TAKEN）になる。**辺境の町・モリバント・ズルには受注建物が複数あり、建物ごとに別々のクエスト連鎖を持つ**（下表では受注箇所①②…に分けて表示）。\n" +
    "- **受注順**: 各受注建物は **前のクエストを達成（報酬受取）すると次のクエストを提示** する連鎖形式。下表の「前提」がその直前のクエスト。深い町は荒野を旅して到達する必要がある。\n" +
    "- **報酬**: クエスト達成後、依頼建物の前に報酬アイテムが出現する。下表の「報酬」は達成時ブロックの床タイル（`object`＝ベースアイテム / `artifact`＝固定アーティファクト、★印）から取得。**職業により異なる場合は各クエストの個別ページで全職業分を列挙**（例: 古い城は17通り）。\n" +
    "- **クエスト入口**: 受託すると、その町にクエスト入口（`QUEST_ENTER`）が出現し、そこから専用フロアへ入る。ワーグ（No.14）だけは入口が **イークの洞穴** にある。\n" +
    "- **ダンジョンの守護者**: オベロン（99階）とサーペント（100階）はゲーム開始時に自動受託され、鉄獄の固定階で戦う（`init_dungeon_quests`、`src/birth/game-play-initializer.cpp`）。\n" +
    "- **町構成**: 以下は通常荒野（`$WILDERNESS NORMAL`）の配置。荒野なし（lite）では全クエストが辺境の町に集約され、鉄獄のみ（vanilla）ではクエストが発生しない。\n\n" +
    "## クエストの種別 / Quest kinds\n\n" +
    "`QuestKindType`（`src/system/dungeon/quest-definition.h`）による目的の分類。\n\n" +
    mdTable(["種別ID", "内容"], kindRows) + "\n\n" +
    "## クエストのフラグ / Quest flags\n\n" +
    mdTable(["ビット", "フラグ", "意味"], flagRows) + "\n\n" +
    "## 町ごとの固定クエスト / Town quests\n\n" +
    "「対象Lv」はクエストフロアの危険度（相当階）。「目標」の ×N は必要撃破数。表の並びが受注順。すべて `PRESET`（街の固定マップ）／`ONCE`（一度きり）。受注建物が複数ある町は受注箇所①②…で分割。\n\n" +
    townSections +
    "## ダンジョンの守護者 / Dungeon guardians\n\n" +
    "ゲーム開始時に自動受託され、鉄獄（Angband）の固定階で戦う。撃破が最終目標への必須条件。\n\n" +
    mdTable(["No", "クエスト / Quest", "種別", "対象階", "目標", "フラグ"],
      guardians.map((id) => {
        const q = defs.get(id);
        return [String(id), questCell(id), esc(KIND[q.type] || q.type), `鉄獄 ${q.level}階`, goal(q), flagText(q.flags)];
      })) + "\n\n" +
    (towerFloors.length
      ? `テルモラの [No.5「塔」](${questSlug(5)}) は多層構造で、上層 ${towerFloors.map((id) => `[塔${towerLabel.get(id) || "No." + id}](${questSlug(id)})`).join("・")}（TOWERフラグ）が続けて出現する。各層はエリア内の全モンスター撃破が目標。3フロアのマップは各塔ページに横並びで表示。\n\n`
      : "") +
    "> 補足（発生条件の分岐）: テルモラの No.16「モンサルヴァト城への侵攻」は **パラディン＋暗黒領域** の場合に No.5 の次へ挿入される特殊クエスト。No.14「ワーグを殱滅せよ」は辺境の町の No.1「盗賊の隠れ家」達成後に提示され、入口はイークの洞穴にある。\n\n" +
    "## ランダムクエスト / Random quests\n\n" +
    `固定で **${randomIds.length} 個**。鉄獄（Angband）の **${randomLevels.join("・")} 階** で発生し、各階に到達すると1体のユニークモンスターが割り当てられる。\n\n` +
    "- 対象は `determine_random_questor()`（`src/dungeon/quest.cpp`）が選ぶ。実効レベル `対象階 + 5 + 1d(対象階/10)` で抽選し、そのモンスターのレベルが `対象階 + 対象階/20` を超えるユニークが選ばれるまで繰り返す（合体分離モンスターは除外）。\n" +
    "- 必要撃破数は1体（`max_num = 1`）。撃破するとそのフロアで報酬（高級な床落ちアイテム）を得られる。\n" +
    "- ゲーム開始時に `init_dungeon_quests()` で全ランダムクエストとオベロン・サーペントが受託状態になる。\n" +
    guideFooter("`lib/edit/quests/*.txt`, `lib/edit/towns/*.txt`, `src/market/building-quest.cpp`, `src/system/dungeon/quest-definition.h`, `src/floor/fixed-map-generator.cpp`, `src/dungeon/quest.cpp`, `src/birth/game-play-initializer.cpp`");
  return [{ file: "Quests.md", content: body }, ...detailPages];
}

function buildHome() {
  const n = (cat, f = (e) => e.id !== 0) => D[cat].filter(f).length;
  const content =
    `# 変愚蛮怒 データ仕様 Wiki / Hengband Data Reference\n\n` +
    `変愚蛮怒 (Hengband) のゲームデータ (\`lib/edit/*.jsonc\`) から自動生成した、日英併記のリファレンスです。\n\n` +
    `Bilingual (Japanese / English) reference tables auto-generated from Hengband's game data (\`lib/edit/*.jsonc\`).\n\n` +
    // Section order, grouping, labels and hierarchy mirror the sidebar (buildSidebar)
    // so Home, the sidebar, and the top nav present the same information architecture.
    `## データ仕様 / Data Reference\n\n` +
    `- 🧬 **[種族 / Races](Races)** — ${loadPlayerRaces().length} 種族 / races\n` +
    `- 🧑‍🚀 **[職業 / Classes](Classes)** — 能力値・技能・魔法適性の職業補正\n` +
    `  - 🎓 **[クラス別魔法 / Class Magic](Class-Magic)** — ${D.ClassMagic.length} 職業 / classes\n` +
    `- 🙂 **[性格 / Personalities](Personalities)** — 能力値・技能・内部フラグの性格補正\n` +
    `- 👹 **[モンスター / Monsters](Monsters)** — ${n("Monster")} 種 / entries\n` +
    `  - 🔤 [記号から / By symbol](Monsters-by-Symbol) ・ 🔎 [名前で検索 / By name](Monsters-by-Name) ・ 🛡️ [耐性表 / Resistance table](Monster-Resistance)\n` +
    `- 🗡️ **[アイテム / Items](Items)** — ${n("Baseitem")}\n` +
    `- 💎 **[アーティファクト / Artifacts](Artifacts)** — ${n("Artifact")}\n` +
    `- 🏰 **[ダンジョン / Dungeons](Dungeons)** — ${D.Dungeon.length}\n` +
    `- 📜 **[クエスト / Quests](Quests)** — 固定＋ランダム\n` +
    `- 🌲 **[地形 / Terrain](Terrain)** — ${D.Terrain.length}\n` +
    `- ✨ **[呪文 / Spells](Spells)** — ${D.Spell.length} 領域 / realms\n` +
    `- 🏟️ **[アリーナ（テルモラ闘技場） / Telmora Arena](Arena)** — 対戦相手と報酬の一覧\n` +
    `- 🎮 **[ゲームモード / Game Modes](GameModes)** — 出生オプションと高難度モード\n` +
    `- ⚙️ **[ゲームオプション / Game Options](GameOptions)** — 入力・表示・ゲーム進行・記録設定\n` +
    `- 🛡️ **[鉄人オプション / Ironman Options](Ironman)** — 高難度オプション各種\n` +
    `  - [店を使用しない](Ironman-Shops) ・ [最小フロア](Ironman-SmallestFloor) ・ [アリーナフロア強制](Ironman-ForceArenaFloor) ・ [常に特殊な部屋](Ironman-Rooms) ・ [悪夢モード](Nightmare) ・ [帰還・上り階段なし](Ironman-Downward)\n` +
    `\n## 解析 / Analysis\n\n` +
    `- 🔬 **[解析 / Analysis](Analysis)** — ソースコードから再導出したゲーム内部仕様の解説（戦闘・モンスター・キャラクター・システム）\n` +
    `\n## 開発 / Development\n\n` +
    // Development-Tests is a hand-maintained page published directly to gh-pages (not generated here).
    `- 🧪 **[テスト対象一覧 / Test targets](Development-Tests)** — 最新 \`develop\` の doctest 対象\n` +
    `- 🎓 **[職業魔法の得意さの段階（仮仕様）](Analysis-ClassMagicAptitude)** — ClassMagicDefinitions を「基準表＋得意さの段階」に変える仮仕様と職業別の差分\n` +
    `- 👻 **[憑依術師の移植案（仮仕様）](Analysis-SnatcherPort)** — XAngband の憑依術師を変愚蛮怒へ移植する設計案と試算
` +
    `- 💀 **[暗黒領域の調整案（仮仕様）](Analysis-DeathRealmRework)** — 暗黒領域を近接主体のキャラクターにも魅力のある領域にする調整の仮案\n` +
    `\n---\n\n` +
    `> 🤖 全ページ自動生成。手動編集しないでください（\`tools/generate-wiki.mjs\` で再生成）。\n` +
    `> All pages auto-generated — do not edit by hand (regenerate via \`tools/generate-wiki.mjs\`).\n` +
    `> 生成 / Generated: ${STAMP}${COMMIT ? ` · hengband \`${COMMIT}\`` : ""}\n`;
  return [{ file: "Home.md", content }];
}

// ---- 職業魔法の得意さの段階（仮仕様）の職業別差分ページ / per-class diff pages of the
// class-magic aptitude proposal. Bodies live in tools/analysis/class-magic-aptitude/<Slug>.md
// (generated offline from the proposal and the current definitions); they are not in ANALYSIS
// so the sidebar lists only the parent page, which links to each of them. ----
function buildClassMagicAptitudePages() {
  const dir = join(__dirname, "analysis", "class-magic-aptitude");
  if (!existsSync(dir)) return [];
  const nav = "[← 職業魔法の得意さの段階（仮仕様）](Analysis-ClassMagicAptitude)";
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((f) => {
      const slug = f.replace(/\.md$/, "").replace(/^\d+-/, "");
      const body = readFileSync(join(dir, f), "utf8").replace(/\r?\n/g, "\n").trim();
      const title = (body.match(/^# (.+)$/m) || [null, slug])[1];
      const rest = body.replace(/^# .+\n/, "").trim();
      return {
        file: `Analysis-ClassMagicAptitude-${slug}.md`,
        content: `# ${title}\n\n${nav}\n\n${rest}` + guideFooter("`lib/edit/ClassMagicDefinitions.jsonc` の現行値と仮仕様の導出値の比較（仮仕様の試案から生成）"),
      };
    });
}

function buildSidebar() {
  // Analysis category groups, generated from the shared ANALYSIS list so a new page
  // auto-appears here. Two groups keep special extras (own pages, not in ANALYSIS):
  // chara gets Resistances + Mutations; system gets Score on top and the AttributeType
  // catalog at the bottom — matching the on-page layout.
  const analysisGroups = ANALYSIS_SIDEBAR_CATS.map(([cat, label]) => {
    const lines = [`- ${label}`];
    if (cat === "system") lines.push(`  - [スコアの算出方法 / Scoring](Score)`);
    for (const e of ANALYSIS.filter((x) => x.cat === cat)) lines.push(`  - [${e.ja}](${e.file})`);
    if (cat === "chara") {
      lines.push(`  - 🛡️ [プレイヤー耐性一覧 / Resistances](Resistances)`);
      lines.push(`  - 🧬 [突然変異一覧 / Mutations](Mutations)`);
      lines.push(`    - [発動型](Mutations-Activatable) ・ [ランダム発動型](Mutations-Random) ・ [常時型](Mutations-Constant)`);
    }
    if (cat === "system") lines.push(`  - [AttributeType 一覧](Analysis-AttributeTypes)`);
    // Hand-maintained page published directly to gh-pages (not generated from the wiki).
    if (cat === "dev") lines.push(`  - [テスト対象一覧 / Test targets](Development-Tests)`);
    return lines.join("\n");
  }).join("\n");
  const content =
    `- [🏠 ホーム / Home](Home)\n\n` +
    `### 📖 データ仕様 / Data Reference\n\n` +
    `- [🧬 種族 / Races](Races)\n` +
    `- [🧑‍🚀 職業 / Classes](Classes)\n` +
    `  - [🎓 クラス別魔法 / Class Magic](Class-Magic)\n` +
    `- [🙂 性格 / Personalities](Personalities)\n` +
    `- [👹 モンスター / Monsters](Monsters)\n` +
    `  - [🔤 記号から / By symbol](Monsters-by-Symbol)\n` +
    `  - [🔎 名前で検索 / By name](Monsters-by-Name)\n` +
    `  - [🛡️ 耐性表 / Resistance table](Monster-Resistance)\n` +
    `- [🗡️ アイテム / Items](Items)\n` +
    `- [💎 アーティファクト / Artifacts](Artifacts)\n` +
    `- [🏰 ダンジョン / Dungeons](Dungeons)\n` +
    `- [📜 クエスト / Quests](Quests)\n` +
    `- [🌲 地形 / Terrain](Terrain)\n` +
    `- [✨ 呪文 / Spells](Spells)\n` +
    `- [🏟️ アリーナ（テルモラ闘技場） / Telmora Arena](Arena)\n` +
    `- [🎮 ゲームモード / Game Modes](GameModes)\n` +
    `- [⚙️ ゲームオプション / Game Options](GameOptions)\n` +
    `- [🛡️ 鉄人オプション / Ironman](Ironman)\n` +
    `  - [店を使用しない / Shops](Ironman-Shops)\n` +
    `  - [最小フロア / Smallest floor](Ironman-SmallestFloor)\n` +
    `  - [アリーナフロア強制 / Arena floor](Ironman-ForceArenaFloor)\n` +
    `  - [常に特殊な部屋 / Unusual rooms](Ironman-Rooms)\n` +
    `  - [悪夢モード / Nightmare](Nightmare)\n` +
    `  - [帰還・上り階段なし / Downward](Ironman-Downward)\n` +
    `\n### [🔬 解析 / Analysis](Analysis)\n\n` +
    analysisGroups + `\n`;
  return [{ file: "_Sidebar.md", content }];
}

// ---------- run ----------

const outputs = [
  ...buildMonster(),
  ...buildMonsterDetails(),
  ...buildMonsterBySymbol(),
  ...buildMonsterByName(),
  ...buildRace(),
  ...buildBaseitem(),
  ...buildArtifact(),
  ...buildArtifactDetails(),
  ...buildDungeon(),
  ...buildQuests(),
  ...buildFlatSingle("Terrain", "Terrain.md", "地形一覧", "Terrain List"),
  ...buildSpell(),
  ...buildClassMagic(),
  ...buildCharacterSetupPages(),
  ...buildClassPages(),
  ...buildGuides(),
  ...buildAnalysis(),
  ...buildClassMagicAptitudePages(),
  ...buildResistance(),
  ...buildMutations(),
  ...buildHome(),
  ...buildSidebar(),
];

mkdirSync(join(OUT, "images"), { recursive: true });
for (const [name, svg] of SYM_ASSETS) writeFileSync(join(OUT, "images", name), svg, "utf8");

// Write-if-changed: if a page differs from the existing file only in its
// "生成 / Generated:" stamp line, keep the old file (and its old stamp).
// The stamp thus means "when this page's content last changed", git diffs are
// exact after every regen (`git add -A` is always safe), and the old
// timestamp-churn triage (filter ~1840 stamp-only diffs per run) is obsolete.
const stripStamp = (s) => s.replace(/^.*Generated:.*$/gm, "");
let written = 0;
for (const { file, content } of outputs) {
  const path = join(OUT, file);
  const next = content.replace(/\r?\n/g, "\n");
  let prev = null;
  try {
    prev = readFileSync(path, "utf8");
  } catch {}
  if (prev !== null && stripStamp(prev) === stripStamp(next)) continue;
  writeFileSync(path, next, "utf8");
  written++;
  console.log(`  wrote ${file.padEnd(26)} ${next.length} bytes`);
}
console.log(`Wrote ${SYM_ASSETS.size} symbol SVGs + ${written}/${outputs.length} pages to ${OUT} (${outputs.length - written} unchanged, kept old stamp)`);
