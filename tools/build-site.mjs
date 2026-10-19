// Builds a wide, searchable static HTML site (for GitHub Pages) from the
// already-generated wiki Markdown. Reuses all wiki content; adds a wide layout,
// a client-side search box, and sortable tables. Requires: npm i markdown-it.
//
//   node build-site.mjs --wiki=<wikiDir> --src=<lib/edit> --out=<siteDir>

import MarkdownIt from "markdown-it";
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync } from "node:fs";
import { join, basename, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseJsonc } from "./jsonc.mjs";

const arg = (k, d) => (process.argv.find((a) => a.startsWith(`--${k}=`)) || `--${k}=${d}`).split("=").slice(1).join("=");
// --wiki defaults to the repo containing this script (tools/..) — always correct.
// --out has no safe default (a stale path could clobber a live checkout): required.
const WIKI = arg("wiki", resolve(dirname(fileURLToPath(import.meta.url)), ".."));
const SRC = arg("src", "C:/hengband/lib/edit");
const OUT = arg("out", "");
if (!OUT) {
  console.error("error: --out=<siteDir> is required (no default; refusing to guess a target checkout)");
  process.exit(1);
}

const md = new MarkdownIt({ html: true, linkify: false, breaks: false });
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Order/labels mirror the wiki sidebar (buildSidebar in generate-wiki.mjs) so the
// top bar, sidebar, and Home present the same information architecture. Top-level
// data-reference destinations only: Classes is the primary (Class-Magic is its sub),
// and Score lives under Analysis, so neither appears here.
const NAV = [
  ["index.html", "🏠 ホーム"], ["Races.html", "🧬 種族"], ["Classes.html", "🧑‍🚀 職業"],
  ["Personalities.html", "🙂 性格"], ["Monsters.html", "👹 モンスター"], ["Items.html", "🗡️ アイテム"],
  ["Artifacts.html", "💎 アーティファクト"], ["Dungeons.html", "🏰 ダンジョン"], ["Quests.html", "📜 クエスト"],
  ["Terrain.html", "🌲 地形"], ["Spells.html", "✨ 呪文"], ["Arena.html", "🏟️ アリーナ"],
  ["GameModes.html", "🎮 ゲームモード"], ["GameOptions.html", "⚙️ ゲームオプション"],
  ["Ironman.html", "🛡️ 鉄人"], ["Analysis.html", "🔬 解析"],
];

const STYLE = `:root{--bg:#fff;--fg:#1f2328;--muted:#656d76;--line:#d0d7de;--head:#f6f8fa;--link:#0969da}
@media(prefers-color-scheme:dark){:root{--bg:#0d1117;--fg:#e6edf3;--muted:#8b949e;--line:#30363d;--head:#161b22;--link:#4493f8}}
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Meiryo,sans-serif;background:var(--bg);color:var(--fg);line-height:1.6}
a{color:var(--link);text-decoration:none}a:hover{text-decoration:underline}
.site-header{position:sticky;top:0;z-index:20;display:flex;flex-wrap:wrap;align-items:center;gap:14px;padding:10px 20px;background:var(--head);border-bottom:1px solid var(--line)}
.search-wrap{position:relative;flex:1;min-width:200px;max-width:460px}
#search{width:100%;padding:7px 11px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--fg);font-size:14px}
.results{position:absolute;top:100%;left:0;right:0;background:var(--bg);border:1px solid var(--line);border-radius:8px;margin-top:4px;max-height:70vh;overflow:auto;display:none;z-index:30;box-shadow:0 10px 30px rgba(0,0,0,.18)}
.results.open{display:block}
.results a{display:flex;gap:8px;align-items:baseline;padding:6px 11px;border-bottom:1px solid var(--line);color:var(--fg)}
.results a:last-child{border-bottom:0}
.results a:hover,.results a.active{background:var(--head)}
.results .en{color:var(--muted);font-size:.85em}.results .tag{margin-left:auto;color:var(--muted);font-size:.75em}
.layout{display:flex;gap:20px;max-width:1760px;margin:0 auto;padding:22px 20px}
.sidebar{flex:0 0 188px;font-size:13.5px;position:sticky;top:70px;align-self:flex-start;max-height:calc(100vh - 90px);overflow:auto}
.sidebar h3{font-size:13px;text-transform:uppercase;color:var(--muted);letter-spacing:.04em}
.sidebar ul{list-style:none;padding-left:0;margin:.3em 0}.sidebar ul ul{padding-left:14px}
.sidebar li{margin:.15em 0}
.sidebar details{margin:.15em 0;border:0;border-radius:0;padding:0}
.sidebar summary{cursor:pointer;font-weight:400;list-style:none}
.sidebar summary::-webkit-details-marker{display:none}
.sidebar summary::before{content:"▸";display:inline-block;width:1em;color:var(--muted)}
.sidebar details[open]>summary::before{content:"▾"}
.sidebar details>ul{margin:.2em 0 .25em 1em;padding-left:10px;border-left:1px solid var(--line)}
.content{flex:1;min-width:0}
.content h1{margin-top:0;border-bottom:1px solid var(--line);padding-bottom:.3em}
.content h2{border-bottom:1px solid var(--line);padding-bottom:.25em;margin-top:1.4em}
.tablewrap{overflow-x:auto;margin:12px 0;border:1px solid var(--line);border-radius:8px}
table{border-collapse:collapse;font-size:13px;width:100%}
th,td{border-bottom:1px solid var(--line);border-right:1px solid var(--line);padding:4px 8px;text-align:left;vertical-align:top}
tr td:last-child,tr th:last-child{border-right:0}tbody tr:last-child td{border-bottom:0}
thead th{background:var(--head);cursor:pointer;user-select:none;white-space:nowrap}
thead th:hover{color:var(--link)}
th.asc::after{content:" ▲";color:var(--muted);font-size:.8em}th.desc::after{content:" ▼";color:var(--muted);font-size:.8em}
tbody tr:hover{background:var(--head)}
img{vertical-align:middle;border-radius:4px}
blockquote{border-left:4px solid var(--line);margin:10px 0;padding:2px 14px;color:var(--fg)}
details{margin:10px 0;border:1px solid var(--line);border-radius:8px;padding:6px 12px}
summary{cursor:pointer;font-weight:600}
code{background:var(--head);padding:1px 5px;border-radius:5px;font-size:.9em}
/* The sidebar is the single navigation source (the header holds only search), so it
   stays visible at every width; on narrow windows it stacks above the content (≤820px)
   and tables tighten (smaller font + padding) to minimise horizontal scrolling. */
@media(max-width:1250px){table{font-size:12px}.content th,.content td{padding:3px 6px}}
@media(max-width:820px){.layout{flex-direction:column;gap:14px}.sidebar{position:static;flex-basis:auto;max-height:none}}
`;

const APP = `(function(){
var input=document.getElementById('search'),box=document.getElementById('results'),idx=[],shown=[],active=-1;
function esc(s){return (s||'').replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
// Fold kana only for matching; keep the original labels and URLs for display.
function searchKey(s){return (s||'').normalize('NFKC').toLowerCase().replace(/[ァ-ヶヽヾ]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0x60)})}
if(input){
  fetch('search-index.json').then(function(r){return r.json()}).then(function(d){idx=d.map(function(e){return {entry:e,ja:searchKey(e.ja),en:searchKey(e.en)}});run()}).catch(function(){});
  var t;
  input.addEventListener('input',function(){clearTimeout(t);t=setTimeout(run,110)});
  function run(){
    var q=searchKey(input.value).trim();active=-1;
    if(!q){box.className='results';box.innerHTML='';return;}
    var out=[];
    for(var i=0;i<idx.length&&out.length<40;i++){var e=idx[i];
      if(e.ja.indexOf(q)>=0||e.en.indexOf(q)>=0)out.push(e.entry);}
    shown=out;
    box.innerHTML=out.map(function(e,i){return '<a href="'+e.url+'" data-i="'+i+'"><span>'+esc(e.ja)+'</span> <span class="en">'+esc(e.en)+'</span><span class="tag">'+esc(e.t)+'</span></a>'}).join('');
    box.className=out.length?'results open':'results';
  }
  input.addEventListener('keydown',function(ev){
    var links=box.querySelectorAll('a');
    if(ev.key==='ArrowDown'){active=Math.min(active+1,links.length-1);mark(links);ev.preventDefault()}
    else if(ev.key==='ArrowUp'){active=Math.max(active-1,-1);mark(links);ev.preventDefault()}
    else if(ev.key==='Enter'){var a=active>=0?links[active]:links[0];if(a)location.href=a.getAttribute('href')}
    else if(ev.key==='Escape'){box.className='results';input.blur()}
  });
  function mark(links){for(var i=0;i<links.length;i++)links[i].classList.toggle('active',i===active)}
  document.addEventListener('click',function(e){if(!box.contains(e.target)&&e.target!==input)box.className='results'});
}
function parseNum(s){s=(s||'').trim();if(!/^[-+]?[.\\d]/.test(s))return null;var m=s.replace(/,/g,'').match(/^[-+]?\\d+(\\.\\d+)?/);return m?parseFloat(m[0]):null}
var tables=document.querySelectorAll('table.sortable');
for(var k=0;k<tables.length;k++)(function(tb){
  if(!tb.tHead||!tb.tBodies[0])return;
  var ths=tb.tHead.rows[0].cells;
  for(var c=0;c<ths.length;c++)(function(th,ci){
    th.addEventListener('click',function(){
      var body=tb.tBodies[0],rows=[].slice.call(body.rows),asc=!th.classList.contains('asc');
      for(var j=0;j<ths.length;j++){ths[j].classList.remove('asc','desc')}
      th.classList.add(asc?'asc':'desc');
      rows.sort(function(a,b){
        var x=(a.cells[ci]?a.cells[ci].textContent:'').trim(),y=(b.cells[ci]?b.cells[ci].textContent:'').trim();
        var nx=parseNum(x),ny=parseNum(y);
        if(nx!==null&&ny!==null)return asc?nx-ny:ny-nx;
        return asc?x.localeCompare(y,'ja'):y.localeCompare(x,'ja');
      });
      for(var r=0;r<rows.length;r++)body.appendChild(rows[r]);
    });
  })(ths[c],c);
})(tables[k]);
function setupSidebarTree(){
  var current=(location.pathname.split('/').pop()||'index.html')+location.hash;
  var pathOnly=current.split('#')[0];
  var groups=document.querySelectorAll('.sidebar li');
  for(var i=0;i<groups.length;i++){
    var li=groups[i], sub=null, topLink=null;
    for(var c=0;c<li.children.length;c++){
      if(li.children[c].tagName==='A')topLink=li.children[c];
      if(li.children[c].tagName==='UL'){sub=li.children[c];break;}
    }
    if(!sub)continue;
    var href=topLink?topLink.getAttribute('href')||'':'';
    if(!(href.endsWith('Ironman.html')||href.endsWith('Analysis.html')||href.endsWith('Classes.html')))continue;
    var details=document.createElement('details'),summary=document.createElement('summary');
    details.className='side-group';
    while(li.firstChild&&li.firstChild!==sub)summary.appendChild(li.firstChild);
    details.appendChild(summary);
    details.appendChild(sub);
    li.appendChild(details);
    var active=sub.querySelector('a[href="'+pathOnly+'"],a[href="'+current+'"]')||summary.querySelector('a[href="'+pathOnly+'"],a[href="'+current+'"]');
    if(active)details.open=true;
  }
}
setupSidebarTree();
})();
`;

function rewrite(html) {
  html = html.replace(/href="([^"#:]+)(#[^"]*)?"/g, (m, p, frag) => `href="${p === "Home" ? "index" : p}.html${frag || ""}"`);
  html = html.replace(/src="https:\/\/raw\.githubusercontent\.com\/wiki\/[^"]*\/images\/([^"]+)"/g, 'src="images/$1"');
  html = html.replace(/<table>/g, '<div class="tablewrap"><table class="sortable">').replace(/<\/table>/g, "</table></div>");
  return html;
}
const titleOf = (t) => {
  const m = t.match(/^#\s+(.+)$/m);
  if (!m) return "変愚蛮怒データ";
  // バックスラッシュでエスケープされた \* は名前の一部（例: the *thorny* bat）なので
  // プレースホルダで保護してから、markdown 強調用の裸の ` * を除去し、最後に復元する。
  // （\` は保護しない: 記号ページ H1 のコードスパン内 `\` と衝突するため。生成名に
  //   バッククォートは存在しない。）
  return m[1]
    .replace(/<[^>]+>/g, "")
    .replace(/\\\*/g, "\u0001")
    .replace(/[`*]/g, "")
    .replace(/\u0001/g, "*")
    .trim();
};

const sidebarHtml = rewrite(md.render(readFileSync(join(WIKI, "_Sidebar.md"), "utf8")));
const page = (title, body) => `<!doctype html>
<html lang="ja"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} · 変愚蛮怒 データ仕様</title>
<link rel="stylesheet" href="style.css"></head>
<body>
<header class="site-header">
<div class="search-wrap"><input id="search" type="search" placeholder="ページ・モンスター名で検索 / search pages…" autocomplete="off" spellcheck="false"><div id="results" class="results"></div></div>
</header>
<div class="layout"><aside class="sidebar">${sidebarHtml}</aside><main class="content">${body}</main></div>
<script src="app.js"></script>
</body></html>
`;

const slugify = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64) || "x";
const load = (f) => parseJsonc(readFileSync(join(SRC, f), "utf8"));
// tval -> per-type Items page (matches generate-wiki.mjs Items-<tval>-<slug>)
const specs = JSON.parse(readFileSync(join(WIKI, "tools", "specs.json"), "utf8"));
const bspec = specs.find((s) => s.category === "Baseitem");
const itemTypeEn = new Map();
for (const lg of bspec ? bspec.enumLegends : []) if (lg.name === "itemType") for (const v of lg.values) itemTypeEn.set(v.token, v.en);
const itemPage = (tv) => `Items-${tv}-${slugify(itemTypeEn.get(String(tv)) || "tval-" + tv)}.html`;
const index = [];
for (const m of load("MonraceDefinitions.jsonc").monsters) {
  if (m.id === 0) continue;
  index.push({ ja: m.name.ja, en: m.name.en, url: `Monster-${m.id}-${slugify(m.name.en)}.html`, t: "モンスター" });
}
// アーティファクトは JSONC の生名（ベースアイテム名を含まない修飾部）でなく、
// 個別ページ (Artifact-<id>-<slug>.html) のタイトル（ゲーム内表記のフルネーム）で
// 下の汎用ページ収載により索引される。ここでは登録しない。
for (const b of load("BaseitemDefinitions.jsonc").baseitems) { if (b.id !== 0) index.push({ ja: b.name.ja, en: (b.name.en || "").replace(/[&~]/g, "").trim(), url: itemPage(b.itemkind && b.itemkind.type_value), t: "アイテム" }); }
try {
  const racesMd = readFileSync(join(WIKI, "Races.md"), "utf8");
  for (const m of racesMd.matchAll(/<a name="(race-\d+)"><\/a>\s+###\s+(.+?)\s+\/\s+(.+?)\n/g)) {
    index.push({ ja: m[2], en: m[3], url: `Races.html#${m[1]}`, t: "種族" });
  }
} catch {}
for (const [h, t] of NAV) index.push({ ja: t.replace(/^\S+\s/, ""), en: h.replace(".html", ""), url: h, t: "ページ" });

// Every generated page is searchable by its title. Skip URLs already indexed by
// entity name (monsters/artifacts/items/races/NAV) so the ~1400 per-monster pages
// and type pages aren't duplicated — those stay reachable via their entity entries.
const seenUrl = new Set(index.map((e) => e.url));

mkdirSync(OUT, { recursive: true });
mkdirSync(join(OUT, "images"), { recursive: true });
let n = 0;
for (const f of readdirSync(WIKI).filter((x) => x.endsWith(".md") && x !== "_Sidebar.md")) {
  const src = readFileSync(join(WIKI, f), "utf8");
  const out = f === "Home.md" ? "index.html" : basename(f, ".md") + ".html";
  const title = titleOf(src);
  writeFileSync(join(OUT, out), page(title, rewrite(md.render(src))), "utf8");
  n++;
  if (!seenUrl.has(out)) {
    // Titles are "日本語 / English"; split so both scripts match. Fall back to the
    // filename slug for English when a page has no bilingual title.
    const slash = title.indexOf(" / ");
    const ja = (slash >= 0 ? title.slice(0, slash) : title).trim();
    const en = (slash >= 0 ? title.slice(slash + 3) : basename(out, ".html")).trim();
    index.push({ ja, en, url: out, t: out.startsWith("Artifact-") ? "アーティファクト" : "ページ" });
    seenUrl.add(out);
  }
}
for (const img of readdirSync(join(WIKI, "images"))) copyFileSync(join(WIKI, "images", img), join(OUT, "images", img));
// Hand-maintained pages that live only in gh-pages (no wiki source) stay searchable.
for (const e of [
  { ja: "テスト対象一覧", en: "Test targets", url: "Development-Tests.html", t: "開発" },
  { ja: "モンスター耐性表", en: "Monster Resistance Table", url: "Monster-Resistance.html", t: "ページ" },
]) {
  if (!seenUrl.has(e.url)) {
    index.push(e);
    seenUrl.add(e.url);
  }
}
writeFileSync(join(OUT, "search-index.json"), JSON.stringify(index), "utf8");
writeFileSync(join(OUT, "style.css"), STYLE);
writeFileSync(join(OUT, "app.js"), APP);
writeFileSync(join(OUT, ".nojekyll"), "");
console.log(`built ${n} pages + ${index.length} search entries -> ${OUT}`);
