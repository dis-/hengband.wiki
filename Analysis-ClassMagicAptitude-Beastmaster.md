# 魔獣使い: 魔法の得意さの段階（仮仕様）: 現行値との差分

[← 職業魔法の得意さの段階（仮仕様）](Analysis-ClassMagicAptitude)

旧 = 現行の `ClassMagicDefinitions.jsonc`（歌・武芸・呪術は `technic_info`）の値。新 = 仮仕様の式で導いた値。値は 習得レベル/消費MP/難易度/初回経験値倍率。差分は 新 − 旧（4 値とも同じなら空欄）。「大」は大きな変化（習得レベル ±3 以上、消費MP 25% 以上かつ差 3 以上、難易度 ±10 以上のどれか）。段階は正が得意、負が不得意、0 がメイジ相当。式は [職業魔法の得意さの段階（仮仕様）](Analysis-ClassMagicAptitude) を参照。

色: 差分のうち基準を超えた値を、強くなる側（値が下がる）は<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">緑</b>、弱くなる側（値が上がる）は<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">赤</b>で示す。大きな変化の件数は、32 魔法の半分以上を<b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">濃い黄</b>、4 分の 1 以上を<b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">薄い黄</b>で示す。

| 領域 | 段階 | 魔法ごとの段階 | 魔法数 | 変わる行 | 大きな変化 |
|---|---|---|---|---|---|
| トランプ | -2 | 14 魔法は 0 | 32 | 25 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">17</b> |

## 魔獣使い・トランプ（段階 -2）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | ショート・テレポート | 5/3/25/3 | 2/1/31/3 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-2/+6/0 | 大 |
| 1 | 1 | 蜘蛛のカード（段階 0） | 3/3/25/4 | 3/3/25/4 |  |  |
| 1 | 2 | シャッフル | 8/7/37/8 | 8/7/43/8 | 0/0/+6/0 |  |
| 1 | 3 | フロア・リセット | 12/12/40/8 | 9/8/46/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/+6/0 | 大 |
| 1 | 4 | テレポート | 16/15/20/4 | 11/9/26/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/+6/0 | 大 |
| 1 | 5 | 感知のカード | 20/25/30/6 | 16/16/36/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/+6/0 | 大 |
| 1 | 6 | テレポート・モンスター | 24/30/30/5 | 20/20/36/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/+6/0 | 大 |
| 1 | 7 | 動物のカード（段階 0） | 21/22/30/8 | 18/20/30/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-2/0/0 | 大 |
| 2 | 8 | 移動のカード（段階 0） | 32/30/40/8 | 20/20/40/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/0/0 | 大 |
| 2 | 9 | カミカゼのカード（段階 0） | 23/25/35/9 | 23/20/35/9 | 0/-5/0/0 |  |
| 2 | 10 | 幻霊召喚 | 習得不可 | 習得不可 |  |  |
| 2 | 11 | スピード・モンスター（段階 0） | 29/28/40/12 | 30/28/40/12 | +1/0/0/0 |  |
| 2 | 12 | テレポート・レベル | 37/50/35/10 | 40/39/41/10 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/-11/+6/0 | 大 |
| 2 | 13 | 次元の扉 | 40/45/45/12 | 41/43/51/12 | +1/-2/+6/0 |  |
| 2 | 14 | 帰還の呪文 | 42/60/40/15 | 45/46/46/15 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/-14/+6/0 | 大 |
| 2 | 15 | 怪物追放 | 44/80/35/12 | 46/52/41/12 | +2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-28</b>/+6/0 | 大 |
| 3 | 16 | 位置交換のカード（段階 0） | 20/32/65/40 | 22/35/70/40 | +2/+3/+5/0 |  |
| 3 | 17 | アンデッドのカード | 習得不可 | 習得不可 |  |  |
| 3 | 18 | 爬虫類のカード（段階 0） | 23/26/35/30 | 26/26/35/30 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/0/0/0 | 大 |
| 3 | 19 | モンスターのカード（段階 0） | 25/25/35/9 | 30/25/35/9 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+5</b>/0/0/0 | 大 |
| 3 | 20 | ハウンドのカード（段階 0） | 27/30/35/35 | 30/30/35/35 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/0/0/0 | 大 |
| 3 | 21 | トランプの刃 | 40/100/40/100 | 41/91/46/100 | +1/-9/+6/0 |  |
| 3 | 22 | 人間トランプ | 45/120/45/250 | 45/130/51/250 | 0/+10/+6/0 |  |
| 3 | 23 | サイバーデーモンのカード | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 予見のカード（段階 0） | 33/35/30/50 | 30/30/30/50 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-5/0/0 | 大 |
| 4 | 25 | 知識のカード（段階 0） | 38/60/45/100 | 35/50/45/100 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-10/0/0 | 大 |
| 4 | 26 | 回復モンスター（段階 0） | 32/50/40/150 | 36/55/40/150 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+4</b>/+5/0/0 | 大 |
| 4 | 27 | ドラゴンのカード（段階 0） | 36/80/40/150 | 39/80/40/150 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/0/0/0 | 大 |
| 4 | 28 | 隕石のカード | 習得不可 | 習得不可 |  |  |
| 4 | 29 | デーモンのカード | 習得不可 | 習得不可 |  |  |
| 4 | 30 | 地獄のカード | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 古代ドラゴンのカード（段階 0） | 47/100/40/220 | 49/100/40/220 | +2/0/0/0 |  |

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/ClassMagicDefinitions.jsonc` の現行値と仮仕様の導出値の比較（仮仕様の試案から生成））。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-11-10 21:38 UTC · hengband `925e893e28` · `tools/generate-wiki.mjs`
