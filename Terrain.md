# 地形一覧 / Terrain List

**地形定義 (Terrain)** は、ダンジョン・広域マップ・街を構成するすべてのマス目の種類を定義します。床・壁・鉱脈・扉・階段・トラップ・水/溶岩/毒沼などの液体、店舗・施設の入口、パターン、クエストの出入口といった全 190 種類の地形が含まれます。各地形は表示シンボル（文字・色・点灯状態）と、視界・射線の通し方、移動・飛行・水泳の可否、破壊・掘削・解除の対象になるか、といった多数の**特性フラグ**を持ちます。`interactions`（体当たり・解除・破壊などの行動後に変化する先の地形）や、トラップ種別・店舗/施設種別・扉/坑道の頑丈さ（power）などの付随情報も定義されます。

**Terrain definitions** describe every kind of grid that makes up the dungeon, wilderness, and towns. All 190 features are listed here: floors, walls, mineral veins, doors, staircases, traps, liquids (water, lava, poison/acid/cold puddles), shop and building entrances, the Pattern, and quest entrances/exits. Each terrain carries a display **symbol** (character, color, lit state) plus a set of **characteristic flags** that govern line-of-sight, projection, whether you can walk/fly/swim over it, and whether it can be bashed, tunneled, disarmed, or disintegrated. Supporting data includes `interactions` (what a grid turns into after actions such as bashing, disarming, or being destroyed) and details like trap type, shop/building type, and the toughness (power) of doors and veins.

| ID / ID | 記号 / Sym | 名称 / Name | キー / Key | 色 / Color | 点灯 / Lit | 表示優先 / Map Pri. | 擬態先 / Mimic | 特性フラグ / Flags | 種別/威力 / Type / Power | 行動後の変化 / Interactions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-32.svg" width="32" height="46" alt=" " title="  · White"> | 未知の地形<br>unknown grid | NONE | 白/White |  | 1 |  |  |  |  |
| 1 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-46.svg" width="32" height="46" alt="." title=". · White"> | 床<br>open floor | FLOOR | 白/White | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 床である, 飛行で通過可, テレポート先になれる |  |  |
| 2 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-46.svg" width="32" height="46" alt="." title=". · White"> | 隠れたトラップ<br>invisible trap | INVIS | 白/White | ○ | 2 | FLOOR | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 隠し扉/罠が潜む, トラップがある, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる |  | 破壊された後/When destroyed → \*FLOOR\*<br>隠し状態(擬態元)/Secret (hidden form) → INVIS |
| 3 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-59.svg" width="32" height="46" alt=";" title="; · Yellow"> | 守りのルーン<br>rune of protection | RUNE_PROTECTION | 黄/Yellow | ○ | 16 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 守りのルーン, 飛行で通過可, 分解属性の対象 |  | 破壊された後/When destroyed → \*FLOOR\* |
| 4 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-39.svg" width="32" height="46" alt="'" title="' · Light Brown"> | 開いたドア<br>open door | OPEN_DOOR | 明るい茶/Light Brown |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 閉じるコマンド対象, 飛行で通過可, 分解属性の対象, テレポート先になれる | door pow 0 | 破壊された後/When destroyed → \*FLOOR\*<br>閉じた後/After closing → CLOSED_DOOR |
| 5 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-39.svg" width="32" height="46" alt="'" title="' · Brown"> | 壊れたドア<br>broken door | BROKEN_DOOR | 茶/Brown (Umber) |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 走行時に足を止める対象, 常に記憶される, 閉じるコマンド対象, 飛行で通過可, 分解属性の対象, テレポート先になれる | door pow 0 | 破壊された後/When destroyed → \*FLOOR\* |
| 6 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-60.svg" width="32" height="46" alt="&lt;" title="&lt; · White"> | 上り階段<br>up staircase | UP_STAIR | 白/White | ○ | 35 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 階段がある, 上りに通じる, 破壊不能の永久地形, 飛行で通過可, テレポート先になれる |  | 坑道化時/As a shaft → SHAFT_UP |
| 7 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-62.svg" width="32" height="46" alt="&gt;" title="&gt; · White"> | 下り階段<br>down staircase | DOWN_STAIR | 白/White | ○ | 35 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 階段がある, 下りに通じる, 破壊不能の永久地形, 飛行で通過可, テレポート先になれる |  | 坑道化時/As a shaft → SHAFT_DOWN |
| 8 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-62.svg" width="32" height="46" alt="&gt;" title="&gt; · Yellow"> | クエスト入口<br>quest entrance | QUEST_ENTER | 黄/Yellow |  | 35 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 階段がある, 下りに通じる, 破壊不能の永久地形, 飛行で通過可, 特別な地形, クエストの入口, テレポート先になれる |  |  |
| 9 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-60.svg" width="32" height="46" alt="&lt;" title="&lt; · Yellow"> | クエスト出口<br>quest exit | QUEST_EXIT | 黄/Yellow |  | 35 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 階段がある, 上りに通じる, 破壊不能の永久地形, 飛行で通過可, 特別な地形, クエストの出口, テレポート先になれる |  |  |
| 10 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-62.svg" width="32" height="46" alt="&gt;" title="&gt; · Red"> | クエスト下り階段<br>quest down level | QUEST_DOWN | 赤/Red |  | 35 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 階段がある, 下りに通じる, 破壊不能の永久地形, 飛行で通過可, 特別な地形, クエスト関連, テレポート先になれる |  |  |
| 11 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-60.svg" width="32" height="46" alt="&lt;" title="&lt; · Red"> | クエスト上がり階段<br>quest up level | QUEST_UP | 赤/Red |  | 35 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 階段がある, 上りに通じる, 破壊不能の永久地形, 飛行で通過可, 特別な地形, クエスト関連, テレポート先になれる |  |  |
| 12 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-62.svg" width="32" height="46" alt="&gt;" title="&gt; · Green"> | 街の出口<br>town exit | TOWN_EXIT | 緑/Green |  | 35 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 階段がある, 下りに通じる, 破壊不能の永久地形, 飛行で通過可, テレポート先になれる |  |  |
| 13 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-60.svg" width="32" height="46" alt="&lt;" title="&lt; · Light Brown"> | 上り坑道<br>shaft up | SHAFT_UP | 明るい茶/Light Brown | ○ | 35 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 階段がある, 上りに通じる, 破壊不能の永久地形, 飛行で通過可, 坑道(2階層移動), テレポート先になれる |  |  |
| 14 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-62.svg" width="32" height="46" alt="&gt;" title="&gt; · Light Brown"> | 下り坑道<br>shaft down | SHAFT_DOWN | 明るい茶/Light Brown | ○ | 35 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 階段がある, 下りに通じる, 破壊不能の永久地形, 飛行で通過可, 坑道(2階層移動), テレポート先になれる |  |  |
| 16 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-94.svg" width="32" height="46" alt="^" title="^ · White"> | トラップ・ドア<br>trap door | TRAP_TRAPDOOR | 白/White | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 下りに通じる, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: 落とし戸/Trap door (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 17 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-94.svg" width="32" height="46" alt="^" title="^ · Gray"> | 落とし穴<br>pit | TRAP_PIT | 灰色/Gray (Slate) | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: 落とし穴/Pit (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 18 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-94.svg" width="32" height="46" alt="^" title="^ · Gray"> | 落とし穴<br>pit | TRAP_SPIKED_PIT | 灰色/Gray (Slate) | ○ | 2 | TRAP_PIT | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: スパイクの落とし穴/Spiked pit (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 19 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-94.svg" width="32" height="46" alt="^" title="^ · Gray"> | 落とし穴<br>pit | TRAP_POISON_PIT | 灰色/Gray (Slate) | ○ | 2 | TRAP_PIT | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: 毒針の落とし穴/Poison pit (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 20 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-94.svg" width="32" height="46" alt="^" title="^ · Light Green"> | 邪悪なルーン<br>evil rune | TRAP_TY_CURSE | 明るい緑/Light Green | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: テレポート・レベルの呪い(TYの呪い)/Ty curse (pow 5) | 破壊された後/When destroyed → \*FLOOR\*<br>罠発動後/After trap triggers → \*FLOOR\* |
| 21 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-94.svg" width="32" height="46" alt="^" title="^ · Orange"> | 奇妙なルーン<br>strange rune | TRAP_TELEPORT | オレンジ/Orange | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: テレポート/Teleport (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 22 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-94.svg" width="32" height="46" alt="^" title="^ · Brown"> | 焦げた場所<br>discolored spot | TRAP_FIRE | 茶/Brown (Umber) | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: 火炎/Fire (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 23 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-94.svg" width="32" height="46" alt="^" title="^ · Brown"> | 焦げた場所<br>discolored spot | TRAP_ACID | 茶/Brown (Umber) | ○ | 2 | TRAP_FIRE | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: 酸/Acid (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 24 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-94.svg" width="32" height="46" alt="^" title="^ · Red"> | ダーツ・トラップ<br>dart trap | TRAP_SLOW | 赤/Red | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: 減速(ダーツ)/Slow (dart) (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 25 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-94.svg" width="32" height="46" alt="^" title="^ · Red"> | ダーツ・トラップ<br>dart trap | TRAP_LOSE_STR | 赤/Red | ○ | 2 | TRAP_SLOW | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: 腕力減少(ダーツ)/Lose STR (dart) (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 26 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-94.svg" width="32" height="46" alt="^" title="^ · Red"> | ダーツ・トラップ<br>dart trap | TRAP_LOSE_DEX | 赤/Red | ○ | 2 | TRAP_SLOW | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: 器用さ減少(ダーツ)/Lose DEX (dart) (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 27 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-94.svg" width="32" height="46" alt="^" title="^ · Red"> | ダーツ・トラップ<br>dart trap | TRAP_LOSE_CON | 赤/Red | ○ | 2 | TRAP_SLOW | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: 耐久力減少(ダーツ)/Lose CON (dart) (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 28 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-94.svg" width="32" height="46" alt="^" title="^ · Green"> | ガス・トラップ<br>gas trap | TRAP_BLIND | 緑/Green | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: 盲目ガス/Blind (gas) (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 29 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-94.svg" width="32" height="46" alt="^" title="^ · Green"> | ガス・トラップ<br>gas trap | TRAP_CONFUSE | 緑/Green | ○ | 2 | TRAP_BLIND | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: 混乱ガス/Confuse (gas) (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 30 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-94.svg" width="32" height="46" alt="^" title="^ · Green"> | ガス・トラップ<br>gas trap | TRAP_POISON | 緑/Green | ○ | 2 | TRAP_BLIND | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: 毒ガス/Poison (gas) (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 31 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-94.svg" width="32" height="46" alt="^" title="^ · Green"> | ガス・トラップ<br>gas trap | TRAP_SLEEP | 緑/Green | ○ | 2 | TRAP_BLIND | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: 睡眠ガス/Sleep (gas) (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 32 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | ドア<br>door | CLOSED_DOOR | 明るい茶/Light Brown |  | 10 |  | 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 0<br>tunnel pow 0 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR<br>くさびを打った後/After spiking → JAMMED_DOOR_1 |
| 33 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | 鍵のかかったドア<br>locked door | LOCKED_DOOR_1 | 明るい茶/Light Brown |  | 10 | CLOSED_DOOR | 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 1<br>tunnel pow 1 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR<br>くさびを打った後/After spiking → JAMMED_DOOR_2<br>解除後/After disarming → CLOSED_DOOR |
| 34 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | 鍵のかかったドア<br>locked door | LOCKED_DOOR_2 | 明るい茶/Light Brown |  | 10 | CLOSED_DOOR | 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 2<br>tunnel pow 2 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR<br>くさびを打った後/After spiking → JAMMED_DOOR_3<br>解除後/After disarming → CLOSED_DOOR |
| 35 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | 鍵のかかったドア<br>locked door | LOCKED_DOOR_3 | 明るい茶/Light Brown |  | 10 | CLOSED_DOOR | 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 3<br>tunnel pow 3 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR<br>くさびを打った後/After spiking → JAMMED_DOOR_4<br>解除後/After disarming → CLOSED_DOOR |
| 36 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | 鍵のかかったドア<br>locked door | LOCKED_DOOR_4 | 明るい茶/Light Brown |  | 10 | CLOSED_DOOR | 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 4<br>tunnel pow 4 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR<br>くさびを打った後/After spiking → JAMMED_DOOR_5<br>解除後/After disarming → CLOSED_DOOR |
| 37 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | 鍵のかかったドア<br>locked door | LOCKED_DOOR_5 | 明るい茶/Light Brown |  | 10 | CLOSED_DOOR | 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 5<br>tunnel pow 5 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR<br>くさびを打った後/After spiking → JAMMED_DOOR_6<br>解除後/After disarming → CLOSED_DOOR |
| 38 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | 鍵のかかったドア<br>locked door | LOCKED_DOOR_6 | 明るい茶/Light Brown |  | 10 | CLOSED_DOOR | 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 6<br>tunnel pow 6 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR<br>くさびを打った後/After spiking → JAMMED_DOOR_7<br>解除後/After disarming → CLOSED_DOOR |
| 39 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | 鍵のかかったドア<br>locked door | LOCKED_DOOR_7 | 明るい茶/Light Brown |  | 10 | CLOSED_DOOR | 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 7<br>tunnel pow 7 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR<br>くさびを打った後/After spiking → JAMMED_DOOR_7<br>解除後/After disarming → CLOSED_DOOR |
| 40 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | くさびが打たれたドア<br>jammed door | JAMMED_DOOR_0 | 明るい茶/Light Brown |  | 10 | CLOSED_DOOR | 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 0<br>tunnel pow 0 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR<br>くさびを打った後/After spiking → JAMMED_DOOR_1 |
| 41 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | くさびが打たれたドア<br>jammed door | JAMMED_DOOR_1 | 明るい茶/Light Brown |  | 10 | CLOSED_DOOR | 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 1<br>tunnel pow 1 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR<br>くさびを打った後/After spiking → JAMMED_DOOR_2 |
| 42 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | くさびが打たれたドア<br>jammed door | JAMMED_DOOR_2 | 明るい茶/Light Brown |  | 10 | CLOSED_DOOR | 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 2<br>tunnel pow 2 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR<br>くさびを打った後/After spiking → JAMMED_DOOR_3 |
| 43 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | くさびが打たれたドア<br>jammed door | JAMMED_DOOR_3 | 明るい茶/Light Brown |  | 10 | CLOSED_DOOR | 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 3<br>tunnel pow 3 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR<br>くさびを打った後/After spiking → JAMMED_DOOR_4 |
| 44 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | くさびが打たれたドア<br>jammed door | JAMMED_DOOR_4 | 明るい茶/Light Brown |  | 10 | CLOSED_DOOR | 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 4<br>tunnel pow 4 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR<br>くさびを打った後/After spiking → JAMMED_DOOR_5 |
| 45 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | くさびが打たれたドア<br>jammed door | JAMMED_DOOR_5 | 明るい茶/Light Brown |  | 10 | CLOSED_DOOR | 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 5<br>tunnel pow 5 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR<br>くさびを打った後/After spiking → JAMMED_DOOR_6 |
| 46 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | くさびが打たれたドア<br>jammed door | JAMMED_DOOR_6 | 明るい茶/Light Brown |  | 10 | CLOSED_DOOR | 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 6<br>tunnel pow 6 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR<br>くさびを打った後/After spiking → JAMMED_DOOR_7 |
| 47 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | くさびが打たれたドア<br>jammed door | JAMMED_DOOR_7 | 明るい茶/Light Brown |  | 10 | CLOSED_DOOR | 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 7<br>tunnel pow 7 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR |
| 48 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-35.svg" width="32" height="46" alt="#" title="# · White"> | 隠しドア<br>secret door | SECRET_DOOR | 白/White |  | 10 | GRANITE | 隠し扉/罠が潜む, 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, 岩石溶解の対象, 通過可能, 分解属性の対象 | door pow 0<br>tunnel pow 0 | 破壊された後/When destroyed → \*FLOOR\*<br>隠し状態(擬態元)/Secret (hidden form) → CLOSED_DOOR<br>開けた後/After opening → OPEN_DOOR<br>体当たり後/After bashing → BROKEN_DOOR |
| 49 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-58.svg" width="32" height="46" alt=":" title=": · White"> | 岩石<br>pile of rubble | RUBBLE | 白/White | ○ | 2 |  | 常に記憶される, アイテムを含む, 岩石溶解の対象, 通過可能, 掘削コマンド対象, 分解属性の対象 | tunnel pow 10 | 破壊された後/When destroyed → \*FLOOR\* |
| 50 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-37.svg" width="32" height="46" alt="%" title="% · Gray"> | 溶岩の鉱脈<br>magma vein | MAGMA_VEIN | 灰色/Gray (Slate) | ○ | 2 |  | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 10 | 破壊された後/When destroyed → \*FLOOR\*<br>財宝を含む可能性/May contain gold → MAGMA_TREASURE |
| 51 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-37.svg" width="32" height="46" alt="%" title="% · White"> | 石英の鉱脈<br>quartz vein | QUARTZ_VEIN | 白/White | ○ | 2 |  | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 20 | 破壊された後/When destroyed → \*FLOOR\*<br>財宝を含む可能性/May contain gold → QUARTZ_TREASURE |
| 52 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-37.svg" width="32" height="46" alt="%" title="% · Gray"> | 溶岩の鉱脈(隠された財宝を含有)<br>magma vein with hidden treasure | MAGMA_HIDDEN | 灰色/Gray (Slate) | ○ | 2 | MAGMA_VEIN | 隠し扉/罠が潜む, 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 10 | 破壊された後/When destroyed → \*FLOOR\*<br>落とす財宝(ダイス)/Gold dropped (dice) → 1d1<br>隠し状態(擬態元)/Secret (hidden form) → MAGMA_TREASURE |
| 53 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-37.svg" width="32" height="46" alt="%" title="% · White"> | 石英の鉱脈(隠された財宝を含有)<br>quartz vein hidden treasure | QUARTZ_HIDDEN | 白/White | ○ | 2 | QUARTZ_VEIN | 隠し扉/罠が潜む, 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 20 | 破壊された後/When destroyed → \*FLOOR\*<br>落とす財宝(ダイス)/Gold dropped (dice) → 1d1<br>隠し状態(擬態元)/Secret (hidden form) → QUARTZ_TREASURE |
| 54 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-42.svg" width="32" height="46" alt="*" title="* · Orange"> | 財宝を含有した溶岩の鉱脈<br>magma vein with treasure | MAGMA_TREASURE | オレンジ/Orange | ○ | 2 |  | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 20 | 破壊された後/When destroyed → \*FLOOR\*<br>落とす財宝(ダイス)/Gold dropped (dice) → 1d1<br>隠された時/When re-hidden → MAGMA_HIDDEN |
| 55 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-42.svg" width="32" height="46" alt="*" title="* · Orange"> | 財宝を含有した石英の鉱脈<br>quartz vein with treasure | QUARTZ_TREASURE | オレンジ/Orange | ○ | 2 |  | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 20 | 破壊された後/When destroyed → \*FLOOR\*<br>落とす財宝(ダイス)/Gold dropped (dice) → 1d1<br>隠された時/When re-hidden → QUARTZ_HIDDEN |
| 56 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-35.svg" width="32" height="46" alt="#" title="# · White"> | 花崗岩の壁<br>granite wall | GRANITE | 白/White | ○ | 2 |  | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 40 | 破壊された後/When destroyed → \*FLOOR\* |
| 57 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-35.svg" width="32" height="46" alt="#" title="# · White"> | 花崗岩の壁<br>granite wall | GRANITE_INNER | 白/White | ○ | 2 | GRANITE | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 40 | 破壊された後/When destroyed → \*FLOOR\* |
| 58 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-35.svg" width="32" height="46" alt="#" title="# · White"> | 花崗岩の壁<br>granite wall | GRANITE_OUTER | 白/White | ○ | 2 | GRANITE | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 40 | 破壊された後/When destroyed → \*FLOOR\* |
| 59 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-35.svg" width="32" height="46" alt="#" title="# · White"> | 花崗岩の壁<br>granite wall | GRANITE_SOLID | 白/White | ○ | 2 | GRANITE | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 40 | 破壊された後/When destroyed → \*FLOOR\* |
| 60 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-35.svg" width="32" height="46" alt="#" title="# · Light Brown"> | 永久岩の壁<br>permanent wall | PERMANENT | 明るい茶/Light Brown | ○ | 5 |  | 常に記憶される, 壁である, 破壊不能の永久地形 | tunnel pow 0 | 永久解除時/When made non-permanent → GRANITE |
| 61 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-35.svg" width="32" height="46" alt="#" title="# · Light Brown"> | 永久岩の壁<br>permanent wall | PERMANENT_INNER | 明るい茶/Light Brown | ○ | 5 | PERMANENT | 常に記憶される, 壁である, 破壊不能の永久地形 | tunnel pow 0 | 永久解除時/When made non-permanent → GRANITE |
| 62 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-35.svg" width="32" height="46" alt="#" title="# · Light Brown"> | 永久岩の壁<br>permanent wall | PERMANENT_OUTER | 明るい茶/Light Brown | ○ | 5 | PERMANENT | 常に記憶される, 壁である, 破壊不能の永久地形 | tunnel pow 0 | 永久解除時/When made non-permanent → GRANITE |
| 63 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-35.svg" width="32" height="46" alt="#" title="# · Light Brown"> | 永久岩の壁<br>permanent wall | PERMANENT_SOLID | 明るい茶/Light Brown | ○ | 5 | PERMANENT | 常に記憶される, 壁である, 破壊不能の永久地形 | tunnel pow 0 | 永久解除時/When made non-permanent → GRANITE |
| 64 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-59.svg" width="32" height="46" alt=";" title="; · Light Red"> | 爆発ルーン<br>rune of explosion | RUNE_EXPLOSION | 明るい赤/Light Red | ○ | 16 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 飛行で通過可, 爆発のルーン, 分解属性の対象 |  | 破壊された後/When destroyed → \*FLOOR\* |
| 65 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-42.svg" width="32" height="46" alt="*" title="* · White"> | パターン出発点<br>Pattern startpoint | PATTERN_START | 白/White |  | 16 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 飛行で通過可 | pattern: パターンの開始/Pattern start |  |
| 66 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-42.svg" width="32" height="46" alt="*" title="* · Light Blue"> | パターンの一部<br>section of the Pattern | PATTERN_1 | 明るい青/Light Blue |  | 16 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 飛行で通過可 | pattern: パターン第1区画/Pattern tile 1 |  |
| 67 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-42.svg" width="32" height="46" alt="*" title="* · Blue"> | パターンの一部<br>section of the Pattern | PATTERN_2 | 青/Blue |  | 16 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 飛行で通過可 | pattern: パターン第2区画/Pattern tile 2 |  |
| 68 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-42.svg" width="32" height="46" alt="*" title="* · Light Blue"> | パターンの一部<br>section of the Pattern | PATTERN_3 | 明るい青/Light Blue |  | 16 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 飛行で通過可 | pattern: パターン第3区画/Pattern tile 3 |  |
| 69 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-42.svg" width="32" height="46" alt="*" title="* · Blue"> | パターンの一部<br>section of the Pattern | PATTERN_4 | 青/Blue |  | 16 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 飛行で通過可 | pattern: パターン第4区画/Pattern tile 4 |  |
| 70 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-42.svg" width="32" height="46" alt="*" title="* · Light Gray"> | パターンの一部<br>section of the Pattern | PATTERN_END | 明るい灰色/Light Gray |  | 16 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 飛行で通過可 | pattern: パターンの終点/Pattern end |  |
| 71 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-42.svg" width="32" height="46" alt="*" title="* · Light Gray"> | パターンの一部(discharged)<br>section of the Pattern (discharged) | PATTERN_OLD | 明るい灰色/Light Gray |  | 16 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 飛行で通過可 | pattern: 古いパターン/Old pattern |  |
| 72 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-42.svg" width="32" height="46" alt="*" title="* · White"> | パターン出口<br>Pattern exit | PATTERN_EXIT | 白/White |  | 16 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 飛行で通過可 | pattern: パターン・テレポート/Pattern teleport |  |
| 73 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-42.svg" width="32" height="46" alt="*" title="* · Dark Gray"> | 壊れたパターンの一部<br>corrupted section of the Pattern | PATTERN_CORRUPTED | 暗い灰色/Dark Gray |  | 16 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 飛行で通過可 | pattern: 壊れたパターン/Wrecked pattern |  |
| 74 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-49.svg" width="32" height="46" alt="1" title="1 · Light Brown"> | 雑貨屋<br>General Store | GENERAL_STORE | 明るい茶/Light Brown |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | store: 雑貨屋/General Store<br>door pow 0 |  |
| 75 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-50.svg" width="32" height="46" alt="2" title="2 · Gray"> | 防具屋<br>Armoury | ARMOURY | 灰色/Gray (Slate) |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | store: 防具屋/Armoury<br>door pow 0 |  |
| 76 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-51.svg" width="32" height="46" alt="3" title="3 · White"> | 武器専門店<br>Weaponsmith's Shop | WEAPON_SMITHS | 白/White |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | store: 武器専門店/Weaponsmith<br>door pow 0 |  |
| 77 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-52.svg" width="32" height="46" alt="4" title="4 · Green"> | 寺院<br>Temple | TEMPLE | 緑/Green |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | store: 寺院/Temple<br>door pow 0 |  |
| 78 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-53.svg" width="32" height="46" alt="5" title="5 · Blue"> | 錬金術の店<br>Alchemy Shop | ALCHEMY_SHOP | 青/Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | store: 錬金術の店/Alchemist<br>door pow 0 |  |
| 79 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-54.svg" width="32" height="46" alt="6" title="6 · Red"> | 魔法の店<br>Magic Shop | MAGIC_SHOP | 赤/Red |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | store: 魔法の店/Magic Shop<br>door pow 0 |  |
| 80 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-55.svg" width="32" height="46" alt="7" title="7 · Dark Gray"> | ブラック・マーケット<br>Black Market | BLACK_MARKET | 暗い灰色/Dark Gray |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | store: ブラックマーケット/Black Market<br>door pow 0 |  |
| 81 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-56.svg" width="32" height="46" alt="8" title="8 · Yellow"> | 我が家<br>Home | HOME | 黄/Yellow |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | store: 我が家/Home<br>door pow 0 |  |
| 82 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-57.svg" width="32" height="46" alt="9" title="9 · Orange"> | 書店<br>Bookstore | BOOKSTORE | オレンジ/Orange |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | store: 書店/Bookstore<br>door pow 0 |  |
| 83 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-126.svg" width="32" height="46" alt="~" title="~ · Blue"> | 深い水<br>deep water | DEEP_WATER | 青/Blue | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 常に記憶される, 水がある, 深い, 飛行で通過可, 泳いで通過可, テレポート先になれる |  |  |
| 84 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-126.svg" width="32" height="46" alt="~" title="~ · Light Blue"> | 浅い水の流れ<br>shallow water | SHALLOW_WATER | 明るい青/Light Blue | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 床である, 常に記憶される, 水がある, 浅い, 飛行で通過可, 泳いで通過可, テレポート先になれる |  |  |
| 85 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-126.svg" width="32" height="46" alt="~" title="~ · Red"> | 深い溶岩溜り<br>deep lava | DEEP_LAVA | 赤/Red |  | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 常に記憶される, 常に光っている, 溶岩がある, 深い, 飛行で通過可, テレポート先になれる |  |  |
| 86 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-126.svg" width="32" height="46" alt="~" title="~ · Orange"> | 浅い溶岩の流れ<br>shallow lava | SHALLOW_LAVA | オレンジ/Orange |  | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 常に記憶される, 溶岩がある, 浅い, 飛行で通過可, テレポート先になれる |  |  |
| 87 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-35.svg" width="32" height="46" alt="#" title="# · Dark Gray"> | 暗い穴<br>dark pit | DARK_PIT | 暗い灰色/Dark Gray |  | 1 |  | 視界が通る, 飛び道具が通過できる, 常に記憶される, 飛行で通過可, テレポート先になれる |  |  |
| 88 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-46.svg" width="32" height="46" alt="." title=". · Brown"> | 砂地<br>dirt | DIRT | 茶/Brown (Umber) | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 床である, 飛行で通過可, テレポート先になれる |  |  |
| 89 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-46.svg" width="32" height="46" alt="." title=". · Green"> | 草地<br>patch of grass | GRASS | 緑/Green | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 床である, 飛行で通過可, 植物が生えている, テレポート先になれる |  |  |
| 90 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-94.svg" width="32" height="46" alt="^" title="^ · Dark Gray"> | コンパクトルーン<br>compact rune | TRAP_TRAPS | 暗い灰色/Dark Gray | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: トラップ召喚/Summon traps (pow 5) | 破壊された後/When destroyed → \*FLOOR\*<br>罠発動後/After trap triggers → \*FLOOR\* |
| 91 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-94.svg" width="32" height="46" alt="^" title="^ · Light Red"> | 警報装置<br>alarm | TRAP_ALARM | 明るい赤/Light Red | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: 警報/Alarm (pow 5) | 破壊された後/When destroyed → \*FLOOR\* |
| 92 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-94.svg" width="32" height="46" alt="^" title="^ · White"> | 開門スイッチ<br>wall opening trap | TRAP_OPEN | 白/White | ○ | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: 開放(周囲の壁破壊)/Open (wall-breaker) (pow 100) | 破壊された後/When destroyed → \*FLOOR\* |
| 93 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-58.svg" width="32" height="46" alt=":" title=": · Light Green"> | 花<br>flower | FLOWER | 明るい緑/Light Green | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 床である, 常に記憶される, 飛行で通過可, 植物が生えている, 分解属性の対象, テレポート先になれる |  | 破壊された後/When destroyed → GRASS |
| 94 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-58.svg" width="32" height="46" alt=":" title=": · Green"> | 草むら<br>brake | BRAKE | 緑/Green | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 床である, 常に記憶される, 飛行で通過可, 植物が生えている, 分解属性の対象, テレポート先になれる |  | 破壊された後/When destroyed → GRASS |
| 95 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-48.svg" width="32" height="46" alt="0" title="0 · Violet"> | 博物館<br>Museum | MUSEUM | 紫/Violet |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | store: 博物館/Museum<br>door pow 0 |  |
| 96 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-35.svg" width="32" height="46" alt="#" title="# · Light Green"> | 木<br>tree | TREE | 明るい緑/Light Green | ○ | 2 |  | 移動可能, モンスター配置可, アイテムを落とせる, 常に記憶される, 自動移動で迂回, 飛行で通過可, 木が生えている, 植物が生えている, 分解属性の対象 | tunnel pow 10 | 破壊された後/When destroyed → GRASS |
| 97 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-94.svg" width="32" height="46" alt="^" title="^ · Orange"> | 山脈<br>mountain chain | MOUNTAIN | オレンジ/Orange | ○ | 5 |  | 常に記憶される, 壁である, 破壊不能の永久地形, 山地形(広域), テレポート先になれる, モンスター配置可, 飛行で通過可, 自動移動で迂回 | tunnel pow 0 | 永久解除時/When made non-permanent → \*INNER\* |
| 98 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-94.svg" width="32" height="46" alt="^" title="^ · Orange"> | 山脈(壁)<br>mountain chain (wall) | MOUNTAIN_WALL | オレンジ/Orange | ○ | 5 | MOUNTAIN | 常に記憶される, 壁である, 破壊不能の永久地形 | tunnel pow 0 | 永久解除時/When made non-permanent → \*INNER\* |
| 128 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | 建物<br>Building | BUILDING_0 | 明るい茶/Light Brown |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_00<br>door pow 0 |  |
| 129 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | 建物<br>Building | BUILDING_1 | 明るい茶/Light Brown |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_01<br>door pow 0 |  |
| 130 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-43.svg" width="32" height="46" alt="+" title="+ · Violet"> | 建物<br>Building | BUILDING_2 | 紫/Violet |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_02<br>door pow 0 |  |
| 131 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | 建物<br>Building | BUILDING_3 | 明るい茶/Light Brown |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_03<br>door pow 0 |  |
| 132 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | 建物<br>Building | BUILDING_4 | 明るい茶/Light Brown |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_04<br>door pow 0 |  |
| 133 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | 建物<br>Building | BUILDING_5 | 明るい茶/Light Brown |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_05<br>door pow 0 |  |
| 134 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-43.svg" width="32" height="46" alt="+" title="+ · Light Brown"> | 建物<br>Building | BUILDING_6 | 明るい茶/Light Brown |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_06<br>door pow 0 |  |
| 135 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-43.svg" width="32" height="46" alt="+" title="+ · Orange"> | 建物<br>Building | BUILDING_7 | オレンジ/Orange |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_07<br>door pow 0 |  |
| 136 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-43.svg" width="32" height="46" alt="+" title="+ · Light Red"> | 建物<br>Building | BUILDING_8 | 明るい赤/Light Red |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_08<br>door pow 0 |  |
| 137 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-43.svg" width="32" height="46" alt="+" title="+ · Light Green"> | 建物<br>Building | BUILDING_9 | 明るい緑/Light Green |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_09<br>door pow 0 |  |
| 138 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-43.svg" width="32" height="46" alt="+" title="+ · Violet"> | 建物<br>Building | BUILDING_10 | 紫/Violet |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_10<br>door pow 0 |  |
| 139 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-43.svg" width="32" height="46" alt="+" title="+ · Brown"> | 建物<br>Building | BUILDING_11 | 茶/Brown (Umber) |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_11<br>door pow 0 |  |
| 140 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | 建物<br>Building | BUILDING_12 | 白/White |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_12<br>door pow 0 |  |
| 141 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_13 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_13<br>door pow 0 |  |
| 142 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_14 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_14<br>door pow 0 |  |
| 143 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_15 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_15<br>door pow 0 |  |
| 144 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_16 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_16<br>door pow 0 |  |
| 145 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_17 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_17<br>door pow 0 |  |
| 146 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_18 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_18<br>door pow 0 |  |
| 147 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_19 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_19<br>door pow 0 |  |
| 148 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_20 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_20<br>door pow 0 |  |
| 149 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_21 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_21<br>door pow 0 |  |
| 150 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_22 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_22<br>door pow 0 |  |
| 151 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_23 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_23<br>door pow 0 |  |
| 152 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_24 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_24<br>door pow 0 |  |
| 153 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_25 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_25<br>door pow 0 |  |
| 154 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_26 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_26<br>door pow 0 |  |
| 155 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_27 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_27<br>door pow 0 |  |
| 156 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_28 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_28<br>door pow 0 |  |
| 157 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_29 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_29<br>door pow 0 |  |
| 158 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_30 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_30<br>door pow 0 |  |
| 159 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-43.svg" width="32" height="46" alt="+" title="+ · Light Blue"> | 建物<br>Building | BUILDING_31 | 明るい青/Light Blue |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 常に光っている | building: BUILDING_31<br>door pow 0 |  |
| 160 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-32.svg" width="32" height="46" alt=" " title="  · White"> |  | \*FLOOR\* | 白/White |  |  | FLOOR |  | convert: 床に変換/To floor |  |
| 161 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-32.svg" width="32" height="46" alt=" " title="  · White"> |  | \*WALL\* | 白/White |  |  | GRANITE |  | convert: 壁に変換/To wall |  |
| 162 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-32.svg" width="32" height="46" alt=" " title="  · White"> |  | \*INNER\* | 白/White |  |  | GRANITE |  | convert: 内壁に変換/To inner wall |  |
| 163 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-32.svg" width="32" height="46" alt=" " title="  · White"> |  | \*OUTER\* | 白/White |  |  | GRANITE |  | convert: 外壁に変換/To outer wall |  |
| 164 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-32.svg" width="32" height="46" alt=" " title="  · White"> |  | \*SOLID\* | 白/White |  |  | GRANITE |  | convert: 固い壁に変換/To solid wall |  |
| 165 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-32.svg" width="32" height="46" alt=" " title="  · White"> |  | \*STREAM1\* | 白/White |  |  | MAGMA_VEIN |  | convert: 鉱脈/流れに変換/To stream/vein |  |
| 166 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-32.svg" width="32" height="46" alt=" " title="  · White"> |  | \*STREAM2\* | 白/White |  |  | QUARTZ_VEIN |  | convert: 鉱脈/流れに変換/To stream/vein |  |
| 191 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-43.svg" width="32" height="46" alt="+" title="+ · Violet"> | 入場門<br>gate of arena | ARENA_GATE | 紫/Violet |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形 | building: BUILDING_02<br>door pow 0 |  |
| 192 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-42.svg" width="32" height="46" alt="*" title="* · Light Gray"> | 街<br>Town | TOWN | 明るい灰色/Light Gray |  | 35 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 破壊不能の永久地形, 飛行で通過可, 特別な地形, 街がある(広域), テレポート先になれる |  |  |
| 193 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-62.svg" width="32" height="46" alt="&gt;" title="&gt; · Violet"> | ダンジョンへの入口<br>entrance to dungeon | ENTRANCE | 紫/Violet |  | 35 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 階段がある, 下りに通じる, 破壊不能の永久地形, 飛行で通過可, 特別な地形, ダンジョン入口(広域), テレポート先になれる |  |  |
| 194 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-46.svg" width="32" height="46" alt="." title=". · Light Blue"> | 沼地<br>swamp | SWAMP | 明るい青/Light Blue | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 床である, 常に記憶される, 水がある, 浅い, 飛行で通過可, 泳いで通過可, テレポート先になれる |  |  |
| 195 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-42.svg" width="32" height="46" alt="*" title="* · Violet"> | 鏡<br>mirror | MIRROR | 紫/Violet | ○ | 16 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 飛行で通過可, 分解属性の対象, 鏡が張られている |  |  |
| 196 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-120.svg" width="32" height="46" alt="x" title="x · Dark Gray"> | 未知の地形 (未感知)<br>unknown grid (not detected) | UNDETECTED | 暗い灰色/Dark Gray |  | 1 |  |  |  |  |
| 197 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-94.svg" width="32" height="46" alt="^" title="^ · Violet"> | ハルマゲドン・トラップ<br>Armageddon trap | TRAP_ARMAGEDDON | 紫/Violet | ○ | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: ハルマゲドン召喚/Armageddon summon (pow 100) | 破壊された後/When destroyed → \*FLOOR\*<br>罠発動後/After trap triggers → \*FLOOR\* |
| 198 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-94.svg" width="32" height="46" alt="^" title="^ · Blue"> | ピラニア・トラップ<br>Piranha trap | TRAP_PIRANHA | 青/Blue | ○ | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 解除コマンド対象, 踏むと罠が発動, 飛行で通過可, 分解属性の対象, テレポート先になれる | trap: ピラニア(水路化)/Piranha (pow 100) | 破壊された後/When destroyed → \*FLOOR\*<br>罠発動後/After trap triggers → \*FLOOR\* |
| 199 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-46.svg" width="32" height="46" alt="." title=". · White"> | ガラスの床<br>glass floor | GLASS_FLOOR | 白/White | ○ | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 床である, 飛行で通過可, 分解属性の対象, テレポート先になれる, ガラス製 |  | 破壊された後/When destroyed → DARK_PIT |
| 200 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-39.svg" width="32" height="46" alt="'" title="' · White"> | 開いたガラスのドア<br>open glass door | OPEN_GLASS_DOOR | 白/White |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 走行時に足を止める対象, 常に記憶される, 閉じるコマンド対象, 飛行で通過可, 分解属性の対象, テレポート先になれる, ガラス製 | door pow 0 | 破壊された後/When destroyed → \*FLOOR\*<br>閉じた後/After closing → CLOSED_GLASS_DOOR |
| 201 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-39.svg" width="32" height="46" alt="'" title="' · Light Gray"> | 壊れたガラスのドア<br>broken glass door | BROKEN_GLASS_DOOR | 明るい灰色/Light Gray |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 走行時に足を止める対象, 常に記憶される, 閉じるコマンド対象, 飛行で通過可, 分解属性の対象, テレポート先になれる, ガラス製 | door pow 0 | 破壊された後/When destroyed → \*FLOOR\* |
| 202 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | ガラスのドア<br>glass door | CLOSED_GLASS_DOOR | 白/White |  | 10 |  | 視界が通る, 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 0<br>tunnel pow 0 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR<br>くさびを打った後/After spiking → JAMMED_GLASS_DOOR_1 |
| 203 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | 鍵のかかったガラスのドア<br>locked glass door | LOCKED_GLASS_DOOR_1 | 白/White |  | 10 | CLOSED_GLASS_DOOR | 視界が通る, 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 1<br>tunnel pow 1 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR<br>くさびを打った後/After spiking → JAMMED_GLASS_DOOR_2<br>解除後/After disarming → CLOSED_GLASS_DOOR |
| 204 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | 鍵のかかったガラスのドア<br>locked glass door | LOCKED_GLASS_DOOR_2 | 白/White |  | 10 | CLOSED_GLASS_DOOR | 視界が通る, 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 2<br>tunnel pow 2 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR<br>くさびを打った後/After spiking → JAMMED_GLASS_DOOR_3<br>解除後/After disarming → CLOSED_GLASS_DOOR |
| 205 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | 鍵のかかったガラスのドア<br>locked glass door | LOCKED_GLASS_DOOR_3 | 白/White |  | 10 | CLOSED_GLASS_DOOR | 視界が通る, 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 3<br>tunnel pow 3 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR<br>くさびを打った後/After spiking → JAMMED_GLASS_DOOR_4<br>解除後/After disarming → CLOSED_GLASS_DOOR |
| 206 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | 鍵のかかったガラスのドア<br>locked glass door | LOCKED_GLASS_DOOR_4 | 白/White |  | 10 | CLOSED_GLASS_DOOR | 視界が通る, 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 4<br>tunnel pow 4 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR<br>くさびを打った後/After spiking → JAMMED_GLASS_DOOR_5<br>解除後/After disarming → CLOSED_GLASS_DOOR |
| 207 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | 鍵のかかったガラスのドア<br>locked glass door | LOCKED_GLASS_DOOR_5 | 白/White |  | 10 | CLOSED_GLASS_DOOR | 視界が通る, 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 5<br>tunnel pow 5 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR<br>くさびを打った後/After spiking → JAMMED_GLASS_DOOR_6<br>解除後/After disarming → CLOSED_GLASS_DOOR |
| 208 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | 鍵のかかったガラスのドア<br>locked glass door | LOCKED_GLASS_DOOR_6 | 白/White |  | 10 | CLOSED_GLASS_DOOR | 視界が通る, 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 6<br>tunnel pow 6 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR<br>くさびを打った後/After spiking → JAMMED_GLASS_DOOR_7<br>解除後/After disarming → CLOSED_GLASS_DOOR |
| 209 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | 鍵のかかったガラスのドア<br>locked glass door | LOCKED_GLASS_DOOR_7 | 白/White |  | 10 | CLOSED_GLASS_DOOR | 視界が通る, 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 7<br>tunnel pow 7 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR<br>くさびを打った後/After spiking → JAMMED_GLASS_DOOR_7<br>解除後/After disarming → CLOSED_GLASS_DOOR |
| 210 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | くさびが打たれたガラスのドア<br>jammed glass door | JAMMED_GLASS_DOOR_0 | 白/White |  | 10 | CLOSED_GLASS_DOOR | 視界が通る, 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 0<br>tunnel pow 0 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → BROKEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR<br>くさびを打った後/After spiking → JAMMED_GLASS_DOOR_1 |
| 211 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | くさびが打たれたガラスのドア<br>jammed glass door | JAMMED_GLASS_DOOR_1 | 白/White |  | 10 | CLOSED_GLASS_DOOR | 視界が通る, 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 1<br>tunnel pow 1 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → BROKEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR<br>くさびを打った後/After spiking → JAMMED_GLASS_DOOR_2 |
| 212 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | くさびが打たれたガラスのドア<br>jammed glass door | JAMMED_GLASS_DOOR_2 | 白/White |  | 10 | CLOSED_GLASS_DOOR | 視界が通る, 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 2<br>tunnel pow 2 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → BROKEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR<br>くさびを打った後/After spiking → JAMMED_GLASS_DOOR_3 |
| 213 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | くさびが打たれたガラスのドア<br>jammed glass door | JAMMED_GLASS_DOOR_3 | 白/White |  | 10 | CLOSED_GLASS_DOOR | 視界が通る, 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 3<br>tunnel pow 3 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → BROKEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR<br>くさびを打った後/After spiking → JAMMED_GLASS_DOOR_4 |
| 214 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | くさびが打たれたガラスのドア<br>jammed glass door | JAMMED_GLASS_DOOR_4 | 白/White |  | 10 | CLOSED_GLASS_DOOR | 視界が通る, 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 4<br>tunnel pow 4 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → BROKEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR<br>くさびを打った後/After spiking → JAMMED_GLASS_DOOR_5 |
| 215 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | くさびが打たれたガラスのドア<br>jammed glass door | JAMMED_GLASS_DOOR_5 | 白/White |  | 10 | CLOSED_GLASS_DOOR | 視界が通る, 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 5<br>tunnel pow 5 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → BROKEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR<br>くさびを打った後/After spiking → JAMMED_GLASS_DOOR_6 |
| 216 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | くさびが打たれたガラスのドア<br>jammed glass door | JAMMED_GLASS_DOOR_6 | 白/White |  | 10 | CLOSED_GLASS_DOOR | 視界が通る, 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 6<br>tunnel pow 6 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → BROKEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR<br>くさびを打った後/After spiking → JAMMED_GLASS_DOOR_7 |
| 217 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-43.svg" width="32" height="46" alt="+" title="+ · White"> | くさびが打たれたガラスのドア<br>jammed glass door | JAMMED_GLASS_DOOR_7 | 白/White |  | 10 | CLOSED_GLASS_DOOR | 視界が通る, 走行時に足を止める対象, 常に記憶される, 体当たり対象, くさびを打てる, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | door pow 7<br>tunnel pow 7 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → BROKEN_GLASS_DOOR<br>体当たり後/After bashing → BROKEN_GLASS_DOOR |
| 218 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-35.svg" width="32" height="46" alt="#" title="# · White"> | ガラスの壁<br>glass wall | GLASS_WALL | 白/White | ○ | 2 |  | 視界が通る, 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | tunnel pow 40 | 破壊された後/When destroyed → \*FLOOR\* |
| 219 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-35.svg" width="32" height="46" alt="#" title="# · White"> | 永久ガラスの壁<br>permanent glass wall | PERMANENT_GLASS_WALL | 白/White | ○ | 5 |  | 常に記憶される, 視界が通る, 壁である, 破壊不能の永久地形, ガラス製 | tunnel pow 0 | 永久解除時/When made non-permanent → GLASS_WALL |
| 220 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-39.svg" width="32" height="46" alt="'" title="' · Red"> | 開いたカーテン<br>open curtain | OPEN_CURTAIN | 赤/Red |  | 10 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 走行時に足を止める対象, 常に記憶される, 閉じるコマンド対象, 飛行で通過可, 分解属性の対象, テレポート先になれる | door pow 0 | 破壊された後/When destroyed → \*FLOOR\*<br>閉じた後/After closing → CLOSED_CURTAIN |
| 221 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-39.svg" width="32" height="46" alt="'" title="' · Light Red"> | カーテン<br>curtain | CLOSED_CURTAIN | 明るい赤/Light Red |  | 10 |  | 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 走行時に足を止める対象, 常に記憶される, 開けるコマンド対象, 分解属性の対象, テレポート先になれる | door pow 0 | 破壊された後/When destroyed → \*FLOOR\*<br>開けた後/After opening → OPEN_CURTAIN |
| 222 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-58.svg" width="32" height="46" alt=":" title=": · White"> | 岩石<br>pile of rubble | RUBBLE_ON_SHALLOW_WATER | 白/White | ○ | 2 |  | 常に記憶される, アイテムを含む, 岩石溶解の対象, 通過可能, 掘削コマンド対象, 分解属性の対象 | tunnel pow 10 | 破壊された後/When destroyed → SHALLOW_WATER |
| 223 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-37.svg" width="32" height="46" alt="%" title="% · Gray"> | 溶岩の鉱脈<br>magma vein | MAGMA_VEIN_ON_SHALLOW_WATER | 灰色/Gray (Slate) | ○ | 2 |  | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 10 | 破壊された後/When destroyed → SHALLOW_WATER<br>財宝を含む可能性/May contain gold → MAGMA_TREASURE |
| 224 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-37.svg" width="32" height="46" alt="%" title="% · White"> | 石英の鉱脈<br>quartz vein | QUARTZ_VEIN_ON_SHALLOW_WATER | 白/White | ○ | 2 |  | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 20 | 破壊された後/When destroyed → SHALLOW_WATER<br>財宝を含む可能性/May contain gold → QUARTZ_TREASURE |
| 225 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-35.svg" width="32" height="46" alt="#" title="# · White"> | 花崗岩の壁<br>granite wall | GRANITE_ON_SHALLOW_WATER | 白/White | ○ | 2 |  | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 40 | 破壊された後/When destroyed → SHALLOW_WATER |
| 226 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-35.svg" width="32" height="46" alt="#" title="# · White"> | ガラスの壁<br>glass wall | GLASS_WALL_ON_SHALLOW_WATER | 白/White | ○ | 2 |  | 視界が通る, 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | tunnel pow 40 | 破壊された後/When destroyed → SHALLOW_WATER |
| 227 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-94.svg" width="32" height="46" alt="^" title="^ · Blue"> | 極低温帯<br>heavy cold zone | HEAVY_COLD_ZONE | 青/Blue |  | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 常に記憶される, 冷気溜まりがある, 深い, 飛行で通過可, テレポート先になれる |  |  |
| 228 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-94.svg" width="32" height="46" alt="^" title="^ · Light Blue"> | 低温帯<br>cold zone | COLD_ZONE | 明るい青/Light Blue |  | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 常に記憶される, 冷気溜まりがある, 浅い, 飛行で通過可, テレポート先になれる |  |  |
| 229 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-94.svg" width="32" height="46" alt="^" title="^ · Yellow"> | 高圧帯電帯<br>heavy electrical zone | HEAVY_ELECTRICAL_ZONE | 黄/Yellow |  | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 常に記憶される, 常に光っている, 帯電している, 深い, 飛行で通過可, テレポート先になれる |  |  |
| 230 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-94.svg" width="32" height="46" alt="^" title="^ · Orange"> | 帯電帯<br>electrical zone | ELECTRICAL_ZONE | オレンジ/Orange |  | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 常に記憶される, 帯電している, 浅い, 飛行で通過可, テレポート先になれる |  |  |
| 231 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-126.svg" width="32" height="46" alt="~" title="~ · Brown"> | 深い酸の沼<br>deep acid puddle | DEEP_ACID_PUDDLE | 茶/Brown (Umber) |  | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 常に記憶される, 酸溜まりがある, 深い, 飛行で通過可, テレポート先になれる |  |  |
| 232 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-126.svg" width="32" height="46" alt="~" title="~ · Light Brown"> | 浅い酸の沼<br>shallow acid puddle | SHALLOW_ACID_PUDDLE | 明るい茶/Light Brown |  | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 常に記憶される, 酸溜まりがある, 浅い, 飛行で通過可, テレポート先になれる |  |  |
| 233 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-126.svg" width="32" height="46" alt="~" title="~ · Green"> | 深い毒の沼<br>deep poisonous puddle | DEEP_POISONOUS_PUDDLE | 緑/Green |  | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, 常に記憶される, 毒溜まりがある, 深い, 飛行で通過可, テレポート先になれる |  |  |
| 234 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-126.svg" width="32" height="46" alt="~" title="~ · Light Green"> | 浅い毒の沼<br>shallow poisonous puddle | SHALLOW_POISONOUS_PUDDLE | 明るい緑/Light Green |  | 2 |  | 視界が通る, 飛び道具が通過できる, 移動可能, モンスター配置可, アイテムを落とせる, 常に記憶される, 毒溜まりがある, 浅い, 飛行で通過可, テレポート先になれる |  |  |
| 235 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-58.svg" width="32" height="46" alt=":" title=": · White"> | 岩石<br>pile of rubble | RUBBLE_ON_DEEP_WATER | 白/White | ○ | 2 |  | 常に記憶される, アイテムを含む, 岩石溶解の対象, 通過可能, 掘削コマンド対象, 分解属性の対象 | tunnel pow 10 | 破壊された後/When destroyed → DEEP_WATER |
| 236 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-37.svg" width="32" height="46" alt="%" title="% · Gray"> | 溶岩の鉱脈<br>magma vein | MAGMA_VEIN_ON_DEEP_WATER | 灰色/Gray (Slate) | ○ | 2 |  | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 10 | 破壊された後/When destroyed → DEEP_WATER<br>財宝を含む可能性/May contain gold → MAGMA_TREASURE |
| 237 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-37.svg" width="32" height="46" alt="%" title="% · White"> | 石英の鉱脈<br>quartz vein | QUARTZ_VEIN_ON_DEEP_WATER | 白/White | ○ | 2 |  | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 20 | 破壊された後/When destroyed → DEEP_WATER<br>財宝を含む可能性/May contain gold → QUARTZ_TREASURE |
| 238 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-35.svg" width="32" height="46" alt="#" title="# · White"> | 花崗岩の壁<br>granite wall | GRANITE_ON_DEEP_WATER | 白/White | ○ | 2 |  | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 40 | 破壊された後/When destroyed → DEEP_WATER |
| 239 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-35.svg" width="32" height="46" alt="#" title="# · White"> | ガラスの壁<br>glass wall | GLASS_WALL_ON_DEEP_WATER | 白/White | ○ | 2 |  | 視界が通る, 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象, ガラス製 | tunnel pow 40 | 破壊された後/When destroyed → DEEP_WATER |
| 240 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-42.svg" width="32" height="46" alt="*" title="* · Orange"> | 財宝を含有した石英の鉱脈<br>quartz vein with treasure | QUARTZ_TREASURE_2 | オレンジ/Orange | ○ | 2 |  | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 30 | 破壊された後/When destroyed → \*FLOOR\*<br>落とす財宝(ダイス)/Gold dropped (dice) → 2d2<br>隠された時/When re-hidden → QUARTZ_HIDDEN_2 |
| 241 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-42.svg" width="32" height="46" alt="*" title="* · Orange"> | 財宝を含有した石英の鉱脈<br>quartz vein with treasure | QUARTZ_TREASURE_3 | オレンジ/Orange | ○ | 2 |  | 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 30 | 破壊された後/When destroyed → \*FLOOR\*<br>落とす財宝(ダイス)/Gold dropped (dice) → 3d3<br>隠された時/When re-hidden → QUARTZ_HIDDEN_3 |
| 242 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-37.svg" width="32" height="46" alt="%" title="% · White"> | 石英の鉱脈(隠された財宝を含有)<br>quartz vein hidden treasure | QUARTZ_HIDDEN_2 | 白/White | ○ | 2 | QUARTZ_VEIN | 隠し扉/罠が潜む, 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 30 | 破壊された後/When destroyed → \*FLOOR\*<br>落とす財宝(ダイス)/Gold dropped (dice) → 2d2<br>隠し状態(擬態元)/Secret (hidden form) → QUARTZ_TREASURE_2 |
| 243 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-37.svg" width="32" height="46" alt="%" title="% · White"> | 石英の鉱脈(隠された財宝を含有)<br>quartz vein hidden treasure | QUARTZ_HIDDEN_3 | 白/White | ○ | 2 | QUARTZ_VEIN | 隠し扉/罠が潜む, 常に記憶される, 壁である, 岩石溶解の対象, 通過可能, 分解属性の対象 | tunnel pow 30 | 破壊された後/When destroyed → \*FLOOR\*<br>落とす財宝(ダイス)/Gold dropped (dice) → 3d3<br>隠し状態(擬態元)/Secret (hidden form) → QUARTZ_TREASURE_3 |
---

### 凡例 / Legend

<details>
<summary>表示色 / Display Colors (16)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `White` | 白 | White |
| `Light Brown` | 明るい茶 | Light Brown |
| `Light Blue` | 明るい青 | Light Blue |
| `Orange` | オレンジ | Orange |
| `Red` | 赤 | Red |
| `Green` | 緑 | Green |
| `Gray` | 灰色 | Gray (Slate) |
| `Violet` | 紫 | Violet |
| `Brown` | 茶 | Brown (Umber) |
| `Blue` | 青 | Blue |
| `Yellow` | 黄 | Yellow |
| `Light Green` | 明るい緑 | Light Green |
| `Dark Gray` | 暗い灰色 | Dark Gray |
| `Light Red` | 明るい赤 | Light Red |
| `Light Gray` | 明るい灰色 | Light Gray |
| `Black` | 黒 | Black |

</details>

<details>
<summary>地形特性フラグ / Terrain Characteristic Flags (56)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `LOS` | 視界が通る | Line of sight passes |
| `PROJECTION` | 飛び道具が通過できる | Projectiles pass through |
| `MOVE` | 移動可能 | Can be walked on |
| `PLACE` | モンスター配置可 | Monsters may be placed |
| `DROP` | アイテムを落とせる | Items may be dropped |
| `SECRET` | 隠し扉/罠が潜む | May hide a secret door/trap |
| `NOTICE` | 走行時に足を止める対象 | Interesting; stops running |
| `REMEMBER` | 常に記憶される | Always remembered |
| `OPEN` | 開けるコマンド対象 | Can be opened |
| `CLOSE` | 閉じるコマンド対象 | Can be closed |
| `BASH` | 体当たり対象 | Can be bashed |
| `SPIKE` | くさびを打てる | Can be spiked |
| `DISARM` | 解除コマンド対象 | Can be disarmed |
| `STORE` | 店舗の入口 | Shop entrance |
| `HAS_ITEM` | アイテムを含む | Contains an item |
| `TRAP` | トラップがある | Has a trap |
| `HIT_TRAP` | 踏むと罠が発動 | Triggers a trap when entered |
| `STAIRS` | 階段がある | Has stairs |
| `UP_STAIRS` | 上りに通じる | Leads upward |
| `DOWN_STAIRS` | 下りに通じる | Leads downward |
| `SHAFT` | 坑道(2階層移動) | Shaft (descends two levels) |
| `RUNE_PROTECTION` | 守りのルーン | Rune of protection |
| `RUNE_EXPLOSION` | 爆発のルーン | Explosive rune |
| `AVOID_RUN` | 自動移動で迂回 | Avoided when auto-running |
| `FLOOR` | 床である | Is a floor |
| `WALL` | 壁である | Is a wall |
| `PERMANENT` | 破壊不能の永久地形 | Indestructible / permanent |
| `GLOW` | 常に光っている | Always glowing |
| `WATER` | 水がある | Has water |
| `LAVA` | 溶岩がある | Has lava |
| `SHALLOW` | 浅い | Shallow |
| `DEEP` | 深い | Deep |
| `POISON_PUDDLE` | 毒溜まりがある | Poison puddle |
| `COLD_PUDDLE` | 冷気溜まりがある | Cold puddle |
| `ACID_PUDDLE` | 酸溜まりがある | Acid puddle |
| `ELEC_PUDDLE` | 帯電している | Electrified puddle |
| `STONE` | 岩石溶解の対象 | Subject to stone-to-mud |
| `CAN_FLY` | 飛行で通過可 | Can be flown over |
| `CAN_SWIM` | 泳いで通過可 | Can be swum |
| `CAN_PASS` | 通過可能 | Can pass through |
| `CAN_DIG` | 掘削コマンド対象 | Can be dug |
| `CAN_DISINTEGRATE` | 分解属性の対象 | Can be disintegrated |
| `TREE` | 木が生えている | Has a tree |
| `PLANT` | 植物が生えている | Has a plant |
| `MOUNTAIN` | 山地形(広域) | Mountain (wilderness) |
| `SPECIAL` | 特別な地形 | Special quest/dungeon grid |
| `QUEST` | クエスト関連 | Quest-related |
| `QUEST_ENTER` | クエストの入口 | Quest entrance |
| `QUEST_EXIT` | クエストの出口 | Quest exit |
| `BLDG` | 施設の入口 | Building entrance |
| `PATTERN` | パターンがある | Is part of the Pattern |
| `TOWN` | 街がある(広域) | Town (wilderness) |
| `ENTRANCE` | ダンジョン入口(広域) | Dungeon entrance (wilderness) |
| `MIRROR` | 鏡が張られている | Has a mage's mirror |
| `TELEPORTABLE` | テレポート先になれる | Valid teleport destination |
| `GLASS` | ガラス製 | Made of glass |

</details>

<details>
<summary>トラップ種別 / Trap Types (21)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `TRAPDOOR` | 落とし戸 | Trap door |
| `PIT` | 落とし穴 | Pit |
| `SPIKED_PIT` | スパイクの落とし穴 | Spiked pit |
| `POISON_PIT` | 毒針の落とし穴 | Poison pit |
| `TY_CURSE` | テレポート・レベルの呪い(TYの呪い) | Ty curse |
| `TELEPORT` | テレポート | Teleport |
| `FIRE` | 火炎 | Fire |
| `ACID` | 酸 | Acid |
| `SLOW` | 減速(ダーツ) | Slow (dart) |
| `LOSE_STR` | 腕力減少(ダーツ) | Lose STR (dart) |
| `LOSE_DEX` | 器用さ減少(ダーツ) | Lose DEX (dart) |
| `LOSE_CON` | 耐久力減少(ダーツ) | Lose CON (dart) |
| `BLIND` | 盲目ガス | Blind (gas) |
| `CONFUSE` | 混乱ガス | Confuse (gas) |
| `POISON` | 毒ガス | Poison (gas) |
| `SLEEP` | 睡眠ガス | Sleep (gas) |
| `TRAPS` | トラップ召喚 | Summon traps |
| `ALARM` | 警報 | Alarm |
| `OPEN` | 開放(周囲の壁破壊) | Open (wall-breaker) |
| `ARMAGEDDON` | ハルマゲドン召喚 | Armageddon summon |
| `PIRANHA` | ピラニア(水路化) | Piranha |

</details>

<details>
<summary>店舗種別 / Shop Types (10)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `GENERAL` | 雑貨屋 | General Store |
| `ARMOURY` | 防具屋 | Armoury |
| `WEAPON` | 武器専門店 | Weaponsmith |
| `TEMPLE` | 寺院 | Temple |
| `ALCHEMIST` | 錬金術の店 | Alchemist |
| `MAGIC` | 魔法の店 | Magic Shop |
| `BLACK` | ブラックマーケット | Black Market |
| `HOME` | 我が家 | Home |
| `BOOK` | 書店 | Bookstore |
| `MUSEUM` | 博物館 | Museum |

</details>

<details>
<summary>パターン種別 / Pattern Grid Types (9)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `START` | パターンの開始 | Pattern start |
| `TILE_1` | パターン第1区画 | Pattern tile 1 |
| `TILE_2` | パターン第2区画 | Pattern tile 2 |
| `TILE_3` | パターン第3区画 | Pattern tile 3 |
| `TILE_4` | パターン第4区画 | Pattern tile 4 |
| `END` | パターンの終点 | Pattern end |
| `OLD` | 古いパターン | Old pattern |
| `TELEPORT` | パターン・テレポート | Pattern teleport |
| `WRECKED` | 壊れたパターン | Wrecked pattern |

</details>

<details>
<summary>生成時の変換種別 / Generation Convert Types (6)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `FLOOR` | 床に変換 | To floor |
| `WALL` | 壁に変換 | To wall |
| `INNER` | 内壁に変換 | To inner wall |
| `OUTER` | 外壁に変換 | To outer wall |
| `SOLID` | 固い壁に変換 | To solid wall |
| `STREAM` | 鉱脈/流れに変換 | To stream/vein |

</details>

<details>
<summary>行動キー(変化条件) / Interaction Keys (13)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `BASH` | 体当たり後 | After bashing |
| `CLOSE` | 閉じた後 | After closing |
| `OPEN` | 開けた後 | After opening |
| `DISARM` | 解除後 | After disarming |
| `SPIKE` | くさびを打った後 | After spiking |
| `DESTROYED` | 破壊された後 | When destroyed |
| `HIT_TRAP` | 罠発動後 | After trap triggers |
| `SECRET` | 隠し状態(擬態元) | Secret (hidden form) |
| `ENSECRET` | 隠された時 | When re-hidden |
| `UNPERM` | 永久解除時 | When made non-permanent |
| `SHAFT` | 坑道化時 | As a shaft |
| `DROP_GOLD` | 落とす財宝(ダイス) | Gold dropped (dice) |
| `MAY_HAVE_GOLD` | 財宝を含む可能性 | May contain gold |

</details>

---

> 🤖 このページは `lib/edit/TerrainDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/TerrainDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
