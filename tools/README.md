# Wiki 生成ツール / Wiki generator

このディレクトリの `generate-wiki.mjs` は、変愚蛮怒本体の `lib/edit/*.jsonc`
（ゲームデータの正）から、Wikiのデータ仕様ページ（日英併記の表）を**決定的に自動生成**します。
表の中身は手入力ではなくデータから生成されるため、データ更新後に再実行すれば全ページが最新化されます。

> 📄 **同じ内容の幅広サイト（GitHub Pages）**もあります： https://dis-.github.io/hengband/
> Wikiは横幅がGitHub固定（約890px）ですが、Pages版は幅1280px・**モンスター名の即時検索**・
> **ソート可能な表**を備えます。ビルド手順は末尾の「GitHub Pages サイト」を参照。

`generate-wiki.mjs` in this directory deterministically generates the wiki's
data-reference pages (bilingual JA/EN tables) from Hengband's `lib/edit/*.jsonc`
(the source of truth for game data). The tables are generated from data, not hand-authored,
so re-running after a data change refreshes every page.

## 生成されるページ / Generated pages

`Home.md`, `_Sidebar.md`, `Dungeons.md`, `Terrain.md`, `Spells.md`, `Class-Magic.md`。
アイテム・アーティファクトは種別(tval)ごとに分割：`Items.md`/`Artifacts.md`（索引）＋ `Items-<tval>-<slug>.md`/`Artifacts-<tval>-<slug>.md`（種別別）/ Base items and artifacts are split by type: an index page + one page per tval.

モンスターは情報量が多いため2層構成です：
Monsters use a two-tier structure because of their data volume:
- **一覧 / Lists**: `Monsters.md`（索引/index）, `Monsters-Lv*.md`（階層帯別/by level band）, `Monsters-Uniques.md` — 主要ステータスのみ、名前から詳細へリンク / key stats only, name links to detail
- **詳細 / Detail**: `Monster-<id>-<slug>.md` — 1体につき1ページ（全打撃・全フラグ・発動能力・進化・護衛・ドロップ・解説）/ one page per monster with full data (1407 pages)
- **探索 / Discovery**: `Monsters-by-Symbol.md`（記号ピッカー）＋ `Monsters-Symbol-<codepoint>.md`（記号別一覧）、`Monsters-by-Name.md`（英名A–Z索引・ページ内アンカー付き、Ctrl+Fで日英検索）/ a symbol picker + per-symbol list pages, and a searchable A–Z name index. ページ内ジャンプは `<a name="…">` アンカー＋`[…](#…)` リンク（GitHubは `user-content-` 接頭辞を付けるがフラグメントで解決する）。

> ⚠️ これらのページは自動生成物です。**直接編集しないでください**（再生成で上書きされます）。
> 表の内容を変えたい場合は本体の `lib/edit/*.jsonc` を、体裁を変えたい場合はこのスクリプトを編集してください。
>
> These pages are generated artifacts — **do not edit them directly** (they are overwritten).
> To change table contents edit `lib/edit/*.jsonc` in the main repo; to change layout edit this script.

## 再生成手順 / How to regenerate

Node.js（18+ 推奨）が必要です。本体リポジトリのパスを `--src` で渡します。
Requires Node.js (18+). Pass the main repo's data path via `--src`.

```sh
# このWikiリポジトリのルートで / from this wiki repo root:
node tools/generate-wiki.mjs --src=/path/to/hengband/lib/edit

# 省略時のデフォルト / default when omitted:
#   --src=C:/hengband/lib/edit
```

生成後に `git add -A && git commit && git push` でWikiへ反映されます。
After generating, `git add -A && git commit && git push` publishes to the wiki.

## 構成 / Files

| File | 役割 / Role |
| --- | --- |
| `generate-wiki.mjs` | メインの生成スクリプト / main generator |
| `jsonc.mjs` | 依存ゼロのJSONCパーサ（コメント・末尾カンマ対応） / zero-dep JSONC parser |
| `specs.json` | 各カテゴリの表設計・列・enum値の日英対応・解説文 / per-category table design, columns, bilingual enum legends, intros |
| `monster-readings.json` | モンスター名の読み（id→ひらがな）。五十音索引 `Monsters-by-Name` の並べ替えに使用 / kana readings for the gojūon name index |
| `build-readings.mjs` | 上記の読みを生成するスクリプト（kuromoji形態素解析）。**通常の生成では不要**、読みを更新したい時だけ実行 / regenerates the readings (needs kuromoji); not part of normal generation |

### 読み（五十音索引）の更新 / Refreshing readings

`Monsters-by-Name`（五十音順）は `monster-readings.json` の読みで並びます。名前データを大きく変えて読みを作り直したい時のみ、kuromoji を入れて再生成します（本体 `generate-wiki.mjs` は読みファイルを読むだけで、kuromoji は不要）。

```sh
npm i kuromoji                                   # このディレクトリで一度だけ / once
node tools/build-readings.mjs --src=/path/to/hengband/lib/edit --out=tools/monster-readings.json
```

読みは形態素解析（IPADIC）で自動生成のため一部不正確なことがあります。稀な漢字は `build-readings.mjs` の `OVERRIDE_CHAR` に追記して補正できます。
Readings are auto-generated (IPADIC) and may be imperfect; add rare kanji to `OVERRIDE_CHAR` in `build-readings.mjs`.

## GitHub Pages サイト / GitHub Pages site

`build-site.mjs` は、生成済みのWiki Markdownを**幅広レイアウト・検索ボックス・ソート可能な表**を備えた
静的HTMLサイトに変換します（`markdown-it` が必要）。公開先は `dis-/hengband` の **`gh-pages` ブランチ**
（`master`には触れません）→ https://dis-.github.io/hengband/

`build-site.mjs` converts the generated wiki Markdown into a wide, searchable static
HTML site (needs `markdown-it`). Published from the **`gh-pages` branch** of `dis-/hengband`.

```sh
npm i markdown-it                                              # once
node tools/generate-wiki.mjs --src=/path/to/hengband/lib/edit # 1) refresh wiki Markdown
node tools/build-site.mjs --wiki=<this repo> --src=/path/to/hengband/lib/edit --out=<siteDir>  # 2) build HTML
# 3) publish <siteDir> to the gh-pages branch of dis-/hengband:
cd <siteDir> && git init -b gh-pages && git add -A && git commit -m "update site" \
  && git remote add origin https://github.com/dis-/hengband.git && git push -f origin gh-pages
```

サイトは `<siteDir>` に自己完結（HTML＋`images/`＋`style.css`＋`app.js`＋`search-index.json`＋`.nojekyll`）。
`style.css`/`app.js`（検索・ソート）は `build-site.mjs` 内に定義。
The site is self-contained; the CSS and search/sort JS are defined inside `build-site.mjs`.

`specs.json` はカテゴリごとの「列の並び」「enumトークンの日英ラベル」「ページ解説」を保持します。
モンスターフラグや打撃属性などの日本語ラベルを増やしたいときはここを編集します。

`specs.json` holds each category's column order, bilingual enum-token labels, and page intros.
Edit it to extend labels (e.g. add more monster flags or blow effects).

## 注記 / Notes

- 表示シンボルは「黒背景＋実TERM_COLORのグリフ」を描いた小さなSVGタイル（`images/glyph-<色>-<文字コード>.svg`）で、ゲーム内表示に合わせています。色は `src/term/gameterm.cpp` の `angband_color_table` の実RGB。GitHubはinline CSS/SVG/`data:`を除去するため、Wiki内のSVGファイルを `<img>`（`raw.githubusercontent.com/wiki/<owner>/<repo>/images/...`）で参照します。owner/repoはWikiのoriginリモートから自動取得（フォールバック `dis-/hengband`）。
- Symbols are tiny SVG "terminal tiles" (`images/glyph-<color>-<codepoint>.svg`) drawing the glyph in its exact in-game TERM_COLOR on black, matching the game. Colors come from `angband_color_table` in `src/term/gameterm.cpp`. Because GitHub strips inline CSS/SVG/`data:` URIs, pages reference the committed SVGs via `<img>` at `raw.githubusercontent.com/wiki/<owner>/<repo>/images/...` (owner/repo derived from the wiki's origin remote; fallback `dis-/hengband`).
- 一部の巨大なenum領域（モンスターフラグ約200種、アイテム発動約140種等）は、実データで頻出する部分集合のみ日英ラベルを用意しています。未対応トークンは生の識別子で表示されます。
- Some large enum domains only have bilingual labels for the frequently-used subset; unmapped tokens render as their raw identifier.
