// Regenerable generator for the Hengband data-reference wiki.
// Reads lib/edit/*.jsonc (authoritative game data) + tools/specs.json (page design)
// and writes bilingual (JA/EN) Markdown reference pages into the wiki root.
//
// Usage:  node tools/generate-wiki.mjs [--src=C:/hengband/lib/edit]
//
// The tables themselves are produced deterministically from the data (no hand
// entry), so re-running after a data change refreshes every page.

import { readFileSync, writeFileSync } from "node:fs";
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

let COMMIT = "";
try {
  COMMIT = execSync(`git -C "${REPO}" rev-parse --short HEAD`, { encoding: "utf8" }).trim();
} catch {
  /* not a git checkout; leave blank */
}
const STAMP = new Date().toISOString().replace("T", " ").slice(0, 16) + " UTC";

const load = (rel) => parseJsonc(readFileSync(join(SRC, rel), "utf8"));
const D = {
  Monster: load("MonraceDefinitions.jsonc").monsters,
  Baseitem: load("BaseitemDefinitions.jsonc").baseitems,
  Artifact: load("ArtifactDefinitions.jsonc").artifacts,
  Dungeon: load("DungeonDefinitions.jsonc").dungeons,
  Terrain: load("TerrainDefinitions.jsonc").terrains,
  Spell: load("SpellDefinitions.jsonc").realms,
  ClassMagic: load("ClassMagicDefinitions.jsonc").classes,
};

// ---------- generic helpers ----------

const esc = (s) =>
  s == null ? "" : String(s).replace(/\|/g, "\\|").replace(/\r?\n/g, "<br>");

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

const COLOR_EMOJI = {
  Black: "⚫", White: "⚪", Gray: "⚪", Orange: "🟠", Red: "🔴", Green: "🟢",
  Blue: "🔵", Brown: "🟤", "Dark Gray": "⚫", "Light Gray": "⚪", Violet: "🟣",
  Yellow: "🟡", "Light Red": "🔴", "Light Green": "🟢", "Light Blue": "🔵",
  "Light Brown": "🟤",
};

function symbolCell(e) {
  const s = e.symbol;
  if (!s) return "";
  const em = COLOR_EMOJI[s.color] || "";
  // Double-backtick code span with padding so a backtick glyph (`) renders too;
  // pipe must still be escaped even inside code spans within a GFM table.
  const ch = (s.character ?? "").replace(/\|/g, "\\|") || " ";
  return `${em} \`\` ${ch} \`\``;
}

const stripEn = (s) => (s || "").replace(/[&~]/g, "").replace(/\s+/g, " ").trim();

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
      let s = sk.list.map((t) => jaOf(L, "ability", t)).join(", ");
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
    "@rarity": (e) => (e.allocations || []).map((x) => `${x.depth}:${x.rarity}`).join(", "),
    "@bonuses": (e) => {
      const h = e.hit_bonus || 0, d = e.damage_bonus || 0, ac = e.ac_bonus || 0;
      let s = "";
      if (h || d) s += `(${sgn(h)},${sgn(d)})`;
      if (ac) s += `${s ? " " : ""}[${sgn(ac)}]`;
      return s;
    },
    activate: (e, L) => (e.activate ? bothOf(L, "activation", e.activate) : ""),
  },
  Artifact: {
    name: (e) => biCell(e.name && e.name.ja, e.name && e.name.en),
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
    activate: (e, L) => (e.activate ? bothOf(L, "activation", e.activate) : ""),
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
    "@finalFloor": (e) => {
      const ff = e.final_floor;
      if (!ff) return "—";
      const p = [];
      if (ff.guardian != null) p.push(`guardian#${ff.guardian}`);
      if (ff.object != null) p.push(`object#${ff.object}`);
      if (ff.artifact != null) p.push(`artifact#${ff.artifact}`);
      return p.join(", ") || "—";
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

const DROP = { Monster: new Set(["vision", "alertness", "evolve.to", "flavor.ja"]) };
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
    const rows = lg.values.map((v) => `| \`${v.token}\` | ${esc(v.ja)} | ${esc(v.en)} |`).join("\n");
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

function buildMonster() {
  const L = legends("Monster");
  const cols = colsFor("Monster");
  const all = D.Monster.filter((m) => m.id !== 0);
  const bands = [[0, 4], [5, 9], [10, 19], [20, 29], [30, 39], [40, 49], [50, 69], [70, 99], [100, 9999]];
  const files = [];
  const links = [];
  for (const [lo, hi] of bands) {
    const list = all
      .filter((m) => (m.level ?? 0) >= lo && (m.level ?? 0) <= hi)
      .sort((a, b) => (a.level - b.level) || (a.id - b.id));
    if (!list.length) continue;
    const label = hi >= 9999 ? `Lv${lo}up` : `Lv${String(lo).padStart(2, "0")}-${String(hi).padStart(2, "0")}`;
    const hiTxt = hi >= 9999 ? "∞" : hi;
    files.push({
      file: `Monsters-${label}.md`,
      content:
        pageHead(
          `モンスター (${label})`,
          `Monsters (${label})`,
          `出現階層 ${lo}〜${hiTxt} のモンスター（${list.length} 種）。`,
          `Monsters native to dungeon level ${lo}–${hiTxt} (${list.length} entries).`
        ) +
        `\n${navBack}\n\n` +
        renderTable("Monster", cols, list, L) +
        legendBlocks("Monster") +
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
        `ゲーム内に1体のみ存在する固有モンスター（${uniques.length} 体）。`,
        `One-of-a-kind boss monsters (${uniques.length}).`
      ) +
      `\n${navBack}\n\n` +
      renderTable("Monster", cols, uniques, L) +
      legendBlocks("Monster") +
      footer("Monster"),
  });
  const idxRows = links.map((b) => `| [${b.label}](Monsters-${b.label}) | ${b.count} |`).join("\n");
  files.push({
    file: "Monsters.md",
    content:
      pageHead("モンスター一覧", "Monster List", SPEC.Monster.pageIntroJa, SPEC.Monster.pageIntroEn) +
      `\n全 ${all.length} 種。出現階層帯ごとに分割しています。 / ${all.length} entries, split by native-depth band.\n\n` +
      `| 階層帯 / Level band | 種数 / Count |\n| --- | --- |\n${idxRows}\n| [ユニーク / Uniques](Monsters-Uniques) | ${uniques.length} |\n` +
      footer("Monster"),
  });
  return files;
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
  let body = "";
  for (const tv of [...groups.keys()].sort((a, b) => a - b)) {
    const list = groups
      .get(tv)
      .sort((a, b) => (getPath(a, "itemkind.subtype_value") - getPath(b, "itemkind.subtype_value")) || (a.id - b.id));
    body += `\n## ${bothOf(L, "itemType", String(tv))} (tval ${tv})\n\n` + renderTable("Baseitem", cols, list, L) + "\n";
  }
  return [
    {
      file: "Items.md",
      content:
        pageHead("ベースアイテム一覧", "Base Item List", SPEC.Baseitem.pageIntroJa, SPEC.Baseitem.pageIntroEn) +
        body +
        legendBlocks("Baseitem") +
        footer("Baseitem"),
    },
  ];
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

function buildSpell() {
  const L = legends("Spell");
  let body = "";
  for (const realm of D.Spell) {
    body += `\n## ${bothOf(L, "realmName", realm.name)}\n`;
    for (const book of realm.books || []) {
      body += `\n### ${esc(book.name && book.name.ja)} / ${esc(book.name && book.name.en)}\n\n`;
      const headers = ["番号 / ID", "呪文名 / Spell (JA)", "Spell (EN)", "効果 / Effect (JA)", "Effect (EN)"];
      const rows = (book.spells || []).map((s) => [
        esc(s.spell_id),
        esc(s.name && s.name.ja),
        esc(s.name && s.name.en),
        esc(s.description && s.description.ja),
        esc(s.description && s.description.en),
      ]);
      body += mdTable(headers, rows) + "\n";
    }
  }
  return [
    {
      file: "Spells.md",
      content:
        pageHead("呪文一覧", "Spell List", SPEC.Spell.pageIntroJa, SPEC.Spell.pageIntroEn) +
        body +
        legendBlocks("Spell") +
        footer("Spell"),
    },
  ];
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

function buildClassMagic() {
  const L = legends("ClassMagic");
  const classes = D.ClassMagic;
  const spellName = buildSpellNameIndex();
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
  let body = `\n## クラス概要 / Class Overview\n\n` + mdTable(oh, orows) + "\n";
  for (const c of classes) {
    if (!c.realms || !c.realms.length) continue;
    body += `\n## ${bothOf(L, "classLabel", c.name)}\n`;
    for (const r of c.realms) {
      body += `\n### ${bothOf(L, "realmLabel", r.name)}\n\n`;
      const headers = ["呪文 / Spell", "習得Lv / Learn", "消費MP / Mana", "難易度 / Diff", "初回EXP率 / 1st-EXP"];
      const rows = (r.spells_info || []).map((sp) => {
        const nm = spellName(r.name, sp.spell_tag);
        return [
          nm ? biCell(nm.ja, nm.en) : esc(String(sp.spell_tag).replace(/_/g, " ")),
          esc(sp.learn_level),
          esc(sp.mana_cost),
          esc(sp.difficulty),
          esc(sp.first_cast_exp_rate),
        ];
      });
      body += mdTable(headers, rows) + "\n";
    }
  }
  return [
    {
      file: "Class-Magic.md",
      content:
        pageHead("クラス別魔法", "Class Magic", SPEC.ClassMagic.pageIntroJa, SPEC.ClassMagic.pageIntroEn) +
        body +
        legendBlocks("ClassMagic") +
        footer("ClassMagic"),
    },
  ];
}

function buildHome() {
  const n = (cat, f = (e) => e.id !== 0) => D[cat].filter(f).length;
  const content =
    `# 変愚蛮怒 データ仕様 Wiki / Hengband Data Reference\n\n` +
    `変愚蛮怒 (Hengband) のゲームデータ (\`lib/edit/*.jsonc\`) から自動生成した、日英併記のリファレンスです。\n\n` +
    `Bilingual (Japanese / English) reference tables auto-generated from Hengband's game data (\`lib/edit/*.jsonc\`).\n\n` +
    `## ページ / Pages\n\n` +
    `- 👹 **[モンスター / Monsters](Monsters)** — ${n("Monster")} 種 / entries\n` +
    `- 🗡️ **[ベースアイテム / Base Items](Items)** — ${n("Baseitem")}\n` +
    `- 💎 **[アーティファクト / Artifacts](Artifacts)** — ${n("Artifact")}\n` +
    `- 🏰 **[ダンジョン / Dungeons](Dungeons)** — ${D.Dungeon.length}\n` +
    `- 🌲 **[地形 / Terrain](Terrain)** — ${D.Terrain.length}\n` +
    `- ✨ **[呪文 / Spells](Spells)** — ${D.Spell.length} 領域 / realms\n` +
    `- 🎓 **[クラス別魔法 / Class Magic](Class-Magic)** — ${D.ClassMagic.length} 職業 / classes\n` +
    `\n---\n\n` +
    `> 🤖 全ページ自動生成。手動編集しないでください（\`tools/generate-wiki.mjs\` で再生成）。\n` +
    `> All pages auto-generated — do not edit by hand (regenerate via \`tools/generate-wiki.mjs\`).\n` +
    `> 生成 / Generated: ${STAMP}${COMMIT ? ` · hengband \`${COMMIT}\`` : ""}\n`;
  return [{ file: "Home.md", content }];
}

function buildSidebar() {
  const content =
    `### 📖 データ仕様 / Data Reference\n\n` +
    `- [🏠 ホーム / Home](Home)\n` +
    `- [👹 モンスター / Monsters](Monsters)\n` +
    `- [🗡️ アイテム / Items](Items)\n` +
    `- [💎 アーティファクト / Artifacts](Artifacts)\n` +
    `- [🏰 ダンジョン / Dungeons](Dungeons)\n` +
    `- [🌲 地形 / Terrain](Terrain)\n` +
    `- [✨ 呪文 / Spells](Spells)\n` +
    `- [🎓 クラス別魔法 / Class Magic](Class-Magic)\n`;
  return [{ file: "_Sidebar.md", content }];
}

// ---------- run ----------

const outputs = [
  ...buildMonster(),
  ...buildBaseitem(),
  ...buildFlatSingle("Artifact", "Artifacts.md", "アーティファクト一覧", "Artifact List"),
  ...buildFlatSingle("Dungeon", "Dungeons.md", "ダンジョン一覧", "Dungeon List"),
  ...buildFlatSingle("Terrain", "Terrain.md", "地形一覧", "Terrain List"),
  ...buildSpell(),
  ...buildClassMagic(),
  ...buildHome(),
  ...buildSidebar(),
];

for (const { file, content } of outputs) {
  writeFileSync(join(OUT, file), content.replace(/\r?\n/g, "\n"), "utf8");
}
console.log(`Wrote ${outputs.length} pages to ${OUT}`);
for (const o of outputs) console.log(`  ${o.file.padEnd(26)} ${o.content.length} bytes`);
