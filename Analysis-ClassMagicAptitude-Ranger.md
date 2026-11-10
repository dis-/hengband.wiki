# レンジャー: 魔法の得意さの段階（仮仕様）: 現行値との差分

[← 職業魔法の得意さの段階（仮仕様）](Analysis-ClassMagicAptitude)

旧 = 現行の `ClassMagicDefinitions.jsonc`（歌・武芸・呪術は `technic_info`）の値。新 = 仮仕様の式で導いた値。値は 習得レベル/消費MP/難易度/初回経験値倍率。差分は 新 − 旧（4 値とも同じなら空欄）。「大」は大きな変化（習得レベル ±3 以上、消費MP 25% 以上かつ差 3 以上、難易度 ±10 以上のどれか）。段階は正が得意、負が不得意、0 がメイジ相当。式は [職業魔法の得意さの段階（仮仕様）](Analysis-ClassMagicAptitude) を参照。

色: 差分のうち基準を超えた値を、強くなる側（値が下がる）は<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">緑</b>、弱くなる側（値が上がる）は<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">赤</b>で示す。大きな変化の件数は、32 魔法の半分以上を<b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">濃い黄</b>、4 分の 1 以上を<b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">薄い黄</b>で示す。

| 領域 | 段階 | 魔法ごとの段階 | 魔法数 | 変わる行 | 大きな変化 |
|---|---|---|---|---|---|
| 仙術 | -3 | — | 32 | 30 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">19</b> |
| 自然 | -1 | — | 32 | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">18</b> |
| カオス | -3 | — | 32 | 28 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">20</b> |
| 暗黒 | -3 | — | 32 | 26 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">22</b> |
| トランプ | -3 | — | 32 | 27 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">16</b> |
| 秘術 | 0 | — | 32 | 31 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">25</b> |
| 悪魔 | -3 | — | 32 | 26 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">12</b> |

## レンジャー・仙術（段階 -3）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | モンスター感知 | 3/2/35/2 | 2/1/32/4 | -1/-1/-3/+2 |  |
| 1 | 1 | ショート・テレポート | 3/3/35/2 | 2/3/33/4 | -1/0/-2/+2 |  |
| 1 | 2 | 罠と扉感知 | 5/4/40/2 | 6/4/34/1 | +1/0/-6/-1 |  |
| 1 | 3 | ライト・エリア | 7/4/40/2 | 6/4/39/1 | -1/0/-1/-1 |  |
| 1 | 4 | パニック・モンスター | 9/6/40/2 | 7/6/39/1 | -2/0/-1/-1 |  |
| 1 | 5 | テレポート | 11/8/45/2 | 9/7/44/5 | -2/-1/-1/+3 |  |
| 1 | 6 | スリープ・モンスター | 13/8/40/3 | 11/7/39/4 | -2/-1/-1/+1 |  |
| 1 | 7 | 魔力充填 | 17/17/90/4 | 12/10/84/9 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/-6/+5 | 大 |
| 2 | 8 | 魔法の地図 | 20/19/85/4 | 16/10/84/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/-1/+4 | 大 |
| 2 | 9 | 鑑定 | 23/25/90/3 | 17/10/84/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-15</b>/-6/+5 | 大 |
| 2 | 10 | スロウ・モンスター | 25/25/60/3 | 19/10/84/7 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-15</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+24</b>/+4 | 大 |
| 2 | 11 | 周辺スリープ | 27/25/85/3 | 22/10/59/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-15</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-26</b>/+3 | 大 |
| 2 | 12 | テレポート・モンスター | 31/27/70/3 | 28/17/69/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/-1/+5 | 大 |
| 2 | 13 | スピード | 34/35/70/4 | 33/17/69/8 | -1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-18</b>/-1/+4 | 大 |
| 2 | 14 | 真・感知 | 38/37/70/8 | 39/29/79/15 | +1/-8/+9/+7 |  |
| 2 | 15 | 真・鑑定 | 42/40/90/10 | 43/44/84/20 | +1/+4/-6/+10 |  |
| 3 | 16 | 物体と財宝感知 | 15/7/75/20 | 6/4/34/15 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-41</b>/-5 | 大 |
| 3 | 17 | チャーム・モンスター | 17/17/70/25 | 17/15/89/40 | 0/-2/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+19</b>/+15 | 大 |
| 3 | 18 | 精神感知 | 19/25/65/20 | 23/15/69/25 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/+4/+5 | 大 |
| 3 | 19 | 街移動 | 22/40/70/40 | 28/44/79/40 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+6</b>/+4/+9/0 | 大 |
| 3 | 20 | 自己分析 | 23/25/60/20 | 31/26/94/50 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+8</b>/+1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+34</b>/+30 | 大 |
| 3 | 21 | テレポート・レベル | 27/27/60/15 | 31/26/69/25 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+4</b>/-1/+9/+10 | 大 |
| 3 | 22 | 帰還の呪文 | 35/35/75/13 | 36/36/84/19 | +1/+1/+9/+6 |  |
| 3 | 23 | 次元の扉 | 47/50/80/100 | 47/58/89/100 | 0/+8/+9/0 |  |
| 4 | 24 | 調査 | 20/20/45/5 | 17/15/49/20 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/+4/+15 | 大 |
| 4 | 25 | 爆発のルーン | 26/40/80/60 | 31/29/89/100 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/+9/+40 | 大 |
| 4 | 26 | 念動力 | 27/27/70/50 | 36/36/84/70 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+9</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+9</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+14</b>/+20 | 大 |
| 4 | 27 | 千里眼 | 40/40/95/120 | 41/58/89/120 | +1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+18</b>/-6/0 | 大 |
| 4 | 28 | 魅了の視線 | 45/50/80/100 | 43/51/69/100 | -2/+1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/0 | 大 |
| 4 | 29 | 錬金術 | 50/50/90/175 | 48/73/99/175 | -2/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+23</b>/+9/0 | 大 |
| 4 | 30 | 怪物追放 | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 無傷の球 | 習得不可 | 習得不可 |  |  |

## レンジャー・自然（段階 -1）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | モンスター感知 | 3/1/35/2 | 1/1/26/4 | -2/0/-9/+2 |  |
| 1 | 1 | 稲妻 | 4/3/40/2 | 4/3/28/3 | 0/0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/+1 | 大 |
| 1 | 2 | 罠と扉感知 | 4/4/40/3 | 4/3/28/1 | 0/-1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/-2 | 大 |
| 1 | 3 | 食糧生成 | 5/7/55/2 | 5/5/38/4 | 0/-2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-17</b>/+2 | 大 |
| 1 | 4 | 日の光 | 6/7/50/3 | 5/5/53/5 | -1/-2/+3/+2 |  |
| 1 | 5 | 動物習し | 7/7/50/3 | 5/6/53/5 | -2/-1/+3/+2 |  |
| 1 | 6 | 環境への耐性 | 8/7/50/3 | 6/6/53/5 | -2/-1/+3/+2 |  |
| 1 | 7 | 傷と毒治療 | 9/7/45/3 | 6/6/38/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-1/-7/+1 | 大 |
| 2 | 8 | 岩石溶解 | 9/7/80/4 | 6/6/43/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-37</b>/+2 | 大 |
| 2 | 9 | アイス・ボルト | 10/7/40/3 | 6/6/33/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-1/-7/+3 | 大 |
| 2 | 10 | 自然の覚醒 | 11/9/40/4 | 9/7/48/6 | -2/-2/+8/+2 |  |
| 2 | 11 | ファイア・ボルト | 12/9/55/4 | 9/7/43/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/+2 | 大 |
| 2 | 12 | 太陽光線 | 14/9/55/4 | 11/7/33/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-22</b>/+1 | 大 |
| 2 | 13 | 足かせ | 18/20/65/8 | 23/14/58/8 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/-7/0 | 大 |
| 2 | 14 | 動物召喚 | 23/23/65/10 | 29/29/93/50 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+6</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+6</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+28</b>/+40 | 大 |
| 2 | 15 | 薬草治療 | 40/60/90/50 | 42/69/93/50 | +2/+9/+3/0 |  |
| 3 | 16 | 階段生成 | 12/12/50/25 | 11/14/43/44 | -1/+2/-7/+19 |  |
| 3 | 17 | 肌石化 | 14/15/70/60 | 12/14/78/120 | -2/-1/+8/+60 |  |
| 3 | 18 | 真・耐性 | 20/30/85/70 | 18/23/88/60 | -2/-7/+3/-10 |  |
| 3 | 19 | 森林創造 | 22/24/80/30 | 24/25/83/40 | +2/+1/+3/+10 |  |
| 3 | 20 | 動物友和 | 35/30/80/75 | 34/35/93/100 | -1/+5/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+13</b>/+25 | 大 |
| 3 | 21 | 試金石 | 38/40/90/200 | 40/46/93/200 | +2/+6/+3/0 |  |
| 3 | 22 | 石の壁 | 40/55/90/250 | 41/52/78/200 | +1/-3/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/-50 | 大 |
| 3 | 23 | 腐食防止 | 42/80/90/250 | 42/104/93/250 | 0/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+24</b>/+3/0 | 大 |
| 4 | 24 | 地震 | 25/28/60/150 | 24/21/63/25 | -1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/+3/-125 | 大 |
| 4 | 25 | カマイタチ | 26/26/60/100 | 27/26/83/50 | +1/0/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+23</b>/-50 | 大 |
| 4 | 26 | ブリザード | 30/27/75/35 | 29/29/78/29 | -1/+2/+3/-6 |  |
| 4 | 27 | 稲妻嵐 | 32/29/75/35 | 34/31/78/35 | +2/+2/+3/0 |  |
| 4 | 28 | 渦潮 | 36/33/75/45 | 38/35/88/65 | +2/+2/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+13</b>/+20 | 大 |
| 4 | 29 | 陽光召喚 | 40/35/75/100 | 40/40/93/100 | 0/+5/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+18</b>/0 | 大 |
| 4 | 30 | 精霊の刃 | 41/80/95/250 | 42/104/98/250 | +1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+24</b>/+3/0 | 大 |
| 4 | 31 | 自然の脅威 | 42/80/75/150 | 42/86/68/150 | 0/+6/-7/0 |  |

## レンジャー・カオス（段階 -3）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | マジック・ミサイル | 3/1/20/1 | 2/1/29/4 | -1/0/+9/+3 |  |
| 1 | 1 | トラップ/ドア破壊 | 3/3/35/2 | 2/3/31/4 | -1/0/-4/+2 |  |
| 1 | 2 | 閃光 | 5/3/35/2 | 4/3/34/4 | -1/0/-1/+2 |  |
| 1 | 3 | 混乱の手 | 7/5/45/2 | 9/7/39/1 | +2/+2/-6/-1 |  |
| 1 | 4 | 魔力炸裂 | 14/12/40/2 | 16/9/59/1 | +2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+19</b>/-1 | 大 |
| 1 | 5 | ファイア・ボルト | 20/16/50/6 | 22/13/54/6 | +2/-3/+4/0 |  |
| 1 | 6 | 力の拳 | 25/21/60/3 | 23/13/54/6 | -2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/-6/+3 | 大 |
| 1 | 7 | テレポート | 25/22/60/3 | 24/13/44/5 | -1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-16</b>/+2 | 大 |
| 2 | 8 | ワンダー | 27/23/60/5 | 27/15/34/5 | 0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-26</b>/0 | 大 |
| 2 | 9 | カオス・ボルト | 30/25/60/8 | 30/17/54/9 | 0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/-6/+1 | 大 |
| 2 | 10 | ソニック・ブーム | 33/30/70/13 | 32/19/54/10 | -1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-16</b>/-3 | 大 |
| 2 | 11 | 破滅の矢 | 35/31/70/10 | 34/22/59/11 | -1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/+1 | 大 |
| 2 | 12 | ファイア・ボール | 37/35/75/15 | 36/23/59/12 | -1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-16</b>/-3 | 大 |
| 2 | 13 | テレポート・アウェイ | 39/29/65/5 | 36/26/69/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-3/+4/+3 | 大 |
| 2 | 14 | 破壊の言葉 | 43/30/95/15 | 41/29/89/15 | -2/-1/-6/0 |  |
| 2 | 15 | ログルス発動 | 48/50/85/30 | 44/58/94/40 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/+8/+9/+10 | 大 |
| 3 | 16 | 他者変容 | 22/20/60/30 | 19/10/54/9 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/-6/-21 | 大 |
| 3 | 17 | 連鎖稲妻 | 25/25/70/20 | 24/22/89/35 | -1/-3/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+19</b>/+15 | 大 |
| 3 | 18 | 魔力封入 | 28/25/80/45 | 26/20/89/35 | -2/-5/+9/-10 |  |
| 3 | 19 | 原子分解 | 35/32/70/35 | 36/36/94/100 | +1/+4/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+24</b>/+65 | 大 |
| 3 | 20 | 現実変容 | 38/35/85/150 | 41/36/94/150 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/+1/+9/0 | 大 |
| 3 | 21 | マジック・ロケット | 50/50/90/150 | 47/59/89/150 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/+9/-1/0 | 大 |
| 3 | 22 | 混沌の刃 | 48/100/90/250 | 49/131/89/250 | +1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+31</b>/-1/0 | 大 |
| 3 | 23 | 悪魔召喚 | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 重力光線 | 33/33/66/8 | 31/29/75/8 | -2/-4/+9/0 |  |
| 4 | 25 | 流星群 | 40/45/85/35 | 44/46/94/35 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+4</b>/+1/+9/0 | 大 |
| 4 | 26 | 焔の一撃 | 42/42/75/42 | 46/49/84/40 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+4</b>/+7/+9/-2 | 大 |
| 4 | 27 | 混沌召来 | 48/48/85/100 | 47/61/94/100 | -1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+13</b>/+9/0 | 大 |
| 4 | 28 | 自己変容 | 42/75/95/250 | 48/73/94/250 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+6</b>/-2/-1/0 | 大 |
| 4 | 29 | 魔力の嵐 | 習得不可 | 習得不可 |  |  |
| 4 | 30 | ログルスのブレス | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 虚無召来 | 習得不可 | 習得不可 |  |  |

## レンジャー・暗黒（段階 -3）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | 無生命感知 | 5/2/40/3 | 2/1/34/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-1/-6/+1 | 大 |
| 1 | 1 | 呪殺弾 | 5/3/40/3 | 4/3/34/4 | -1/0/-6/+1 |  |
| 1 | 2 | 邪悪感知 | 7/4/50/3 | 4/3/34/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-16</b>/+1 | 大 |
| 1 | 3 | 悪臭雲 | 9/5/40/3 | 6/4/36/3 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-1/-4/0 | 大 |
| 1 | 4 | 黒い眠り | 11/8/40/3 | 9/7/39/4 | -2/-1/-1/+1 |  |
| 1 | 5 | 耐毒 | 17/25/75/4 | 12/15/84/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/+9/+2 | 大 |
| 1 | 6 | 恐慌 | 19/19/50/3 | 16/13/39/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/+1 | 大 |
| 1 | 7 | アンデッド従属 | 22/22/50/3 | 17/15/39/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/+1 | 大 |
| 2 | 8 | エントロピーの球 | 24/24/55/3 | 20/17/49/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/-6/+2 | 大 |
| 2 | 9 | 地獄の矢 | 26/26/50/3 | 22/17/39/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/+1 | 大 |
| 2 | 10 | 殺戮雲 | 28/28/75/4 | 28/22/59/10 | 0/-6/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-16</b>/+6 | 大 |
| 2 | 11 | モンスター消滅 | 34/35/85/10 | 35/30/69/30 | +1/-5/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-16</b>/+20 | 大 |
| 2 | 12 | 毒の刃 | 42/85/80/5 | 41/109/89/30 | -1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+24</b>/+9/+25 | 大 |
| 2 | 13 | 吸血の矢 | 43/50/90/75 | 42/44/69/16 | -1/-6/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-21</b>/-59 | 大 |
| 2 | 14 | 反魂の術 | 44/39/76/50 | 45/51/89/70 | +1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+12</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+13</b>/+20 | 大 |
| 2 | 15 | 抹殺 | 習得不可 | 習得不可 |  |  |
| 3 | 16 | 狂戦士化 | 25/30/80/125 | 17/29/89/180 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/-1/+9/+55 | 大 |
| 3 | 17 | 悪霊召喚 | 25/25/80/100 | 17/22/89/30 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/-3/+9/-70 | 大 |
| 3 | 18 | 暗黒の矢 | 27/27/40/40 | 19/16/39/15 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/-1/-25 | 大 |
| 3 | 19 | 狂乱戦士 | 41/60/80/150 | 41/36/84/50 | 0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-24</b>/+4/-100 | 大 |
| 3 | 20 | 吸血の刃 | 45/100/90/9 | 44/131/79/90 | -1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+31</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/+81 | 大 |
| 3 | 21 | 吸血の連矢 | 45/50/60/100 | 45/51/69/125 | 0/+1/+9/+25 |  |
| 3 | 22 | 死の言魂 | 47/45/80/100 | 46/51/79/40 | -1/+6/-1/-60 |  |
| 3 | 23 | 暗黒の嵐 | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 死の光線 | 35/35/75/50 | 31/29/84/50 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-6/+9/0 | 大 |
| 4 | 25 | 死者召喚 | 38/90/80/100 | 36/96/100/250 | -2/+6/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+20</b>/+150 | 大 |
| 4 | 26 | 死者の秘伝 | 40/45/95/200 | 41/58/100/250 | +1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+13</b>/+5/+50 | 大 |
| 4 | 27 | 吸血鬼変化 | 48/50/30/75 | 44/58/89/100 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/+8/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+59</b>/+25 | 大 |
| 4 | 28 | 経験値復活 | 習得不可 | 習得不可 |  |  |
| 4 | 29 | 周辺抹殺 | 習得不可 | 習得不可 |  |  |
| 4 | 30 | 地獄の劫火 | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 幽体化 | 習得不可 | 習得不可 |  |  |

## レンジャー・トランプ（段階 -3）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | ショート・テレポート | 3/1/25/3 | 2/1/34/3 | -1/0/+9/0 |  |
| 1 | 1 | 蜘蛛のカード | 6/6/25/4 | 6/4/34/4 | 0/-2/+9/0 |  |
| 1 | 2 | シャッフル | 9/7/37/8 | 9/7/46/8 | 0/0/+9/0 |  |
| 1 | 3 | フロア・リセット | 10/8/40/8 | 11/9/49/8 | +1/+1/+9/0 |  |
| 1 | 4 | テレポート | 13/10/20/4 | 12/10/29/4 | -1/0/+9/0 |  |
| 1 | 5 | 感知のカード | 17/17/30/6 | 19/17/39/6 | +2/0/+9/0 |  |
| 1 | 6 | テレポート・モンスター | 20/20/30/5 | 23/22/39/5 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/+2/+9/0 | 大 |
| 1 | 7 | 動物のカード | 23/22/30/8 | 28/29/39/8 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+5</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+7</b>/+9/0 | 大 |
| 2 | 8 | 移動のカード | 24/22/40/8 | 31/29/49/8 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+7</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+7</b>/+9/0 | 大 |
| 2 | 9 | カミカゼのカード | 27/23/35/9 | 34/29/44/9 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+7</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+6</b>/+9/0 | 大 |
| 2 | 10 | 幻霊召喚 | 30/26/30/8 | 36/35/39/8 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+6</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+9</b>/+9/0 | 大 |
| 2 | 11 | スピード・モンスター | 35/33/40/12 | 41/41/49/12 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+6</b>/+8/+9/0 | 大 |
| 2 | 12 | テレポート・レベル | 39/38/35/10 | 43/44/44/10 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+4</b>/+6/+9/0 | 大 |
| 2 | 13 | 次元の扉 | 42/40/45/12 | 44/48/54/12 | +2/+8/+9/0 |  |
| 2 | 14 | 帰還の呪文 | 45/42/40/15 | 47/51/49/15 | +2/+9/+9/0 |  |
| 2 | 15 | 怪物追放 | 習得不可 | 習得不可 |  |  |
| 3 | 16 | 位置交換のカード | 25/40/70/40 | 33/51/79/40 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+8</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+11</b>/+9/0 | 大 |
| 3 | 17 | アンデッドのカード | 28/26/35/25 | 35/35/44/25 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+7</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+9</b>/+9/0 | 大 |
| 3 | 18 | 爬虫類のカード | 31/30/35/30 | 37/38/44/30 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+6</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+8</b>/+9/0 | 大 |
| 3 | 19 | モンスターのカード | 36/32/35/9 | 41/36/44/9 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+5</b>/+4/+9/0 | 大 |
| 3 | 20 | ハウンドのカード | 36/33/35/35 | 41/44/44/35 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+5</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+11</b>/+9/0 | 大 |
| 3 | 21 | トランプの刃 | 41/80/40/100 | 44/102/49/100 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+22</b>/+9/0 | 大 |
| 3 | 22 | 人間トランプ | 44/120/45/250 | 47/145/54/250 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/+25/+9/0 | 大 |
| 3 | 23 | サイバーデーモンのカード | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 予見のカード | 35/33/30/50 | 41/44/39/50 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+6</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+11</b>/+9/0 | 大 |
| 4 | 25 | 知識のカード | 40/65/45/100 | 44/73/54/100 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+4</b>/+8/+9/0 | 大 |
| 4 | 26 | 回復モンスター | 44/65/45/100 | 45/80/49/150 | +1/+15/+4/+50 |  |
| 4 | 27 | ドラゴンのカード | 48/95/40/150 | 47/116/49/150 | -1/+21/+9/0 |  |
| 4 | 28 | 隕石のカード | 46/60/70/100 | 48/65/79/100 | +2/+5/+9/0 |  |
| 4 | 29 | デーモンのカード | 習得不可 | 習得不可 |  |  |
| 4 | 30 | 地獄のカード | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 古代ドラゴンのカード | 習得不可 | 習得不可 |  |  |

## レンジャー・秘術（段階 0）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | 電撃 | 3/2/20/4 | 1/1/20/4 | -2/-1/0/0 |  |
| 1 | 1 | 魔法の施錠 | 3/2/33/5 | 1/1/33/5 | -2/-1/0/0 |  |
| 1 | 2 | 透明体感知 | 4/3/33/4 | 1/1/33/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-2/0/0 | 大 |
| 1 | 3 | モンスター感知 | 4/3/33/5 | 2/1/33/5 | -2/-2/0/0 |  |
| 1 | 4 | ショート・テレポート | 5/4/33/5 | 2/2/33/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-2/0/0 | 大 |
| 1 | 5 | ライト・エリア | 6/6/40/6 | 4/4/40/6 | -2/-2/0/0 |  |
| 1 | 6 | 罠と扉 破壊 | 7/7/33/7 | 5/5/33/7 | -2/-2/0/0 |  |
| 1 | 7 | 軽傷の治癒 | 8/8/44/5 | 6/5/44/5 | -2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/0/0 | 大 |
| 2 | 8 | 罠と扉 感知 | 9/9/40/7 | 7/6/40/7 | -2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/0/0 | 大 |
| 2 | 9 | 燃素 | 10/10/60/7 | 8/8/60/7 | -2/-2/0/0 |  |
| 2 | 10 | 財宝感知 | 11/11/50/6 | 9/8/50/6 | -2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/0/0 | 大 |
| 2 | 11 | 魔法 感知 | 12/12/50/6 | 9/9/50/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/0/0 | 大 |
| 2 | 12 | アイテム感知 | 14/13/50/6 | 9/9/50/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/0/0 | 大 |
| 2 | 13 | 解毒 | 15/14/50/6 | 11/10/50/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/0/0 | 大 |
| 2 | 14 | 耐冷 | 16/15/50/5 | 12/12/50/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-3/0/0 | 大 |
| 2 | 15 | 耐火 | 17/16/50/5 | 13/12/50/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/0/0 | 大 |
| 3 | 16 | 耐電 | 18/17/50/5 | 14/12/50/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/0/0 | 大 |
| 3 | 17 | 耐酸 | 19/18/50/5 | 15/12/50/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/0/0 | 大 |
| 3 | 18 | 重傷の治癒 | 20/19/33/6 | 16/14/33/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/0/0 | 大 |
| 3 | 19 | テレポート | 22/20/50/8 | 18/15/50/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/0/0 | 大 |
| 3 | 20 | 鑑定 | 25/29/60/25 | 20/20/60/25 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/0/0 | 大 |
| 3 | 21 | 岩石溶解 | 27/26/60/9 | 22/16/60/9 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/0/0 | 大 |
| 3 | 22 | 閃光 | 29/27/60/9 | 25/18/60/9 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/0/0 | 大 |
| 3 | 23 | 空腹充足 | 33/30/70/12 | 28/20/70/12 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/0/0 | 大 |
| 4 | 24 | 透明視認 | 35/33/60/13 | 28/20/60/13 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-13</b>/0/0 | 大 |
| 4 | 25 | エレメンタル召喚 | 38/36/80/40 | 31/25/70/30 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/-10 | 大 |
| 4 | 26 | テレポート・レベル | 42/38/80/25 | 35/35/80/25 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/-3/0/0 | 大 |
| 4 | 27 | テレポート・モンスター | 46/40/70/25 | 40/30/70/25 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/0/0 | 大 |
| 4 | 28 | 元素の球 | 47/42/66/30 | 41/30/66/30 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/0/0 | 大 |
| 4 | 29 | 全感知 | 48/44/80/40 | 42/30/80/40 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/0/0 | 大 |
| 4 | 30 | 帰還の呪文 | 49/65/70/50 | 45/50/70/50 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-15/0/0 | 大 |
| 4 | 31 | 千里眼 | 習得不可 | 習得不可 |  |  |

## レンジャー・悪魔（段階 -3）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | マジック・ミサイル | 3/1/20/1 | 2/1/29/4 | -1/0/+9/+3 |  |
| 1 | 1 | 無生命感知 | 4/3/35/2 | 4/1/31/1 | 0/-2/-4/-1 |  |
| 1 | 2 | 邪なる祝福 | 6/4/35/2 | 6/3/34/4 | 0/-1/-1/+2 |  |
| 1 | 3 | 耐火炎 | 7/8/45/2 | 7/7/39/4 | 0/-1/-6/+2 |  |
| 1 | 4 | ファイア・ボルト | 13/10/60/3 | 12/9/49/6 | -1/-1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/+3 | 大 |
| 1 | 5 | 古代の死霊召喚 | 17/15/60/3 | 16/13/44/5 | -1/-2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-16</b>/+2 | 大 |
| 1 | 6 | 地獄球 | 21/25/60/5 | 19/19/49/10 | -2/-6/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/+5 | 大 |
| 1 | 7 | 士気高揚 | 24/14/66/2 | 23/13/59/4 | -1/-1/-7/+2 |  |
| 2 | 8 | ビジョン | 29/26/70/13 | 27/22/69/10 | -2/-4/-1/-3 |  |
| 2 | 9 | 耐地獄 | 32/30/70/10 | 31/26/59/11 | -1/-4/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/+1 | 大 |
| 2 | 10 | プラズマ・ボルト | 35/31/75/15 | 34/22/59/12 | -1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-16</b>/-3 | 大 |
| 2 | 11 | ファイア・ボール | 37/31/70/15 | 36/19/54/12 | -1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-16</b>/-3 | 大 |
| 2 | 12 | 炎の刃 | 38/80/95/20 | 38/109/89/30 | 0/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+29</b>/-6/+10 | 大 |
| 2 | 13 | 地獄の波動 | 41/25/70/35 | 39/26/89/100 | -2/+1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+19</b>/+65 | 大 |
| 2 | 14 | 堕落 | 44/60/80/15 | 41/44/79/15 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-16</b>/-1/0 | 大 |
| 2 | 15 | デーモン召喚 | 47/100/90/30 | 43/102/94/40 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/+2/+4/+10 | 大 |
| 3 | 16 | 悪魔の目 | 18/18/60/30 | 20/17/54/9 | +2/-1/-6/-21 |  |
| 3 | 17 | 悪魔のクローク | 22/25/70/20 | 24/29/69/20 | +2/+4/-1/0 |  |
| 3 | 18 | 溶岩流 | 37/38/80/45 | 36/32/74/35 | -1/-6/-6/-10 |  |
| 3 | 19 | プラズマ球 | 40/42/80/150 | 44/44/89/100 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+4</b>/+2/+9/-50 | 大 |
| 3 | 20 | 悪魔変化 | 41/60/80/150 | 44/58/89/100 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/-2/+9/-50 | 大 |
| 3 | 21 | 火炎破 | 45/50/60/35 | 45/51/69/100 | 0/+1/+9/+65 |  |
| 3 | 22 | サキュバスの接吻 | 48/48/80/42 | 47/58/79/40 | -1/+10/-1/-2 |  |
| 3 | 23 | 破滅の手 | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 不滅の肉体 | 35/35/85/35 | 37/36/94/35 | +2/+1/+9/0 |  |
| 4 | 25 | 狂気の円環 | 45/55/85/200 | 45/51/89/200 | 0/-4/+4/0 |  |
| 4 | 26 | ペット爆破 | 50/70/85/100 | 48/73/94/100 | -2/+3/+9/0 |  |
| 4 | 27 | グレーターデーモン召喚 | 習得不可 | 習得不可 |  |  |
| 4 | 28 | 炎の嵐 | 習得不可 | 習得不可 |  |  |
| 4 | 29 | 地獄嵐 | 習得不可 | 習得不可 |  |  |
| 4 | 30 | 深淵招来 | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 魔王変化 | 習得不可 | 習得不可 |  |  |

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/ClassMagicDefinitions.jsonc` の現行値と仮仕様の導出値の比較（仮仕様の試案から生成））。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-11-10 21:38 UTC · hengband `925e893e28` · `tools/generate-wiki.mjs`
