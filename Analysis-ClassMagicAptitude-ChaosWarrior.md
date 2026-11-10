# 混沌の戦士: 魔法の得意さの段階（仮仕様）: 現行値との差分

[← 職業魔法の得意さの段階（仮仕様）](Analysis-ClassMagicAptitude)

旧 = 現行の `ClassMagicDefinitions.jsonc`（歌・武芸・呪術は `technic_info`）の値。新 = 仮仕様の式で導いた値。値は 習得レベル/消費MP/難易度/初回経験値倍率。差分は 新 − 旧（4 値とも同じなら空欄）。「大」は大きな変化（習得レベル ±3 以上、消費MP 25% 以上かつ差 3 以上、難易度 ±10 以上のどれか）。段階は正が得意、負が不得意、0 がメイジ相当。式は [職業魔法の得意さの段階（仮仕様）](Analysis-ClassMagicAptitude) を参照。

色: 差分のうち基準を超えた値を、強くなる側（値が下がる）は<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">緑</b>、弱くなる側（値が上がる）は<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">赤</b>で示す。大きな変化の件数は、32 魔法の半分以上を<b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">濃い黄</b>、4 分の 1 以上を<b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">薄い黄</b>で示す。

| 領域 | 段階 | 魔法ごとの段階 | 魔法数 | 変わる行 | 大きな変化 |
|---|---|---|---|---|---|
| カオス | 0 | — | 32 | 27 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">16</b> |
| 悪魔 | 0 | — | 32 | 31 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">17</b> |

## 混沌の戦士・カオス（段階 0）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | マジック・ミサイル | 2/1/20/4 | 1/1/20/4 | -1/0/0/0 |  |
| 1 | 1 | トラップ/ドア破壊 | 3/2/22/4 | 1/2/22/4 | -2/0/0/0 |  |
| 1 | 2 | 閃光 | 4/3/25/4 | 2/2/25/4 | -2/-1/0/0 |  |
| 1 | 3 | 混乱の手 | 5/4/30/6 | 5/5/30/1 | 0/+1/0/-5 |  |
| 1 | 4 | 魔力炸裂 | 7/7/30/1 | 9/6/50/1 | +2/-1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+20</b>/0 | 大 |
| 1 | 5 | ファイア・ボルト | 8/7/45/5 | 13/9/45/6 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+5</b>/+2/0/+1 | 大 |
| 1 | 6 | 力の拳 | 15/9/45/6 | 14/9/45/6 | -1/0/0/0 |  |
| 1 | 7 | テレポート | 16/10/35/5 | 15/9/35/5 | -1/-1/0/0 |  |
| 2 | 8 | ワンダー | 19/12/45/7 | 17/10/25/5 | -2/-2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-20</b>/-2 | 大 |
| 2 | 9 | カオス・ボルト | 22/14/45/9 | 19/12/45/9 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-2/0/0 | 大 |
| 2 | 10 | ソニック・ブーム | 25/17/50/20 | 21/13/45/10 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-4/-5/-10 | 大 |
| 2 | 11 | 破滅の矢 | 28/18/50/11 | 23/15/50/11 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/-3/0/0 | 大 |
| 2 | 12 | ファイア・ボール | 30/20/50/12 | 25/16/50/12 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/-4/0/0 | 大 |
| 2 | 13 | テレポート・アウェイ | 33/24/60/8 | 25/18/60/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/0/0 | 大 |
| 2 | 14 | 破壊の言葉 | 36/26/80/15 | 30/20/80/15 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/-6/0/0 | 大 |
| 2 | 15 | ログルス発動 | 40/45/85/40 | 35/40/85/40 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/-5/0/0 | 大 |
| 3 | 16 | 他者変容 | 11/11/45/9 | 11/7/45/9 | 0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/0/0 | 大 |
| 3 | 17 | 連鎖稲妻 | 14/14/60/20 | 15/15/80/35 | +1/+1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+20</b>/+15 | 大 |
| 3 | 18 | 魔力封入 | 16/15/80/35 | 16/14/80/35 | 0/-1/0/0 |  |
| 3 | 19 | 原子分解 | 23/23/60/35 | 25/25/85/100 | +2/+2/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+25</b>/+65 | 大 |
| 3 | 20 | 現実変容 | 30/30/85/150 | 30/25/85/150 | 0/-5/0/0 |  |
| 3 | 21 | マジック・ロケット | 40/41/80/150 | 40/41/80/150 |  |  |
| 3 | 22 | 混沌の刃 | 45/90/80/250 | 45/90/80/250 |  |  |
| 3 | 23 | 悪魔召喚 | 47/100/80/250 | 47/100/90/250 | 0/0/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+10</b>/0 | 大 |
| 4 | 24 | 重力光線 | 23/23/66/10 | 20/20/66/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-3/0/-2 | 大 |
| 4 | 25 | 流星群 | 35/35/85/35 | 35/32/85/35 | 0/-3/0/0 |  |
| 4 | 26 | 焔の一撃 | 37/37/75/40 | 37/34/75/40 | 0/-3/0/0 |  |
| 4 | 27 | 混沌召来 | 39/40/85/100 | 39/42/85/100 | 0/+2/0/0 |  |
| 4 | 28 | 自己変容 | 42/50/85/250 | 42/50/85/250 |  |  |
| 4 | 29 | 魔力の嵐 | 45/58/85/200 | 45/58/85/200 |  |  |
| 4 | 30 | ログルスのブレス | 48/100/80/220 | 47/75/80/200 | -1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-25</b>/0/-20 | 大 |
| 4 | 31 | 虚無召来 | 49/100/85/250 | 49/100/85/250 |  |  |

## 混沌の戦士・悪魔（段階 0）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | マジック・ミサイル | 2/1/20/4 | 1/1/20/4 | -1/0/0/0 |  |
| 1 | 1 | 無生命感知 | 3/2/22/4 | 2/1/22/1 | -1/-1/0/-3 |  |
| 1 | 2 | 邪なる祝福 | 5/4/25/4 | 3/2/25/4 | -2/-2/0/0 |  |
| 1 | 3 | 耐火炎 | 6/6/30/6 | 4/5/30/4 | -2/-1/0/-2 |  |
| 1 | 4 | ファイア・ボルト | 9/7/50/6 | 7/6/40/6 | -2/-1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/0 | 大 |
| 1 | 5 | 古代の死霊召喚 | 12/10/35/5 | 9/9/35/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-1/0/0 | 大 |
| 1 | 6 | 地獄球 | 13/13/45/7 | 11/13/40/10 | -2/0/-5/+3 |  |
| 1 | 7 | 士気高揚 | 14/11/66/1 | 14/9/50/4 | 0/-2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-16</b>/+3 | 大 |
| 2 | 8 | ビジョン | 23/22/50/20 | 17/15/60/10 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+10</b>/-10 | 大 |
| 2 | 9 | 耐地獄 | 24/24/50/11 | 20/18/50/11 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/0/0 | 大 |
| 2 | 10 | プラズマ・ボルト | 28/18/50/12 | 23/15/50/12 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/-3/0/0 | 大 |
| 2 | 11 | ファイア・ボール | 30/18/45/12 | 25/13/45/12 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/0/0 | 大 |
| 2 | 12 | 炎の刃 | 33/75/90/8 | 27/75/80/30 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/+22 | 大 |
| 2 | 13 | 地獄の波動 | 35/20/65/40 | 28/18/80/100 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/-2/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+15</b>/+60 | 大 |
| 2 | 14 | 堕落 | 38/38/70/15 | 30/30/70/15 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/-8/0/0 | 大 |
| 2 | 15 | デーモン召喚 | 40/85/90/40 | 33/70/85/40 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/-15/-5/0 | 大 |
| 3 | 16 | 悪魔の目 | 15/15/45/9 | 12/12/45/9 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-3/0/0 | 大 |
| 3 | 17 | 悪魔のクローク | 18/20/60/20 | 15/20/60/20 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/0/0/0 | 大 |
| 3 | 18 | 溶岩流 | 27/27/80/35 | 25/22/65/35 | -2/-5/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-15</b>/0 | 大 |
| 3 | 19 | プラズマ球 | 35/32/80/150 | 34/30/80/100 | -1/-2/0/-50 |  |
| 3 | 20 | 悪魔変化 | 36/45/85/200 | 35/40/80/100 | -1/-5/-5/-100 |  |
| 3 | 21 | 火炎破 | 37/35/60/40 | 36/35/60/100 | -1/0/0/+60 |  |
| 3 | 22 | サキュバスの接吻 | 40/43/60/35 | 40/40/70/40 | 0/-3/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+10</b>/+5 | 大 |
| 3 | 23 | 破滅の手 | 46/90/90/250 | 46/80/80/250 | 0/-10/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/0 | 大 |
| 4 | 24 | 不滅の肉体 | 29/28/85/35 | 26/25/85/35 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-3/0/0 | 大 |
| 4 | 25 | 狂気の円環 | 36/37/80/200 | 36/35/80/200 | 0/-2/0/0 |  |
| 4 | 26 | ペット爆破 | 41/55/85/100 | 41/50/85/100 | 0/-5/0/0 |  |
| 4 | 27 | グレーターデーモン召喚 | 43/100/85/250 | 43/100/90/250 | 0/0/+5/0 |  |
| 4 | 28 | 炎の嵐 | 44/58/80/200 | 44/58/85/200 | 0/0/+5/0 |  |
| 4 | 29 | 地獄嵐 | 45/58/80/200 | 45/58/85/200 | 0/0/+5/0 |  |
| 4 | 30 | 深淵招来 | 48/90/80/200 | 47/90/80/200 | -1/0/0/0 |  |
| 4 | 31 | 魔王変化 | 49/80/85/250 | 49/80/85/250 |  |  |

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/ClassMagicDefinitions.jsonc` の現行値と仮仕様の導出値の比較（仮仕様の試案から生成））。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-11-10 21:38 UTC · hengband `925e893e28` · `tools/generate-wiki.mjs`
