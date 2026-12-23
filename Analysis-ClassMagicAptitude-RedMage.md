# 赤魔道師: 魔法の得意さの段階（仮仕様）: 現行値との差分

[← 職業魔法の得意さの段階（仮仕様）](Analysis-ClassMagicAptitude)

旧 = 現行の `ClassMagicDefinitions.jsonc`（歌・武芸・呪術は `technic_info`）の値。新 = 仮仕様の式で導いた値。値は 習得レベル/消費MP/難易度/初回経験値倍率。差分は 新 − 旧（4 値とも同じなら空欄）。「大」は大きな変化（習得レベル ±3 以上、消費MP 25% 以上かつ差 3 以上、難易度 ±10 以上のどれか）。段階は正が得意、負が不得意、0 がメイジ相当。式は [職業魔法の得意さの段階（仮仕様）](Analysis-ClassMagicAptitude) を参照。

色: 差分のうち基準を超えた値を、強くなる側（値が下がる）は<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">緑</b>、弱くなる側（値が上がる）は<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">赤</b>で示す。大きな変化の件数は、32 魔法の半分以上を<b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">濃い黄</b>、4 分の 1 以上を<b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">薄い黄</b>で示す。

| 領域 | 段階 | 魔法ごとの段階 | 魔法数 | 変わる行 | 大きな変化 |
|---|---|---|---|---|---|
| 生命 | -2 | — | 32 | 16 | 7 |
| 仙術 | -2 | — | 32 | 16 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">16</b> |
| 自然 | -2 | — | 32 | 16 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">13</b> |
| カオス | -2 | — | 32 | 16 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">13</b> |
| 暗黒 | -2 | — | 32 | 16 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">12</b> |
| トランプ | -2 | — | 32 | 16 | 4 |
| 秘術 | -1 | — | 32 | 32 | 3 |
| 匠 | -2 | — | 32 | 16 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">15</b> |
| 悪魔 | -2 | — | 32 | 16 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">13</b> |
| 破邪 | -2 | — | 32 | 16 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">15</b> |

## 赤魔道師・生命（段階 -2、2 冊目まで）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | 軽傷の治癒 | 2/2/30/4 | 2/1/36/4 | 0/-1/+6/0 |  |
| 1 | 1 | 祝福 | 4/4/35/4 | 5/3/41/4 | +1/-1/+6/0 |  |
| 1 | 2 | 軽傷 | 5/5/35/4 | 6/4/41/4 | +1/-1/+6/0 |  |
| 1 | 3 | 光の召喚 | 7/8/35/4 | 8/7/41/4 | +1/-1/+6/0 |  |
| 1 | 4 | 罠 & 隠し扉感知 | 9/9/35/4 | 11/9/41/4 | +2/0/+6/0 |  |
| 1 | 5 | 重傷の治癒 | 11/10/40/4 | 13/10/46/4 | +2/0/+6/0 |  |
| 1 | 6 | 解毒 | 15/15/40/3 | 17/16/46/3 | +2/+1/+6/0 |  |
| 1 | 7 | 空腹充足 | 18/18/45/3 | 21/18/51/3 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/0/+6/0 | 大 |
| 2 | 8 | 解呪 | 20/20/45/4 | 23/21/51/4 | <b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+3</b>/+1/+6/0 | 大 |
| 2 | 9 | 重傷 | 23/23/50/4 | 24/22/56/4 | +1/-1/+6/0 |  |
| 2 | 10 | 致命傷の治癒 | 26/25/50/4 | 25/23/56/4 | -1/-2/+6/0 |  |
| 2 | 11 | 耐熱耐寒 | 30/28/50/4 | 26/25/56/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-3/+6/0 | 大 |
| 2 | 12 | 周辺感知 | 34/30/50/4 | 27/26/56/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/-4/+6/0 | 大 |
| 2 | 13 | パニック・アンデッド | 38/32/50/4 | 30/30/56/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/-2/+6/0 | 大 |
| 2 | 14 | 体力回復 | 42/38/55/5 | 37/39/61/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/+1/+6/0 | 大 |
| 2 | 15 | 結界の紋章 | 45/80/75/5 | 41/91/81/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/+11/+6/0 | 大 |
| 3 | 16 | \*解呪\* | 習得不可 | 習得不可 |  |  |
| 3 | 17 | 鑑識 | 習得不可 | 習得不可 |  |  |
| 3 | 18 | アンデッド退散 | 習得不可 | 習得不可 |  |  |
| 3 | 19 | 凪の刻 | 習得不可 | 習得不可 |  |  |
| 3 | 20 | 致命傷 | 習得不可 | 習得不可 |  |  |
| 3 | 21 | 帰還の詔 | 習得不可 | 習得不可 |  |  |
| 3 | 22 | 真実の祭壇 | 習得不可 | 習得不可 |  |  |
| 3 | 23 | 真・結界 | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 不毛化 | 習得不可 | 習得不可 |  |  |
| 4 | 25 | 全感知 | 習得不可 | 習得不可 |  |  |
| 4 | 26 | アンデッド消滅 | 習得不可 | 習得不可 |  |  |
| 4 | 27 | 千里眼 | 習得不可 | 習得不可 |  |  |
| 4 | 28 | 全復活 | 習得不可 | 習得不可 |  |  |
| 4 | 29 | \*体力回復\* | 習得不可 | 習得不可 |  |  |
| 4 | 30 | 聖なるビジョン | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 究極の耐性 | 習得不可 | 習得不可 |  |  |

## 赤魔道師・仙術（段階 -2、2 冊目まで）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | モンスター感知 | 3/1/50/1 | 2/1/29/4 | -1/0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-21</b>/+3 | 大 |
| 1 | 1 | ショート・テレポート | 5/2/55/1 | 2/3/30/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/+1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-25</b>/+3 | 大 |
| 1 | 2 | 罠と扉感知 | 7/3/65/1 | 5/4/31/1 | -2/+1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-34</b>/0 | 大 |
| 1 | 3 | ライト・エリア | 8/4/65/1 | 5/4/36/1 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-29</b>/0 | 大 |
| 1 | 4 | パニック・モンスター | 12/7/75/1 | 6/5/36/1 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/-2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-39</b>/0 | 大 |
| 1 | 5 | テレポート | 15/8/75/1 | 8/7/41/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/-1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-34</b>/+4 | 大 |
| 1 | 6 | スリープ・モンスター | 18/10/75/1 | 9/7/36/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-39</b>/+3 | 大 |
| 1 | 7 | 魔力充填 | 22/13/80/1 | 11/9/81/9 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/+1/+8 | 大 |
| 2 | 8 | 魔法の地図 | 26/16/80/1 | 13/9/81/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-13</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/+1/+7 | 大 |
| 2 | 9 | 鑑定 | 29/17/80/1 | 15/9/81/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/+1/+7 | 大 |
| 2 | 10 | スロウ・モンスター | 32/19/75/2 | 16/9/81/7 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-16</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/+6/+5 | 大 |
| 2 | 11 | 周辺スリープ | 34/23/80/4 | 19/9/56/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-15</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-24</b>/+2 | 大 |
| 2 | 12 | テレポート・モンスター | 35/26/80/5 | 25/16/66/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+3 | 大 |
| 2 | 13 | スピード | 39/29/70/6 | 29/16/66/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-13</b>/-4/+2 | 大 |
| 2 | 14 | 真・感知 | 42/35/80/12 | 35/26/76/15 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/-4/+3 | 大 |
| 2 | 15 | 真・鑑定 | 46/40/75/20 | 40/39/81/20 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/-1/+6/0 | 大 |
| 3 | 16 | 物体と財宝感知 | 習得不可 | 習得不可 |  |  |
| 3 | 17 | チャーム・モンスター | 習得不可 | 習得不可 |  |  |
| 3 | 18 | 精神感知 | 習得不可 | 習得不可 |  |  |
| 3 | 19 | 街移動 | 習得不可 | 習得不可 |  |  |
| 3 | 20 | 自己分析 | 習得不可 | 習得不可 |  |  |
| 3 | 21 | テレポート・レベル | 習得不可 | 習得不可 |  |  |
| 3 | 22 | 帰還の呪文 | 習得不可 | 習得不可 |  |  |
| 3 | 23 | 次元の扉 | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 調査 | 習得不可 | 習得不可 |  |  |
| 4 | 25 | 爆発のルーン | 習得不可 | 習得不可 |  |  |
| 4 | 26 | 念動力 | 習得不可 | 習得不可 |  |  |
| 4 | 27 | 千里眼 | 習得不可 | 習得不可 |  |  |
| 4 | 28 | 魅了の視線 | 習得不可 | 習得不可 |  |  |
| 4 | 29 | 錬金術 | 習得不可 | 習得不可 |  |  |
| 4 | 30 | 怪物追放 | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 無傷の球 | 習得不可 | 習得不可 |  |  |

## 赤魔道師・自然（段階 -2、2 冊目まで）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | モンスター感知 | 3/1/35/2 | 2/1/29/4 | -1/0/-6/+2 |  |
| 1 | 1 | 稲妻 | 4/3/40/2 | 5/4/31/3 | +1/+1/-9/+1 |  |
| 1 | 2 | 罠と扉感知 | 6/5/40/3 | 5/4/31/1 | -1/-1/-9/-2 |  |
| 1 | 3 | 食糧生成 | 7/8/55/2 | 6/5/41/4 | -1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+2 | 大 |
| 1 | 4 | 日の光 | 9/8/50/3 | 6/5/56/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/+6/+2 | 大 |
| 1 | 5 | 動物習し | 10/8/50/3 | 6/7/56/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-1/+6/+2 | 大 |
| 1 | 6 | 環境への耐性 | 12/9/50/3 | 8/7/56/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-2/+6/+2 | 大 |
| 1 | 7 | 傷と毒治療 | 14/10/45/3 | 8/7/41/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-4/+1 | 大 |
| 2 | 8 | 岩石溶解 | 16/10/80/4 | 8/7/46/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-34</b>/+2 | 大 |
| 2 | 9 | アイス・ボルト | 18/12/40/3 | 8/7/36/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/-4/+3 | 大 |
| 2 | 10 | 自然の覚醒 | 19/13/40/4 | 11/8/51/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+11</b>/+2 | 大 |
| 2 | 11 | ファイア・ボルト | 21/15/55/4 | 11/8/46/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/-9/+2 | 大 |
| 2 | 12 | 太陽光線 | 23/15/55/4 | 13/8/36/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-19</b>/+1 | 大 |
| 2 | 13 | 足かせ | 26/27/65/8 | 26/16/61/8 | 0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/-4/0 | 大 |
| 2 | 14 | 動物召喚 | 37/38/75/10 | 33/33/96/50 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-5/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+21</b>/+40 | 大 |
| 2 | 15 | 薬草治療 | 49/67/80/70 | 45/78/96/50 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/+11/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+16</b>/-20 | 大 |
| 3 | 16 | 階段生成 | 習得不可 | 習得不可 |  |  |
| 3 | 17 | 肌石化 | 習得不可 | 習得不可 |  |  |
| 3 | 18 | 真・耐性 | 習得不可 | 習得不可 |  |  |
| 3 | 19 | 森林創造 | 習得不可 | 習得不可 |  |  |
| 3 | 20 | 動物友和 | 習得不可 | 習得不可 |  |  |
| 3 | 21 | 試金石 | 習得不可 | 習得不可 |  |  |
| 3 | 22 | 石の壁 | 習得不可 | 習得不可 |  |  |
| 3 | 23 | 腐食防止 | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 地震 | 習得不可 | 習得不可 |  |  |
| 4 | 25 | カマイタチ | 習得不可 | 習得不可 |  |  |
| 4 | 26 | ブリザード | 習得不可 | 習得不可 |  |  |
| 4 | 27 | 稲妻嵐 | 習得不可 | 習得不可 |  |  |
| 4 | 28 | 渦潮 | 習得不可 | 習得不可 |  |  |
| 4 | 29 | 陽光召喚 | 習得不可 | 習得不可 |  |  |
| 4 | 30 | 精霊の刃 | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 自然の脅威 | 習得不可 | 習得不可 |  |  |

## 赤魔道師・カオス（段階 -2、2 冊目まで）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | マジック・ミサイル | 3/2/20/1 | 2/1/26/4 | -1/-1/+6/+3 |  |
| 1 | 1 | トラップ/ドア破壊 | 4/3/35/2 | 2/3/28/4 | -2/0/-7/+2 |  |
| 1 | 2 | 閃光 | 6/4/35/2 | 3/3/31/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-1/-4/+2 | 大 |
| 1 | 3 | 混乱の手 | 9/6/45/2 | 8/7/36/1 | -1/+1/-9/-1 |  |
| 1 | 4 | 魔力炸裂 | 16/14/40/2 | 13/8/56/1 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+16</b>/-1 | 大 |
| 1 | 5 | ファイア・ボルト | 23/18/50/6 | 19/12/51/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/+1/0 | 大 |
| 1 | 6 | 力の拳 | 26/24/60/3 | 20/12/51/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/-9/+3 | 大 |
| 1 | 7 | テレポート | 28/25/60/3 | 21/12/41/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-13</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-19</b>/+2 | 大 |
| 2 | 8 | ワンダー | 29/26/60/5 | 24/13/31/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-13</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-29</b>/0 | 大 |
| 2 | 9 | カオス・ボルト | 32/29/60/8 | 26/16/51/9 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-13</b>/-9/+1 | 大 |
| 2 | 10 | ソニック・ブーム | 35/35/70/13 | 28/17/51/10 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-18</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-19</b>/-3 | 大 |
| 2 | 11 | 破滅の矢 | 38/36/70/10 | 30/20/56/11 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-16</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+1 | 大 |
| 2 | 12 | ファイア・ボール | 41/40/75/15 | 33/21/56/12 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-19</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-19</b>/-3 | 大 |
| 2 | 13 | テレポート・アウェイ | 43/35/65/5 | 33/23/66/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/+1/+3 | 大 |
| 2 | 14 | 破壊の言葉 | 46/38/95/15 | 37/26/86/15 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/-9/0 | 大 |
| 2 | 15 | ログルス発動 | 49/60/85/30 | 41/52/91/40 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/-8/+6/+10 | 大 |
| 3 | 16 | 他者変容 | 習得不可 | 習得不可 |  |  |
| 3 | 17 | 連鎖稲妻 | 習得不可 | 習得不可 |  |  |
| 3 | 18 | 魔力封入 | 習得不可 | 習得不可 |  |  |
| 3 | 19 | 原子分解 | 習得不可 | 習得不可 |  |  |
| 3 | 20 | 現実変容 | 習得不可 | 習得不可 |  |  |
| 3 | 21 | マジック・ロケット | 習得不可 | 習得不可 |  |  |
| 3 | 22 | 混沌の刃 | 習得不可 | 習得不可 |  |  |
| 3 | 23 | 悪魔召喚 | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 重力光線 | 習得不可 | 習得不可 |  |  |
| 4 | 25 | 流星群 | 習得不可 | 習得不可 |  |  |
| 4 | 26 | 焔の一撃 | 習得不可 | 習得不可 |  |  |
| 4 | 27 | 混沌召来 | 習得不可 | 習得不可 |  |  |
| 4 | 28 | 自己変容 | 習得不可 | 習得不可 |  |  |
| 4 | 29 | 魔力の嵐 | 習得不可 | 習得不可 |  |  |
| 4 | 30 | ログルスのブレス | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 虚無召来 | 習得不可 | 習得不可 |  |  |

## 赤魔道師・暗黒（段階 -2、2 冊目まで）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | 無生命感知 | 2/2/25/4 | 2/1/31/4 | 0/-1/+6/0 |  |
| 1 | 1 | 呪殺弾 | 4/2/25/4 | 3/3/31/4 | -1/+1/+6/0 |  |
| 1 | 2 | 邪悪感知 | 6/4/25/4 | 3/3/31/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-1/+6/0 | 大 |
| 1 | 3 | 悪臭雲 | 8/6/27/4 | 5/4/33/3 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-2/+6/-1 | 大 |
| 1 | 4 | 黒い眠り | 11/10/30/4 | 8/7/36/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/+6/0 | 大 |
| 1 | 5 | 耐毒 | 14/13/75/6 | 11/13/81/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/0/+6/0 | 大 |
| 1 | 6 | 恐慌 | 16/14/30/4 | 13/12/36/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-2/+6/0 | 大 |
| 1 | 7 | アンデッド従属 | 20/18/40/5 | 15/13/36/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/-4/-1 | 大 |
| 2 | 8 | エントロピーの球 | 22/21/40/5 | 17/16/46/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/-5/+6/0 | 大 |
| 2 | 9 | 地獄の矢 | 25/22/30/4 | 19/16/36/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/+6/0 | 大 |
| 2 | 10 | 殺戮雲 | 27/27/50/10 | 25/20/56/10 | -2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/+6/0 | 大 |
| 2 | 11 | モンスター消滅 | 35/35/85/10 | 31/27/66/30 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-8/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-19</b>/+20 | 大 |
| 2 | 12 | 毒の刃 | 38/90/90/30 | 37/98/86/30 | -1/+8/-4/0 |  |
| 2 | 13 | 吸血の矢 | 41/38/60/16 | 39/39/66/16 | -2/+1/+6/0 |  |
| 2 | 14 | 反魂の術 | 48/50/80/70 | 42/46/86/70 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/-4/+6/0 | 大 |
| 2 | 15 | 抹殺 | 50/70/90/100 | 44/39/100/25 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-31</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+10</b>/-75 | 大 |
| 3 | 16 | 狂戦士化 | 習得不可 | 習得不可 |  |  |
| 3 | 17 | 悪霊召喚 | 習得不可 | 習得不可 |  |  |
| 3 | 18 | 暗黒の矢 | 習得不可 | 習得不可 |  |  |
| 3 | 19 | 狂乱戦士 | 習得不可 | 習得不可 |  |  |
| 3 | 20 | 吸血の刃 | 習得不可 | 習得不可 |  |  |
| 3 | 21 | 吸血の連矢 | 習得不可 | 習得不可 |  |  |
| 3 | 22 | 死の言魂 | 習得不可 | 習得不可 |  |  |
| 3 | 23 | 暗黒の嵐 | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 死の光線 | 習得不可 | 習得不可 |  |  |
| 4 | 25 | 死者召喚 | 習得不可 | 習得不可 |  |  |
| 4 | 26 | 死者の秘伝 | 習得不可 | 習得不可 |  |  |
| 4 | 27 | 吸血鬼変化 | 習得不可 | 習得不可 |  |  |
| 4 | 28 | 経験値復活 | 習得不可 | 習得不可 |  |  |
| 4 | 29 | 周辺抹殺 | 習得不可 | 習得不可 |  |  |
| 4 | 30 | 地獄の劫火 | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 幽体化 | 習得不可 | 習得不可 |  |  |

## 赤魔道師・トランプ（段階 -2、2 冊目まで）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | ショート・テレポート | 3/2/25/3 | 2/1/31/3 | -1/-1/+6/0 |  |
| 1 | 1 | 蜘蛛のカード | 7/5/25/4 | 5/4/31/4 | -2/-1/+6/0 |  |
| 1 | 2 | シャッフル | 9/8/37/8 | 8/7/43/8 | -1/-1/+6/0 |  |
| 1 | 3 | フロア・リセット | 12/10/40/8 | 9/8/46/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-2/+6/0 | 大 |
| 1 | 4 | テレポート | 15/12/20/4 | 11/9/26/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/+6/0 | 大 |
| 1 | 5 | 感知のカード | 18/17/30/6 | 16/16/36/6 | -2/-1/+6/0 |  |
| 1 | 6 | テレポート・モンスター | 21/23/30/5 | 20/20/36/5 | -1/-3/+6/0 |  |
| 1 | 7 | 動物のカード | 25/30/30/8 | 25/26/36/8 | 0/-4/+6/0 |  |
| 2 | 8 | 移動のカード | 29/25/40/8 | 27/26/46/8 | -2/+1/+6/0 |  |
| 2 | 9 | カミカゼのカード | 32/27/35/9 | 30/26/41/9 | -2/-1/+6/0 |  |
| 2 | 10 | 幻霊召喚 | 35/30/30/8 | 33/31/36/8 | -2/+1/+6/0 |  |
| 2 | 11 | スピード・モンスター | 38/40/40/12 | 37/36/46/12 | -1/-4/+6/0 |  |
| 2 | 12 | テレポート・レベル | 42/44/35/10 | 40/39/41/10 | -2/-5/+6/0 |  |
| 2 | 13 | 次元の扉 | 44/45/45/12 | 41/43/51/12 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-2/+6/0 | 大 |
| 2 | 14 | 帰還の呪文 | 47/51/40/15 | 45/46/46/15 | -2/-5/+6/0 |  |
| 2 | 15 | 怪物追放 | 49/55/35/12 | 46/52/41/12 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-3/+6/0 | 大 |
| 3 | 16 | 位置交換のカード | 習得不可 | 習得不可 |  |  |
| 3 | 17 | アンデッドのカード | 習得不可 | 習得不可 |  |  |
| 3 | 18 | 爬虫類のカード | 習得不可 | 習得不可 |  |  |
| 3 | 19 | モンスターのカード | 習得不可 | 習得不可 |  |  |
| 3 | 20 | ハウンドのカード | 習得不可 | 習得不可 |  |  |
| 3 | 21 | トランプの刃 | 習得不可 | 習得不可 |  |  |
| 3 | 22 | 人間トランプ | 習得不可 | 習得不可 |  |  |
| 3 | 23 | サイバーデーモンのカード | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 予見のカード | 習得不可 | 習得不可 |  |  |
| 4 | 25 | 知識のカード | 習得不可 | 習得不可 |  |  |
| 4 | 26 | 回復モンスター | 習得不可 | 習得不可 |  |  |
| 4 | 27 | ドラゴンのカード | 習得不可 | 習得不可 |  |  |
| 4 | 28 | 隕石のカード | 習得不可 | 習得不可 |  |  |
| 4 | 29 | デーモンのカード | 習得不可 | 習得不可 |  |  |
| 4 | 30 | 地獄のカード | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 古代ドラゴンのカード | 習得不可 | 習得不可 |  |  |

## 赤魔道師・秘術（段階 -1）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | 電撃 | 1/1/20/4 | 1/1/23/4 | 0/0/+3/0 |  |
| 1 | 1 | 魔法の施錠 | 1/1/33/5 | 1/1/36/5 | 0/0/+3/0 |  |
| 1 | 2 | 透明体感知 | 2/1/33/4 | 1/1/36/4 | -1/0/+3/0 |  |
| 1 | 3 | モンスター感知 | 2/2/33/5 | 3/1/36/5 | +1/-1/+3/0 |  |
| 1 | 4 | ショート・テレポート | 3/3/33/5 | 3/2/36/5 | 0/-1/+3/0 |  |
| 1 | 5 | ライト・エリア | 5/5/40/6 | 5/5/43/6 | 0/0/+3/0 |  |
| 1 | 6 | 罠と扉 破壊 | 6/6/33/7 | 6/6/36/7 | 0/0/+3/0 |  |
| 1 | 7 | 軽傷の治癒 | 7/7/44/5 | 8/6/47/5 | +1/-1/+3/0 |  |
| 2 | 8 | 罠と扉 感知 | 8/8/40/7 | 9/7/43/7 | +1/-1/+3/0 |  |
| 2 | 9 | 燃素 | 9/9/60/7 | 10/9/63/7 | +1/0/+3/0 |  |
| 2 | 10 | 財宝感知 | 10/10/50/6 | 11/9/53/6 | +1/-1/+3/0 |  |
| 2 | 11 | 魔法 感知 | 11/11/50/6 | 11/10/53/6 | 0/-1/+3/0 |  |
| 2 | 12 | アイテム感知 | 13/11/50/6 | 11/10/53/6 | -2/-1/+3/0 |  |
| 2 | 13 | 解毒 | 14/12/50/6 | 14/12/53/6 | 0/0/+3/0 |  |
| 2 | 14 | 耐冷 | 15/13/50/5 | 15/14/53/5 | 0/+1/+3/0 |  |
| 2 | 15 | 耐火 | 16/14/50/5 | 16/14/53/5 | 0/0/+3/0 |  |
| 3 | 16 | 耐電 | 17/15/50/5 | 17/14/53/5 | 0/-1/+3/0 |  |
| 3 | 17 | 耐酸 | 18/16/50/5 | 18/14/53/5 | 0/-2/+3/0 |  |
| 3 | 18 | 重傷の治癒 | 19/17/33/6 | 19/16/36/6 | 0/-1/+3/0 |  |
| 3 | 19 | テレポート | 20/20/50/8 | 21/17/53/8 | +1/-3/+3/0 |  |
| 3 | 20 | 鑑定 | 23/28/60/25 | 24/23/63/25 | +1/-5/+3/0 |  |
| 3 | 21 | 岩石溶解 | 25/24/60/9 | 26/18/63/9 | +1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/+3/0 | 大 |
| 3 | 22 | 閃光 | 28/25/60/9 | 29/21/63/9 | +1/-4/+3/0 |  |
| 3 | 23 | 空腹充足 | 30/28/70/12 | 32/23/73/12 | +2/-5/+3/0 |  |
| 4 | 24 | 透明視認 | 33/30/60/13 | 32/23/63/13 | -1/-7/+3/0 |  |
| 4 | 25 | エレメンタル召喚 | 37/33/80/40 | 35/29/73/30 | -2/-4/-7/-10 |  |
| 4 | 26 | テレポート・レベル | 40/36/80/25 | 38/40/83/25 | -2/+4/+3/0 |  |
| 4 | 27 | テレポート・モンスター | 44/38/70/25 | 42/35/73/25 | -2/-3/+3/0 |  |
| 4 | 28 | 元素の球 | 46/40/66/30 | 43/35/69/30 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-5/+3/0 | 大 |
| 4 | 29 | 全感知 | 47/42/80/40 | 44/35/83/40 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-7/+3/0 | 大 |
| 4 | 30 | 帰還の呪文 | 48/60/70/50 | 46/58/73/50 | -2/-2/+3/0 |  |
| 4 | 31 | 千里眼 | 50/125/80/200 | 49/115/83/200 | -1/-10/+3/0 |  |

## 赤魔道師・匠（段階 -2、2 冊目まで）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | 赤外線視力 | 2/2/40/2 | 2/1/26/4 | 0/-1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+2 | 大 |
| 1 | 1 | 回復力強化 | 4/4/40/2 | 3/3/26/4 | -1/-1/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+2 | 大 |
| 1 | 2 | 空腹充足 | 7/6/45/1 | 5/4/36/3 | -2/-2/-9/+2 |  |
| 1 | 3 | 耐冷気 | 10/12/50/2 | 8/7/41/5 | -2/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/-9/+3 | 大 |
| 1 | 4 | 耐火炎 | 13/12/50/2 | 9/7/41/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/-9/+3 | 大 |
| 1 | 5 | 士気高揚 | 16/14/55/3 | 12/8/51/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/-4/+3 | 大 |
| 1 | 6 | 耐電撃 | 19/12/50/2 | 13/7/41/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/-9/+3 | 大 |
| 1 | 7 | 耐酸 | 21/12/50/2 | 15/7/41/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/-9/+3 | 大 |
| 2 | 8 | 透明視認 | 25/20/55/2 | 17/16/51/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/-4/-4/+2 | 大 |
| 2 | 9 | 解呪 | 29/23/60/2 | 21/18/46/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/-5/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+2 | 大 |
| 2 | 10 | 耐毒 | 32/27/65/3 | 24/20/66/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/+1/+3 | 大 |
| 2 | 11 | 狂戦士化 | 36/31/75/40 | 27/22/81/80 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/+6/+40 | 大 |
| 2 | 12 | 自己分析 | 38/26/70/25 | 30/23/91/50 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/-3/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+21</b>/+25 | 大 |
| 2 | 13 | 対邪悪結界 | 41/40/70/2 | 33/29/56/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-11</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+2 | 大 |
| 2 | 14 | 癒し | 44/38/55/3 | 36/39/66/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/+1/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+11</b>/+2 | 大 |
| 2 | 15 | 魔法剣 | 46/70/80/70 | 43/85/100/50 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/+15/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+20</b>/-20 | 大 |
| 3 | 16 | テレパシー | 習得不可 | 習得不可 |  |  |
| 3 | 17 | 肌石化 | 習得不可 | 習得不可 |  |  |
| 3 | 18 | 全耐性 | 習得不可 | 習得不可 |  |  |
| 3 | 19 | スピード | 習得不可 | 習得不可 |  |  |
| 3 | 20 | 壁抜け | 習得不可 | 習得不可 |  |  |
| 3 | 21 | 盾磨き | 習得不可 | 習得不可 |  |  |
| 3 | 22 | ゴーレム製造 | 習得不可 | 習得不可 |  |  |
| 3 | 23 | 魔法の鎧 | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 装備無力化 | 習得不可 | 習得不可 |  |  |
| 4 | 25 | 呪い粉砕 | 習得不可 | 習得不可 |  |  |
| 4 | 26 | 完全なる知識 | 習得不可 | 習得不可 |  |  |
| 4 | 27 | 武器強化 | 習得不可 | 習得不可 |  |  |
| 4 | 28 | 防具強化 | 習得不可 | 習得不可 |  |  |
| 4 | 29 | 武器属性付与 | 習得不可 | 習得不可 |  |  |
| 4 | 30 | 人間トランプ | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 属性への免疫 | 習得不可 | 習得不可 |  |  |

## 赤魔道師・悪魔（段階 -2、2 冊目まで）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | マジック・ミサイル | 3/2/20/1 | 2/1/26/4 | -1/-1/+6/+3 |  |
| 1 | 1 | 無生命感知 | 5/3/35/2 | 3/1/28/1 | -2/-2/-7/-1 |  |
| 1 | 2 | 邪なる祝福 | 7/5/35/2 | 5/3/31/4 | -2/-2/-4/+2 |  |
| 1 | 3 | 耐火炎 | 10/8/45/2 | 6/7/36/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-1/-9/+2 | 大 |
| 1 | 4 | ファイア・ボルト | 16/12/60/3 | 11/8/46/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+3 | 大 |
| 1 | 5 | 古代の死霊召喚 | 21/18/60/3 | 13/12/41/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-19</b>/+2 | 大 |
| 1 | 6 | 地獄球 | 23/25/60/5 | 16/17/46/10 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+5 | 大 |
| 1 | 7 | 士気高揚 | 26/15/66/2 | 20/12/56/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/-3/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/+2 | 大 |
| 2 | 8 | ビジョン | 32/29/70/13 | 24/20/66/10 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/-4/-3 | 大 |
| 2 | 9 | 耐地獄 | 35/33/70/10 | 27/23/56/11 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/+1 | 大 |
| 2 | 10 | プラズマ・ボルト | 38/36/75/15 | 30/20/56/12 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-16</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-19</b>/-3 | 大 |
| 2 | 11 | ファイア・ボール | 41/37/70/15 | 33/17/51/12 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-20</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-19</b>/-3 | 大 |
| 2 | 12 | 炎の刃 | 42/90/90/30 | 34/98/86/30 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/+8/-4/0 | 大 |
| 2 | 13 | 地獄の波動 | 43/58/80/0 | 35/23/86/100 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-8</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-35</b>/+6/+100 | 大 |
| 2 | 14 | 堕落 | 44/75/80/15 | 37/39/76/15 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-36</b>/-4/0 | 大 |
| 2 | 15 | デーモン召喚 | 47/111/90/30 | 40/91/91/40 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/-20/+1/+10 | 大 |
| 3 | 16 | 悪魔の目 | 習得不可 | 習得不可 |  |  |
| 3 | 17 | 悪魔のクローク | 習得不可 | 習得不可 |  |  |
| 3 | 18 | 溶岩流 | 習得不可 | 習得不可 |  |  |
| 3 | 19 | プラズマ球 | 習得不可 | 習得不可 |  |  |
| 3 | 20 | 悪魔変化 | 習得不可 | 習得不可 |  |  |
| 3 | 21 | 火炎破 | 習得不可 | 習得不可 |  |  |
| 3 | 22 | サキュバスの接吻 | 習得不可 | 習得不可 |  |  |
| 3 | 23 | 破滅の手 | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 不滅の肉体 | 習得不可 | 習得不可 |  |  |
| 4 | 25 | 狂気の円環 | 習得不可 | 習得不可 |  |  |
| 4 | 26 | ペット爆破 | 習得不可 | 習得不可 |  |  |
| 4 | 27 | グレーターデーモン召喚 | 習得不可 | 習得不可 |  |  |
| 4 | 28 | 炎の嵐 | 習得不可 | 習得不可 |  |  |
| 4 | 29 | 地獄嵐 | 習得不可 | 習得不可 |  |  |
| 4 | 30 | 深淵招来 | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 魔王変化 | 習得不可 | 習得不可 |  |  |

## 赤魔道師・破邪（段階 -2、2 冊目まで）

| 巻 | ID | 魔法 | 旧 Lv/MP/難/経 | 新 Lv/MP/難/経 | 差分 | |
|---|---|---|---|---|---|---|
| 1 | 0 | 光のしずく | 2/1/20/4 | 2/1/26/4 | 0/0/+6/0 |  |
| 1 | 1 | 邪悪存在感知 | 3/4/30/4 | 3/1/21/4 | 0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-9/0 | 大 |
| 1 | 2 | 開かれた道 | 9/10/33/4 | 9/7/39/4 | 0/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/+6/0 | 大 |
| 1 | 3 | 耐光耐暗 | 14/15/75/4 | 11/13/81/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/-2/+6/0 | 大 |
| 1 | 4 | 懲罰 | 16/12/60/6 | 12/8/46/6 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/0 | 大 |
| 1 | 5 | 入口 | 19/18/50/2 | 13/9/36/2 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-14</b>/0 | 大 |
| 1 | 6 | 身体浄化 | 25/21/60/4 | 21/14/61/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/+1/0 | 大 |
| 1 | 7 | 解呪 | 35/33/55/5 | 30/26/76/5 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/-7/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+21</b>/0 | 大 |
| 2 | 8 | 士気高揚 | 17/24/60/8 | 13/12/56/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-12</b>/-4/0 | 大 |
| 2 | 9 | 邪悪飛ばし | 27/30/55/8 | 23/20/61/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-10</b>/+6/0 | 大 |
| 2 | 10 | 聖なる光球 | 29/31/80/4 | 24/18/56/4 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-13</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-24</b>/0 | 大 |
| 2 | 11 | 啓明 | 32/29/70/8 | 25/20/66/8 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-7</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-9</b>/-4/0 | 大 |
| 2 | 12 | 対邪悪結界 | 40/38/70/10 | 36/30/66/10 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-4</b>/-8/-4/0 | 大 |
| 2 | 13 | 呪い退散 | 42/50/80/10 | 37/46/86/10 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-5</b>/-4/+6/0 | 大 |
| 2 | 14 | 太陽の槍 | 44/75/80/15 | 38/39/76/15 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-6</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-36</b>/-4/0 | 大 |
| 2 | 15 | 聖なる御言葉 | 48/71/80/20 | 45/46/91/20 | <b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-3</b>/<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">-25</b>/<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">+11</b>/0 | 大 |
| 3 | 16 | 聖なるオーラ | 習得不可 | 習得不可 |  |  |
| 3 | 17 | 悪魔祓い | 習得不可 | 習得不可 |  |  |
| 3 | 18 | 聖なる刃 | 習得不可 | 習得不可 |  |  |
| 3 | 19 | 熾天使の抱擁 | 習得不可 | 習得不可 |  |  |
| 3 | 20 | 裁きの雷 | 習得不可 | 習得不可 |  |  |
| 3 | 21 | 太陽降下 | 習得不可 | 習得不可 |  |  |
| 3 | 22 | 魔力消去 | 習得不可 | 習得不可 |  |  |
| 3 | 23 | 天使召喚 | 習得不可 | 習得不可 |  |  |
| 4 | 24 | 邪悪追放 | 習得不可 | 習得不可 |  |  |
| 4 | 25 | ハルマゲドン | 習得不可 | 習得不可 |  |  |
| 4 | 26 | 目には目を | 習得不可 | 習得不可 |  |  |
| 4 | 27 | 黒の防御円 | 習得不可 | 習得不可 |  |  |
| 4 | 28 | 神の怒り | 習得不可 | 習得不可 |  |  |
| 4 | 29 | 神雷 | 習得不可 | 習得不可 |  |  |
| 4 | 30 | 神威 | 習得不可 | 習得不可 |  |  |
| 4 | 31 | 神性変異 | 習得不可 | 習得不可 |  |  |

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/ClassMagicDefinitions.jsonc` の現行値と仮仕様の導出値の比較（仮仕様の試案から生成））。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-12-23 08:12 UTC · hengband `850059b4b6` · `tools/generate-wiki.mjs`
