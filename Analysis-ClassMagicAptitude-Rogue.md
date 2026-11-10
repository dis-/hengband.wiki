# 盗賊: 魔法の得意さの段階（仮仕様）: 現行値との差分

[← 職業魔法の得意さの段階（仮仕様）](Analysis-ClassMagicAptitude)

旧 = 現行の `ClassMagicDefinitions.jsonc`（歌・武芸・呪術は `technic_info`）の値。新 = 仮仕様の式で導いた値。値は 習得レベル/消費MP/難易度/初回経験値倍率。差分は 新 − 旧（4 値とも同じなら空欄）。「大」は大きな変化（習得レベル ±3 以上、消費MP 25% 以上かつ差 3 以上、難易度 ±10 以上のどれか）。段階は正が得意、負が不得意、0 がメイジ相当。式は [職業魔法の得意さの段階（仮仕様）](Analysis-ClassMagicAptitude) を参照。

色: 差分のうち基準を超えた値を、強くなる側（値が下がる）は<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">緑</b>、弱くなる側（値が上がる）は<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">赤</b>で示す。大きな変化の件数は、32 魔法の半分以上を<b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">濃い黄</b>、4 分の 1 以上を<b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">薄い黄</b>で示す。

| 領域 | 段階 | 魔法ごとの段階 | 魔法数 | 変わる行 | 大きな変化 |
|---|---|---|---|---|---|
| 仙術 | -2 | — | 32 | 31 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">26</b> |
| 暗黒 | -2 | — | 32 | 26 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">23</b> |
| トランプ | -2 | — | 32 | 29 | 6 |
| 秘術 | 0 | — | 32 | 16 | 6 |
| 匠 | -2 | — | 32 | 29 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">24</b> |

## 盗賊・仙術（段階 -2）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | モンスター感知 | 5/1/50/1 | 2/1/29/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-21</b>/+3 | 大 |
| 1 | 1 | ショート・テレポート | 7/2/55/1 | 2/3/30/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/+1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-25</b>/+3 | 大 |
| 1 | 2 | 罠と扉感知 | 8/3/65/1 | 5/4/31/1 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/+1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-34</b>/0 | 大 |
| 1 | 3 | ライト・エリア | 9/3/65/1 | 5/4/36/1 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/+1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-29</b>/0 | 大 |
| 1 | 4 | パニック・モンスター | 13/6/75/1 | 6/5/36/1 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/-1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-39</b>/0 | 大 |
| 1 | 5 | テレポート | 15/7/75/1 | 8/7/41/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-34</b>/+4 | 大 |
| 1 | 6 | スリープ・モンスター | 17/9/75/1 | 9/7/36/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/-2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-39</b>/+3 | 大 |
| 1 | 7 | 魔力充填 | 21/12/80/1 | 11/9/81/9 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/+1/+8 | 大 |
| 2 | 8 | 魔法の地図 | 25/14/80/1 | 13/9/81/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/+1/+7 | 大 |
| 2 | 9 | 鑑定 | 27/15/80/1 | 15/9/81/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/+1/+7 | 大 |
| 2 | 10 | スロウ・モンスター | 29/17/75/2 | 16/9/81/7 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-13</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/+6/+5 | 大 |
| 2 | 11 | 周辺スリープ | 30/20/80/4 | 19/9/56/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-24</b>/+2 | 大 |
| 2 | 12 | テレポート・モンスター | 31/23/80/5 | 25/16/66/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+3 | 大 |
| 2 | 13 | スピード | 32/25/70/6 | 29/16/66/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/-4/+2 | 大 |
| 2 | 14 | 真・感知 | 35/30/80/12 | 35/26/76/15 | 0/-4/-4/+3 |  |
| 2 | 15 | 真・鑑定 | 40/35/75/20 | 40/39/81/20 | 0/+4/+6/0 |  |
| 3 | 16 | 物体と財宝感知 | 9/3/65/5 | 5/4/31/15 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/+1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-34</b>/+10 | 大 |
| 3 | 17 | チャーム・モンスター | 14/10/80/8 | 15/13/86/40 | +1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/+6/+32 | 大 |
| 3 | 18 | 精神感知 | 16/10/60/10 | 20/13/66/25 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+4</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/+6/+15 | 大 |
| 3 | 19 | 街移動 | 22/40/80/20 | 25/39/76/40 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/-1/-4/+20 | 大 |
| 3 | 20 | 自己分析 | 17/20/80/20 | 27/23/91/50 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+10</b>/+3/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+11</b>/+30 | 大 |
| 3 | 21 | テレポート・レベル | 18/17/60/30 | 27/23/66/25 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+9</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+6</b>/+6/-5 | 大 |
| 3 | 22 | 帰還の呪文 | 30/35/75/15 | 33/33/81/19 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/-2/+6/+4 | 大 |
| 3 | 23 | 次元の扉 | 44/45/70/100 | 45/52/86/100 | +1/+7/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+16</b>/0 | 大 |
| 4 | 24 | 調査 | 15/15/40/10 | 15/13/46/20 | 0/-2/+6/+10 |  |
| 4 | 25 | 爆発のルーン | 28/33/80/60 | 27/26/86/100 | -1/-7/+6/+40 |  |
| 4 | 26 | 念動力 | 20/20/70/50 | 33/33/81/70 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+13</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+13</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+11</b>/+20 | 大 |
| 4 | 27 | 千里眼 | 37/40/80/100 | 37/52/86/120 | 0/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+12</b>/+6/+20 | 大 |
| 4 | 28 | 魅了の視線 | 44/45/80/80 | 40/46/66/100 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/+1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+20 | 大 |
| 4 | 29 | 錬金術 | 45/50/70/100 | 46/65/96/175 | +1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+15</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+26</b>/+75 | 大 |
| 4 | 30 | 怪物追放 | 49/50/70/100 | 47/52/61/200 | -2/+2/-9/+100 |  |
| 4 | 31 | 無傷の球 | 習得不可 | 習得不可 |  |  |

## 盗賊・暗黒（段階 -2）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | 無生命感知 | 5/3/40/1 | 2/1/31/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-2/-9/+3 | 大 |
| 1 | 1 | 呪殺弾 | 7/4/40/1 | 3/3/31/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-1/-9/+3 | 大 |
| 1 | 2 | 邪悪感知 | 9/5/50/1 | 3/3/31/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/-2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-19</b>/+3 | 大 |
| 1 | 3 | 悪臭雲 | 13/7/60/1 | 5/4/33/3 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-27</b>/+2 | 大 |
| 1 | 4 | 黒い眠り | 15/7/80/1 | 8/7/36/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-44</b>/+3 | 大 |
| 1 | 5 | 耐毒 | 17/15/80/1 | 11/13/81/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/-2/+1/+5 | 大 |
| 1 | 6 | 恐慌 | 19/17/30/1 | 13/12/36/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/+6/+3 | 大 |
| 1 | 7 | アンデッド従属 | 19/19/30/1 | 15/13/36/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/+6/+3 | 大 |
| 2 | 8 | エントロピーの球 | 21/21/60/3 | 17/16/46/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-5/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+2 | 大 |
| 2 | 9 | 地獄の矢 | 23/23/75/4 | 19/16/36/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-39</b>/0 | 大 |
| 2 | 10 | 殺戮雲 | 27/25/75/4 | 25/20/56/10 | -2/-5/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-19</b>/+6 | 大 |
| 2 | 11 | モンスター消滅 | 31/30/85/5 | 31/27/66/30 | 0/-3/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-19</b>/+25 | 大 |
| 2 | 12 | 毒の刃 | 35/80/75/5 | 37/98/86/30 | +2/+18/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+11</b>/+25 | 大 |
| 2 | 13 | 吸血の矢 | 40/40/75/4 | 39/39/66/16 | -1/-1/-9/+12 |  |
| 2 | 14 | 反魂の術 | 習得不可 | 習得不可 |  |  |
| 2 | 15 | 抹殺 | 習得不可 | 習得不可 |  |  |
| 3 | 16 | 狂戦士化 | 20/25/80/100 | 15/26/86/180 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/+1/+6/+80 | 大 |
| 3 | 17 | 悪霊召喚 | 23/20/40/20 | 15/20/86/30 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/0/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+46</b>/+10 | 大 |
| 3 | 18 | 暗黒の矢 | 28/28/75/25 | 16/14/36/15 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-39</b>/-10 | 大 |
| 3 | 19 | 狂乱戦士 | 32/32/80/50 | 37/33/81/50 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+5</b>/+1/+1/0 | 大 |
| 3 | 20 | 吸血の刃 | 46/100/90/100 | 41/117/76/90 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/+17/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/-10 | 大 |
| 3 | 21 | 吸血の連矢 | 48/45/75/40 | 42/46/66/125 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/+1/-9/+85 | 大 |
| 3 | 22 | 死の言魂 | 習得不可 | 習得不可 |  |  |
| 3 | 23 | 暗黒の嵐 | 50/50/75/50 | 45/52/76/200 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/+2/+1/+150 | 大 |
| 4 | 24 | 死の光線 | 30/30/80/50 | 27/26/81/50 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-4/+1/0 | 大 |
| 4 | 25 | 死者召喚 | 31/80/80/250 | 33/86/100/250 | +2/+6/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+20</b>/0 | 大 |
| 4 | 26 | 死者の秘伝 | 32/40/90/150 | 37/52/100/250 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+5</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+12</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+10</b>/+100 | 大 |
| 4 | 27 | 吸血鬼変化 | 41/55/80/200 | 41/52/86/100 | 0/-3/+6/-100 |  |
| 4 | 28 | 経験値復活 | 習得不可 | 習得不可 |  |  |
| 4 | 29 | 周辺抹殺 | 習得不可 | 習得不可 |  |  |
| 4 | 30 | 地獄の劫火 | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 幽体化 | 50/125/90/250 | 49/130/96/250 | -1/+5/+6/0 |  |

## 盗賊・トランプ（段階 -2）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | ショート・テレポート | 5/2/25/3 | 2/1/31/3 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-1/+6/0 | 大 |
| 1 | 1 | 蜘蛛のカード | 7/5/25/4 | 5/4/31/4 | -2/-1/+6/0 |  |
| 1 | 2 | シャッフル | 9/7/37/8 | 8/7/43/8 | -1/0/+6/0 |  |
| 1 | 3 | フロア・リセット | 11/9/40/8 | 9/8/46/8 | -2/-1/+6/0 |  |
| 1 | 4 | テレポート | 13/11/20/4 | 11/9/26/4 | -2/-2/+6/0 |  |
| 1 | 5 | 感知のカード | 15/15/30/6 | 16/16/36/6 | +1/+1/+6/0 |  |
| 1 | 6 | テレポート・モンスター | 19/20/30/5 | 20/20/36/5 | +1/0/+6/0 |  |
| 1 | 7 | 動物のカード | 22/21/30/8 | 25/26/36/8 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/+5/+6/0 | 大 |
| 2 | 8 | 移動のカード | 25/22/40/8 | 27/26/46/8 | +2/+4/+6/0 |  |
| 2 | 9 | カミカゼのカード | 28/23/35/9 | 30/26/41/9 | +2/+3/+6/0 |  |
| 2 | 10 | 幻霊召喚 | 30/26/30/8 | 33/31/36/8 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/+5/+6/0 | 大 |
| 2 | 11 | スピード・モンスター | 35/35/40/12 | 37/36/46/12 | +2/+1/+6/0 |  |
| 2 | 12 | テレポート・レベル | 39/38/35/10 | 40/39/41/10 | +1/+1/+6/0 |  |
| 2 | 13 | 次元の扉 | 41/40/45/12 | 41/43/51/12 | 0/+3/+6/0 |  |
| 2 | 14 | 帰還の呪文 | 46/44/40/15 | 45/46/46/15 | -1/+2/+6/0 |  |
| 2 | 15 | 怪物追放 | 49/50/35/12 | 46/52/41/12 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/+2/+6/0 | 大 |
| 3 | 16 | 位置交換のカード | 26/40/80/40 | 29/46/76/40 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/+6/-4/0 | 大 |
| 3 | 17 | アンデッドのカード | 30/30/35/25 | 31/31/41/25 | +1/+1/+6/0 |  |
| 3 | 18 | 爬虫類のカード | 33/30/35/30 | 33/34/41/30 | 0/+4/+6/0 |  |
| 3 | 19 | モンスターのカード | 35/32/35/9 | 37/33/41/9 | +2/+1/+6/0 |  |
| 3 | 20 | ハウンドのカード | 38/33/35/35 | 37/39/41/35 | -1/+6/+6/0 |  |
| 3 | 21 | トランプの刃 | 42/90/40/100 | 41/91/46/100 | -1/+1/+6/0 |  |
| 3 | 22 | 人間トランプ | 45/150/45/250 | 45/130/51/250 | 0/-20/+6/0 |  |
| 3 | 23 | サイバーデーモンのカード | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 予見のカード | 35/30/30/50 | 37/39/36/50 | +2/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+9</b>/+6/0 | 大 |
| 4 | 25 | 知識のカード | 42/65/45/100 | 41/65/51/100 | -1/0/+6/0 |  |
| 4 | 26 | 回復モンスター | 44/70/40/150 | 42/72/46/150 | -2/+2/+6/0 |  |
| 4 | 27 | ドラゴンのカード | 46/100/40/150 | 44/104/46/150 | -2/+4/+6/0 |  |
| 4 | 28 | 隕石のカード | 46/60/70/75 | 45/59/76/100 | -1/-1/+6/+25 |  |
| 4 | 29 | デーモンのカード | 49/125/40/150 | 49/130/46/150 | 0/+5/+6/0 |  |
| 4 | 30 | 地獄のカード | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 古代ドラゴンのカード | 習得不可 | 習得不可 |  |  |

## 盗賊・秘術（段階 0）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | 電撃 | 1/1/20/4 | 1/1/20/4 |  |  |
| 1 | 1 | 魔法の施錠 | 1/1/33/5 | 1/1/33/5 |  |  |
| 1 | 2 | 透明体感知 | 1/1/33/4 | 1/1/33/4 |  |  |
| 1 | 3 | モンスター感知 | 2/1/33/5 | 2/1/33/5 |  |  |
| 1 | 4 | ショート・テレポート | 2/2/33/5 | 2/2/33/5 |  |  |
| 1 | 5 | ライト・エリア | 4/4/40/6 | 4/4/40/6 |  |  |
| 1 | 6 | 罠と扉 破壊 | 5/5/33/7 | 5/5/33/7 |  |  |
| 1 | 7 | 軽傷の治癒 | 6/7/44/5 | 6/5/44/5 | 0/-2/0/0 |  |
| 2 | 8 | 罠と扉 感知 | 7/6/40/7 | 7/6/40/7 |  |  |
| 2 | 9 | 燃素 | 8/8/60/7 | 8/8/60/7 |  |  |
| 2 | 10 | 財宝感知 | 9/8/50/6 | 9/8/50/6 |  |  |
| 2 | 11 | 魔法 感知 | 9/9/50/6 | 9/9/50/6 |  |  |
| 2 | 12 | アイテム感知 | 9/9/50/6 | 9/9/50/6 |  |  |
| 2 | 13 | 解毒 | 11/10/50/6 | 11/10/50/6 |  |  |
| 2 | 14 | 耐冷 | 12/12/50/5 | 12/12/50/5 |  |  |
| 2 | 15 | 耐火 | 13/12/50/5 | 13/12/50/5 |  |  |
| 3 | 16 | 耐電 | 14/13/50/5 | 14/12/50/5 | 0/-1/0/0 |  |
| 3 | 17 | 耐酸 | 15/13/50/5 | 15/12/50/5 | 0/-1/0/0 |  |
| 3 | 18 | 重傷の治癒 | 16/15/45/6 | 16/14/33/6 | 0/-1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/0 | 大 |
| 3 | 19 | テレポート | 18/15/45/8 | 18/15/50/8 | 0/0/+5/0 |  |
| 3 | 20 | 鑑定 | 21/20/50/25 | 20/20/60/25 | -1/0/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+10</b>/0 | 大 |
| 3 | 21 | 岩石溶解 | 23/15/60/9 | 22/16/60/9 | -1/+1/0/0 |  |
| 3 | 22 | 閃光 | 27/20/60/9 | 25/18/60/9 | -2/-2/0/0 |  |
| 3 | 23 | 空腹充足 | 30/25/70/12 | 28/20/70/12 | -2/-5/0/0 |  |
| 4 | 24 | 透明視認 | 30/20/60/13 | 28/20/60/13 | -2/0/0/0 |  |
| 4 | 25 | エレメンタル召喚 | 33/50/90/30 | 31/25/70/30 | -2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-25</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-20</b>/0 | 大 |
| 4 | 26 | テレポート・レベル | 36/35/70/25 | 35/35/80/25 | -1/0/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+10</b>/0 | 大 |
| 4 | 27 | テレポート・モンスター | 41/30/70/25 | 40/30/70/25 | -1/0/0/0 |  |
| 4 | 28 | 元素の球 | 42/50/80/30 | 41/30/66/30 | -1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-20</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/0 | 大 |
| 4 | 29 | 全感知 | 43/30/65/40 | 42/30/80/40 | -1/0/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+15</b>/0 | 大 |
| 4 | 30 | 帰還の呪文 | 46/50/70/50 | 45/50/70/50 | -1/0/0/0 |  |
| 4 | 31 | 千里眼 | 49/100/80/200 | 49/100/80/200 |  |  |

## 盗賊・匠（段階 -2）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | 赤外線視力 | 5/2/40/2 | 2/1/26/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+2 | 大 |
| 1 | 1 | 回復力強化 | 7/3/40/2 | 3/3/26/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+2 | 大 |
| 1 | 2 | 空腹充足 | 8/5/45/1 | 5/4/36/3 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-1/-9/+2 | 大 |
| 1 | 3 | 耐冷気 | 11/10/50/2 | 8/7/41/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-9/+3 | 大 |
| 1 | 4 | 耐火炎 | 13/10/50/2 | 9/7/41/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-9/+3 | 大 |
| 1 | 5 | 士気高揚 | 15/12/55/3 | 12/8/51/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-4/+3 | 大 |
| 1 | 6 | 耐電撃 | 18/10/50/2 | 13/7/41/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-9/+3 | 大 |
| 1 | 7 | 耐酸 | 20/10/50/2 | 15/7/41/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-9/+3 | 大 |
| 2 | 8 | 透明視認 | 23/18/55/2 | 17/16/51/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/-2/-4/+2 | 大 |
| 2 | 9 | 解呪 | 27/20/60/2 | 21/18/46/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/-2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+2 | 大 |
| 2 | 10 | 耐毒 | 28/24/65/3 | 24/20/66/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-4/+1/+3 | 大 |
| 2 | 11 | 狂戦士化 | 30/27/75/40 | 27/22/81/80 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-5/+6/+40 | 大 |
| 2 | 12 | 自己分析 | 25/22/70/25 | 30/23/91/50 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+5</b>/+1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+21</b>/+25 | 大 |
| 2 | 13 | 対邪悪結界 | 35/35/70/2 | 33/29/56/4 | -2/-6/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+2 | 大 |
| 2 | 14 | 癒し | 習得不可 | 習得不可 |  |  |
| 2 | 15 | 魔法剣 | 50/90/85/25 | 43/85/100/50 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/-5/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+15</b>/+25 | 大 |
| 3 | 16 | テレパシー | 23/23/60/6 | 17/16/51/12 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/-9/+6 | 大 |
| 3 | 17 | 肌石化 | 24/18/80/60 | 20/13/81/120 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/+1/+60 | 大 |
| 3 | 18 | 全耐性 | 28/30/90/30 | 27/26/91/60 | -1/-4/+1/+30 |  |
| 3 | 19 | スピード | 32/25/70/5 | 31/16/66/10 | -1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/-4/+5 | 大 |
| 3 | 20 | 壁抜け | 37/65/80/25 | 37/72/86/50 | 0/+7/+6/+25 |  |
| 3 | 21 | 盾磨き | 41/90/90/75 | 41/91/86/150 | 0/+1/-4/+75 |  |
| 3 | 22 | ゴーレム製造 | 48/120/95/100 | 45/104/96/200 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-16/+1/+100 | 大 |
| 3 | 23 | 魔法の鎧 | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 装備無力化 | 24/24/75/25 | 20/18/71/50 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/-4/+25 | 大 |
| 4 | 25 | 呪い粉砕 | 37/40/80/75 | 37/42/81/150 | 0/+2/+1/+75 |  |
| 4 | 26 | 完全なる知識 | 42/60/90/100 | 42/59/96/200 | 0/-1/+6/+100 |  |
| 4 | 27 | 武器強化 | 42/80/80/100 | 43/104/100/200 | +1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+24</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+20</b>/+100 | 大 |
| 4 | 28 | 防具強化 | 43/100/80/100 | 43/130/100/200 | 0/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+30</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+20</b>/+100 | 大 |
| 4 | 29 | 武器属性付与 | 46/120/80/125 | 45/130/96/250 | -1/+10/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+16</b>/+125 | 大 |
| 4 | 30 | 人間トランプ | 49/150/90/125 | 47/130/76/250 | -2/-20/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+125 | 大 |
| 4 | 31 | 属性への免疫 | 習得不可 | 習得不可 |  |  |

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/ClassMagicDefinitions.jsonc` の現行値と仮仕様の導出値の比較（仮仕様の試案から生成））。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-11-10 21:38 UTC · hengband `925e893e28` · `tools/generate-wiki.mjs`
