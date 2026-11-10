# パラディン: 魔法の得意さの段階（仮仕様）: 現行値との差分

[← 職業魔法の得意さの段階（仮仕様）](Analysis-ClassMagicAptitude)

旧 = 現行の `ClassMagicDefinitions.jsonc`（歌・武芸・呪術は `technic_info`）の値。新 = 仮仕様の式で導いた値。値は 習得レベル/消費MP/難易度/初回経験値倍率。差分は 新 − 旧（4 値とも同じなら空欄）。「大」は大きな変化（習得レベル ±3 以上、消費MP 25% 以上かつ差 3 以上、難易度 ±10 以上のどれか）。段階は正が得意、負が不得意、0 がメイジ相当。式は [職業魔法の得意さの段階（仮仕様）](Analysis-ClassMagicAptitude) を参照。

色: 差分のうち基準を超えた値を、強くなる側（値が下がる）は<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">緑</b>、弱くなる側（値が上がる）は<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">赤</b>で示す。大きな変化の件数は、32 魔法の半分以上を<b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">濃い黄</b>、4 分の 1 以上を<b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">薄い黄</b>で示す。

| 領域 | 段階 | 魔法ごとの段階 | 魔法数 | 変わる行 | 大きな変化 |
|---|---|---|---|---|---|
| 暗黒 | -1 | — | 32 | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">23</b> |
| 破邪 | -1 | 1 魔法は +2 | 32 | 32 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">8</b> |

## パラディン・暗黒（段階 -1）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | 無生命感知 | 1/1/25/4 | 1/1/28/4 | 0/0/+3/0 |  |
| 1 | 1 | 呪殺弾 | 3/2/25/4 | 3/2/28/4 | 0/0/+3/0 |  |
| 1 | 2 | 邪悪感知 | 4/3/25/4 | 3/2/28/4 | -1/-1/+3/0 |  |
| 1 | 3 | 悪臭雲 | 6/5/27/4 | 4/3/30/3 | -2/-2/+3/-1 |  |
| 1 | 4 | 黒い眠り | 8/8/30/4 | 6/6/33/4 | -2/-2/+3/0 |  |
| 1 | 5 | 耐毒 | 10/11/75/6 | 9/12/78/6 | -1/+1/+3/0 |  |
| 1 | 6 | 恐慌 | 12/12/30/4 | 11/10/33/4 | -1/-2/+3/0 |  |
| 1 | 7 | アンデッド従属 | 15/15/40/5 | 12/12/33/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-3/-7/-1 | 大 |
| 2 | 8 | エントロピーの球 | 17/17/40/5 | 15/14/43/5 | -2/-3/+3/0 |  |
| 2 | 9 | 地獄の矢 | 19/19/30/4 | 16/14/33/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/+3/0 | 大 |
| 2 | 10 | 殺戮雲 | 23/23/50/10 | 21/17/53/10 | -2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/+3/0 | 大 |
| 2 | 11 | モンスター消滅 | 35/35/60/30 | 28/24/63/30 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/+3/0 | 大 |
| 2 | 12 | 毒の刃 | 38/75/90/16 | 34/86/83/30 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/+11/-7/+14 | 大 |
| 2 | 13 | 吸血の矢 | 46/40/80/70 | 35/35/63/16 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/-5/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-17</b>/-54 | 大 |
| 2 | 14 | 反魂の術 | 45/38/70/50 | 39/40/83/70 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/+2/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+13</b>/+20 | 大 |
| 2 | 15 | 抹殺 | 47/35/95/100 | 42/35/98/25 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/0/+3/-75 | 大 |
| 3 | 16 | 狂戦士化 | 15/20/80/180 | 12/23/83/180 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/+3/+3/0 | 大 |
| 3 | 17 | 悪霊召喚 | 15/20/80/30 | 12/17/83/30 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-3/+3/0 | 大 |
| 3 | 18 | 暗黒の矢 | 18/20/30/15 | 14/13/33/15 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/+3/0 | 大 |
| 3 | 19 | 狂乱戦士 | 38/53/80/150 | 34/29/78/50 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-24</b>/-2/-100 | 大 |
| 3 | 20 | 吸血の刃 | 40/100/60/16 | 37/104/73/90 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/+4/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+13</b>/+74 | 大 |
| 3 | 21 | 吸血の連矢 | 42/40/70/100 | 39/40/63/125 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/0/-7/+25 | 大 |
| 3 | 22 | 死の言魂 | 44/40/60/125 | 41/40/73/40 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/0/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+13</b>/-85 | 大 |
| 3 | 23 | 暗黒の嵐 | 48/50/80/200 | 42/46/73/200 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/-4/-7/0 | 大 |
| 4 | 24 | 死の光線 | 30/35/75/50 | 24/23/78/50 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/+3/0 | 大 |
| 4 | 25 | 死者召喚 | 36/85/90/200 | 29/76/98/250 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/-9/+8/+50 | 大 |
| 4 | 26 | 死者の秘伝 | 38/45/95/250 | 34/46/98/250 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/+1/+3/0 | 大 |
| 4 | 27 | 吸血鬼変化 | 45/45/70/40 | 38/46/83/100 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/+1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+13</b>/+60 | 大 |
| 4 | 28 | 経験値復活 | 47/52/75/150 | 44/58/78/150 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/+6/+3/0 | 大 |
| 4 | 29 | 周辺抹殺 | 48/75/85/100 | 45/86/83/100 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/+11/-2/0 | 大 |
| 4 | 30 | 地獄の劫火 | 50/115/95/250 | 46/109/93/250 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-6/-2/0 | 大 |
| 4 | 31 | 幽体化 | 50/111/95/250 | 48/115/93/250 | -2/+4/-2/0 |  |

## パラディン・破邪（段階 -1）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | 光のしずく | 1/1/20/4 | 1/1/23/4 | 0/0/+3/0 |  |
| 1 | 1 | 邪悪存在感知 | 3/1/30/4 | 3/1/18/4 | 0/0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/0 | 大 |
| 1 | 2 | 開かれた道 | 8/8/33/4 | 8/6/36/4 | 0/-2/+3/0 |  |
| 1 | 3 | 耐光耐暗 | 10/11/75/4 | 9/12/78/4 | -1/+1/+3/0 |  |
| 1 | 4 | 懲罰 | 12/14/55/6 | 10/7/43/6 | -2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/0 | 大 |
| 1 | 5 | 入口 | 13/12/50/2 | 11/8/33/2 | -2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-17</b>/0 | 大 |
| 1 | 6 | 身体浄化 | 17/12/55/4 | 18/13/58/4 | +1/+1/+3/0 |  |
| 1 | 7 | 解呪 | 27/25/80/5 | 27/23/73/5 | 0/-2/-7/0 |  |
| 2 | 8 | 士気高揚 | 10/10/66/8 | 11/10/53/8 | +1/0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-13</b>/0 | 大 |
| 2 | 9 | 邪悪飛ばし | 18/18/50/8 | 19/17/58/8 | +1/-1/+8/0 |  |
| 2 | 10 | 聖なる光球 | 22/19/55/4 | 20/16/53/4 | -2/-3/-2/0 |  |
| 2 | 11 | 啓明（段階 +2） | 11/11/50/8 | 11/11/54/8 | 0/0/+4/0 |  |
| 2 | 12 | 対邪悪結界 | 34/28/65/10 | 33/26/63/10 | -1/-2/-2/0 |  |
| 2 | 13 | 呪い退散 | 35/45/80/10 | 34/40/83/10 | -1/-5/+3/0 |  |
| 2 | 14 | 太陽の槍 | 39/40/75/15 | 35/35/73/15 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-5/-2/0 | 大 |
| 2 | 15 | 聖なる御言葉 | 40/40/85/20 | 42/40/88/20 | +2/0/+3/0 |  |
| 3 | 16 | 聖なるオーラ | 25/21/65/70 | 25/18/63/70 | 0/-3/-2/0 |  |
| 3 | 17 | 悪魔祓い | 34/60/80/50 | 34/63/83/50 | 0/+3/+3/0 |  |
| 3 | 18 | 聖なる刃 | 38/80/95/100 | 37/86/98/100 | -1/+6/+3/0 |  |
| 3 | 19 | 熾天使の抱擁 | 38/55/80/70 | 38/46/83/70 | 0/-9/+3/0 |  |
| 3 | 20 | 裁きの雷 | 41/40/60/50 | 39/40/63/50 | -2/0/+3/0 |  |
| 3 | 21 | 太陽降下 | 46/55/80/200 | 42/52/73/200 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-3/-7/0 | 大 |
| 3 | 22 | 魔力消去 | 47/45/70/250 | 42/46/73/250 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/+1/+3/0 | 大 |
| 3 | 23 | 天使召喚 | 48/111/85/250 | 46/115/93/250 | -2/+4/+8/0 |  |
| 4 | 24 | 邪悪追放 | 36/33/75/100 | 35/37/78/100 | -1/+4/+3/0 |  |
| 4 | 25 | ハルマゲドン | 42/40/80/150 | 39/25/83/150 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-15</b>/+3/0 | 大 |
| 4 | 26 | 目には目を | 44/50/80/150 | 42/46/83/150 | -2/-4/+3/0 |  |
| 4 | 27 | 黒の防御円 | 45/60/85/200 | 43/58/88/200 | -2/-2/+3/0 |  |
| 4 | 28 | 神の怒り | 47/80/85/200 | 45/75/93/200 | -2/-5/+8/0 |  |
| 4 | 29 | 神雷 | 47/60/85/250 | 46/67/88/250 | -1/+7/+3/0 |  |
| 4 | 30 | 神威 | 48/100/90/200 | 47/104/93/200 | -1/+4/+3/0 |  |
| 4 | 31 | 神性変異 | 50/100/90/250 | 49/92/88/250 | -1/-8/-2/0 |  |

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/ClassMagicDefinitions.jsonc` の現行値と仮仕様の導出値の比較（仮仕様の試案から生成））。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-11-10 21:38 UTC · hengband `925e893e28` · `tools/generate-wiki.mjs`
