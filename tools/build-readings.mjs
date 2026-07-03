import kuromoji from "kuromoji";
import { readFileSync, writeFileSync } from "node:fs";
import { parseJsonc } from "../jsonc.mjs";

const SRC = process.argv.find(a=>a.startsWith("--src="))?.slice(6) || "C:/hengband/lib/edit";
const OUT = process.argv.find(a=>a.startsWith("--out="))?.slice(6) || "monster-readings.json";

// Rare kanji IPADIC misses (esp. name heads). Single-char fallbacks.
const OVERRIDE_CHAR = {
  "蟲":"むし","餓":"が","贄":"にえ","屍":"しかばね","痺":"しび","翁":"おきな","禍":"わざわい","髭":"ひげ",
  "闘":"とう","閾":"しきい","疾":"しつ","妖":"よう","巨":"きょ","堕":"だ","戮":"りく","牝":"めす","牡":"おす",
  "屠":"と","冑":"かぶと","繭":"まゆ","蝕":"しょく","禿":"はげ","梟":"ふくろう","蜥":"とかげ","蜴":"えき",
  "蟇":"がま","蟷":"とう","蜉":"ふ","蝣":"ゆう","蠍":"さそり","蟒":"うわばみ","顎":"あご","嘴":"くちばし","吸":"きゅう","軟":"やわ","化":"か",
};
const stripLeadRe = /^[\s　『』「」＜＞<>【】《》〈〉«»“”‘’"'（）()・＝=…‥、。,.\-—–~〜*]+/;

const kata2hira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
const build = () => new Promise((res, rej) =>
  kuromoji.builder({ dicPath: "node_modules/kuromoji/dict" }).build((e, t) => (e ? rej(e) : res(t))));
const tokenizer = await build();

function reading(name) {
  const toks = tokenizer.tokenize(name);
  let r = toks.map((t) => (t.reading && t.reading !== "*" ? t.reading : t.surface_form)).join("");
  r = kata2hira(r);
  r = [...r].map((c) => OVERRIDE_CHAR[c] || c).join("");
  return r;
}

const d = parseJsonc(readFileSync(SRC + "/MonraceDefinitions.jsonc", "utf8"));
const ms = d.monsters.filter((m) => m.id !== 0);
const out = {};
const isKana = (c) => { const x = c.codePointAt(0); return x >= 0x3041 && x <= 0x3096; };
const residual = [];
for (const m of ms) {
  const r = reading(m.name.ja || "");
  out[m.id] = r;
  const head = (r || "").replace(stripLeadRe, "");
  const first = head ? head[0] : "";
  if (first && !isKana(first)) residual.push(`${m.name.ja}  →  ${r}`);
}
writeFileSync(OUT, JSON.stringify(out), "utf8");
console.log(`wrote ${Object.keys(out).length} readings`);
console.log(`residual kanji-head after bracket-strip (-> 他 bucket): ${residual.length}`);
console.log(residual.join("\n"));
