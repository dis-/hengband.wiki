# ダンジョン一覧 / Dungeon List

変愚蛮怒のダンジョン定義。プレイヤーが荒野（ワールドマップ）の各地点から潜れる21のダンジョンを規定します。各ダンジョンは深さの範囲（最浅・最深階、1階=50フィート）、入場に必要なプレイヤーレベル、出現モンスターの種別制限、生成される巣（nest）・落し穴部屋（pit）の種類、床・壁の地形、そして地形生成を制御するフラグを持ちます。「鉄獄（Angband）」が本編の主ダンジョンで、最深127階（6350フィート）まで続きます。`final_floor` を持つダンジョンは最深階に守護者（ボスモンスター）や固定アーティファクト・アイテムが配置されます。`wild_y`/`wild_x` は荒野マップ上の入口座標です。

Dungeon definitions for Hengband. These govern the 21 dungeons the player can descend into from locations on the wilderness (overworld) map. Each dungeon specifies its depth range (min/max floor, where one floor = 50 feet), the minimum player level required to enter, restrictions on which monster kinds spawn, the kinds of monster nests and pits that can generate, floor and wall terrain, and flags controlling level generation. "Angband" (鉄獄) is the main dungeon of the game, running to a maximum of floor 127 (6350 feet). Dungeons with a `final_floor` place a guardian boss and/or fixed artifact/item on their deepest level. `wild_y`/`wild_x` are the entrance coordinates on the wilderness map.

| ID / ID | 名前 / Name | 深さ (最浅〜最深) / Depth (min–max) | 必要Lv / Min PL | 荒野座標 (y,x) / Wild (y,x) | 説明 / Description | 種別条件 / Filter mode | モンスター種別 / Monster kinds | 出現記号 / Symbols | 巣穴 (pit) / Pits | 巣 (nest) / Nests | 生成フラグ / Gen flags | 最深階配置 / Final floor | 良/優品率 / Good/Great % | 通常モンスター率 / Normal rate % |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 荒野<br>Wilderness | — | 0 | 0, 0 | 荒野<br>wilderness | 制限なし/No restriction |  |  |  |  |  | — | 75%/20% | 100 |
| 1 | 鉄獄<br>Angband | 1–127 | 30 | 40, 57 | 鉄獄への入り口<br>the entrance to the Dungeon of Angband | 制限なし/No restriction |  |  | オーク, トロル, 巨人, 狂気, シンボル(善), シンボル(悪), 教会, ドラゴン, デーモン, ダークエルフ | クローン, ゼリー, シンボル(善), シンボル(悪), ミミック, 狂気, 犬小屋, 動物園, 教会, アンデッド | 洞穴(巨大空洞), 水の川, 溶岩の川, 闘技場(障害物なし広間), 破壊された領域, カーテン, ガラスの部屋, 水の湖, 溶岩の湖, 瓦礫の湖, 樹木の湖, アーケード(店舗街), 酸の湖, 酸の川, 毒の湖, 毒の川 | — | 75%/20% | 100 |
| 2 | イークの洞穴<br>Yeek cave | 1–13 | 1 | 48, 5 | イークの住みかへと続く小さな洞穴<br>the entrance to the cave leading to the Yeek's den | いずれかを満たす/Match any flag |  | y |  |  | ヴォルトなし, 初心者向け, 洞窟 | guardian#237, object#426 | 75%/20% | 25 |
| 3 | オークの洞窟<br>Orc cave | 10–23 | 5 | 45, 30 | オークの洞窟へ続く薄暗いトンネル<br>a dark tunnel leading to an Orc Cave | いずれかを満たす/Match any flag | オーク, トロル | o, O, T | オーク, シンボル(善), シンボル(悪) | クローン, シンボル(善), シンボル(悪), 狂気, 犬小屋 | 洞窟, 水の川, 洞穴(巨大空洞), 樹木の湖, 破壊された領域, 最大 | guardian#373, object#148 | 75%/20% | 15 |
| 4 | 迷宮<br>Labyrinth | 10–18 | 1 | 57, 31 | 恐るべき奇妙な迷宮<br>the frightening entrance to the Labyrinth | 制限なし/No restriction |  |  |  |  | 迷路, 最小, 地図を忘れる | guardian#1034, object#354 | 75%/20% | 100 |
| 5 | 竜の住みか<br>Dragon's lair | 60–72 | 25 | 28, 74 | 竜の住みかへ続く大きく、薄暗い恐るべきトンネル<br>a big tunnel leading to a Dragon's Lair | いずれかを満たす/Match any flag | ドラゴン | d, D | トロル, 巨人, シンボル(悪), ドラゴン | クローン, 犬小屋, 動物園 | 最大, 溶岩の川, 洞穴(巨大空洞), 破壊された領域, 洞窟, 溶岩の湖, 樹木の湖, 瓦礫の湖, 酸の湖, 酸の川, 毒の湖, 毒の川 | — | 75%/20% | 15 |
| 6 | 墓地<br>Graveyard | 40–70 | 18 | 19, 85 | 墓地の地下への穴<br>a hole to the Graveyard underground | いずれかを満たす/Match any flag | アンデッド, 非生物 |  | 狂気, シンボル(悪), デーモン | クローン, ゼリー, シンボル(悪), ミミック, 狂気, 犬小屋, アンデッド | 水の川, 破壊された領域, 闘技場(障害物なし広間), 水の湖, 瓦礫の湖, 毒の湖, 毒の川 | guardian#804, artifact#89 | 75%/20% | 6 |
| 7 | 森<br>Forest | 15–32 | 5 | 53, 63 | 森へ続く草の道<br>a path leading to a Forest | いずれかを満たす/Match any flag | 動物, 森林に出現 | S, J, Z, # | オーク | ゼリー, ミミック, 犬小屋 | 扉なし, 水の川 | guardian#481, object#592 | 75%/20% | 23 |
| 8 | 火山<br>Volcano | 50–60 | 18 | 53, 13 | 火山の中心への穴<br>a hole to the center of the Volcano | いずれかを満たす/Match any flag | 火炎耐性(免疫), 飛行可能, 火山に出現 |  | オーク, トロル, 巨人, 狂気, シンボル(善), シンボル(悪), ドラゴン, デーモン | クローン, シンボル(善), シンボル(悪), ミミック, 狂気, 犬小屋, 動物園, アンデッド | 洞窟, 洞穴(巨大空洞), 溶岩の湖, 溶岩の川, 破壊された領域 | guardian#972, object#629 | 80%/30% | 0 |
| 9 | 地獄<br>Hell | 666–696 | 50 | 62, 94 | 地獄への階段<br>the stairway to Hell | 全条件を満たす/Match all flags | 火炎耐性(免疫), 邪悪 |  | 狂気, ドラゴン, デーモン | 動物園, アンデッド | 洞穴(巨大空洞), 溶岩の湖, 溶岩の川, クリア対象(勝利), 最大 | — | 90%/77% | 0 |
| 10 | 天界<br>Heaven | 555–585 | 50 | 2, 94 | 天界へと通じる道<br>the way to Heaven | 全条件を満たす/Match all flags | 善良 |  | 教会 | シンボル(善), 教会 | 水の川, クリア対象(勝利), 最大, ガラスの部屋 | — | 85%/35% | 0 |
| 11 | 水没した遺跡<br>Numenor | 55–75 | 30 | 27, 30 | 失われた地ヌメノールへの水没した道<br>a submerged way to the lost land of Numenor | いずれかを満たす/Match any flag | 泳ぐことができる, 飛行可能, 水棲生物, 海洋に出現 |  |  |  | 水の湖, 水の川, 破壊された領域 | guardian#854, artifact#107 | 80%/30% | 0 |
| 12 | 城<br>Castle | 20–65 | 30 | 34, 88 | 城<br>the entrance to the Castle | いずれかを満たす/Match any flag | デーモン | p, h, H, g | オーク, トロル, 巨人, 狂気, シンボル(善), シンボル(悪), 教会, デーモン, ダークエルフ | クローン, ゼリー, シンボル(善), シンボル(悪), ミミック, 狂気, 教会, アンデッド | 闘技場(障害物なし広間), 洞窟なし, カーテン, ガラスの部屋 | guardian#882 | 75%/20% | 25 |
| 13 | ルルイエ<br>R'lyeh | 80–96 | 45 | 3, 40 | ルルイエ<br>a way to R'lyeh | いずれかを満たす/Match any flag | デーモン, 狂気(正気を失わせる) |  | 狂気, シンボル(悪), ドラゴン, デーモン | クローン, ゼリー, シンボル(善), シンボル(悪), ミミック, 狂気, アンデッド | 闘技場(障害物なし広間), 大きい, 水の川, 水の湖, 酸の湖, 酸の川, 毒の湖, 毒の川 | guardian#857, artifact#129 | 75%/20% | 25 |
| 14 | 山<br>Mountain | 25–50 | 20 | 46, 76 | 山<br>a way leading to the mountain | いずれかを満たす/Match any flag | トロル, 巨人, 飛行可能, 動物, 山地に出現 | O, Y, H | オーク, トロル, 巨人, シンボル(善), シンボル(悪), ドラゴン | クローン, ゼリー, シンボル(善), シンボル(悪), ミミック, 犬小屋, 動物園 | 水の川, 洞窟, 洞穴(巨大空洞), 扉なし, 最大 | guardian#468, object#239 | 75%/20% | 25 |
| 15 | 金鉱<br>Mine | 75–80 | 50 | 23, 49 | 金鉱<br>the entrance to the Mine | いずれかを満たす/Match any flag |  | $ |  | ミミック | 水の川, 洞窟, 洞穴(巨大空洞), 最小, 溶岩の川, 破壊された領域, 酸の湖, 酸の川 | — | 80%/25% | 1 |
| 16 | 反魔法の洞窟<br>Anti-magic cave | 40–50 | 30 | 6, 84 | 反魔法の洞窟<br>the entrance to the cave filled with anti-magic cloud | 制限なし/No restriction |  |  | オーク, トロル, 巨人, 狂気, シンボル(善), シンボル(悪), 教会, ドラゴン, デーモン | クローン, シンボル(善), シンボル(悪), 狂気, 犬小屋, 動物園, 教会 | 洞穴(巨大空洞), 水の川, 溶岩の川, 闘技場(障害物なし広間), 破壊された領域, 水の湖, 溶岩の湖, 瓦礫の湖, 樹木の湖, 魔法禁止(反魔法) | — | 75%/20% | 0 |
| 17 | 反攻撃の洞窟<br>Anti-melee cave | 40–50 | 30 | 45, 47 | 反攻撃の洞窟<br>the entrance to the cave filled with restricting magical field | 制限なし/No restriction |  |  | オーク, トロル, 巨人, 狂気, シンボル(善), シンボル(悪), 教会, ドラゴン, デーモン | クローン, シンボル(善), シンボル(悪), 狂気, 犬小屋, 動物園, 教会 | 洞穴(巨大空洞), 水の川, 溶岩の川, 闘技場(障害物なし広間), 破壊された領域, ガラスの部屋, 水の湖, 溶岩の湖, 瓦礫の湖, 樹木の湖, 近接攻撃禁止 | — | 75%/20% | 0 |
| 18 | カメレオン洞<br>Chameleon cave | 30–45 | 30 | 52, 94 | カメレオンだけが棲息する洞窟<br>the entrance to the chameleon's den | いずれかを満たす/Match any flag | カメレオン |  |  |  | 洞穴(巨大空洞), 水の川, 溶岩の川, 闘技場(障害物なし広間), 破壊された領域, 水の湖, 溶岩の湖, 瓦礫の湖, 樹木の湖, カメレオン出現 | guardian#1041, object#617 | 75%/20% | 0 |
| 19 | 暗闇の洞窟<br>Dark cave | 55–72 | 30 | 12, 57 | 暗闇の洞窟<br>the dark entrance to the cave filled with magical darkness | 制限なし/No restriction |  |  | オーク, トロル, 巨人, 狂気, シンボル(善), シンボル(悪), 教会, ドラゴン, デーモン, ダークエルフ | クローン, ゼリー, シンボル(善), シンボル(悪), ミミック, 狂気, 犬小屋, 動物園, 教会, アンデッド | 洞穴(巨大空洞), 水の川, 溶岩の川, 闘技場(障害物なし広間), 破壊された領域, 小さい, ガラスの部屋, 水の湖, 溶岩の湖, 瓦礫の湖, 樹木の湖, 酸の湖, 酸の川, 毒の湖, 毒の川, 暗黒(照明なし) | guardian#803 | 80%/30% | 100 |
| 20 | ガラスの城<br>Glass castle | 40–60 | 30 | 40, 37 | ガラスの城<br>the entrance to the glass castle | いずれかを満たす/Match any flag | 透明, 光源を持つ(弱), 自身が発光(弱), 光源を持つ(強), 自身が発光(強), 暗黒を持つ(弱), 自身が暗黒(弱), 暗黒を持つ(強), 自身が暗黒(強) |  | 狂気, シンボル(善), シンボル(悪), 教会, ドラゴン, デーモン | クローン, シンボル(善), シンボル(悪), ミミック, 狂気, 教会, アンデッド | 闘技場(障害物なし広間), 洞窟なし, カーテン, ガラスの扉, ガラスの部屋 | — | 75%/20% | 0 |
---

### 凡例 / Legend

<details>
<summary>モンスター種別フィルタモード / Monster filter mode (5)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `NONE` | 制限なし | No restriction |
| `AND` | 全条件を満たす | Match all flags |
| `NAND` | 全条件は満たさない | Not all flags |
| `OR` | いずれかを満たす | Match any flag |
| `NOR` | いずれも満たさない | Match no flag |

</details>

<details>
<summary>モンスター種別フラグ / Monster kind flags (29)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `ANIMAL` | 動物 | Animal |
| `AQUATIC` | 水棲生物 | Aquatic |
| `CAN_FLY` | 飛行可能 | Can fly |
| `CAN_SWIM` | 泳ぐことができる | Can swim |
| `CHAMELEON` | カメレオン | Chameleon |
| `DEMON` | デーモン | Demon |
| `DRAGON` | ドラゴン | Dragon |
| `ELDRITCH_HORROR` | 狂気(正気を失わせる) | Eldritch horror |
| `EVIL` | 邪悪 | Evil |
| `GIANT` | 巨人 | Giant |
| `GOOD` | 善良 | Good |
| `IM_FIRE` | 火炎耐性(免疫) | Immune to fire |
| `INVISIBLE` | 透明 | Invisible |
| `NONLIVING` | 非生物 | Nonliving |
| `ORC` | オーク | Orc |
| `TROLL` | トロル | Troll |
| `UNDEAD` | アンデッド | Undead |
| `HAS_LITE_1` | 光源を持つ(弱) | Has light 1 |
| `HAS_LITE_2` | 光源を持つ(強) | Has light 2 |
| `HAS_DARK_1` | 暗黒を持つ(弱) | Has dark 1 |
| `HAS_DARK_2` | 暗黒を持つ(強) | Has dark 2 |
| `SELF_LITE_1` | 自身が発光(弱) | Self light 1 |
| `SELF_LITE_2` | 自身が発光(強) | Self light 2 |
| `SELF_DARK_1` | 自身が暗黒(弱) | Self dark 1 |
| `SELF_DARK_2` | 自身が暗黒(強) | Self dark 2 |
| `WILD_MOUNTAIN` | 山地に出現 | Wild: mountain |
| `WILD_OCEAN` | 海洋に出現 | Wild: ocean |
| `WILD_VOLCANO` | 火山に出現 | Wild: volcano |
| `WILD_WOOD` | 森林に出現 | Wild: wood |

</details>

<details>
<summary>落し穴部屋(pit)の種類 / Pit kinds (10)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `ORC` | オーク | Orc |
| `TROLL` | トロル | Troll |
| `GIANT` | 巨人 | Giant |
| `HORROR` | 狂気 | Lovecraftian |
| `SYMBOL_GOOD` | シンボル(善) | Symbol good |
| `SYMBOL_EVIL` | シンボル(悪) | Symbol evil |
| `CHAPEL` | 教会 | Chapel |
| `DRAGON` | ドラゴン | Dragon |
| `DEMON` | デーモン | Demon |
| `DARK_ELF` | ダークエルフ | Dark elf |

</details>

<details>
<summary>巣(nest)の種類 / Nest kinds (10)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `CLONE` | クローン | Clone |
| `JELLY` | ゼリー | Jelly |
| `SYMBOL_GOOD` | シンボル(善) | Symbol good |
| `SYMBOL_EVIL` | シンボル(悪) | Symbol evil |
| `MIMIC` | ミミック | Mimic |
| `HORROR` | 狂気 | Lovecraftian |
| `KENNEL` | 犬小屋 | Kennel |
| `ANIMAL` | 動物園 | Animal |
| `CHAPEL` | 教会 | Chapel |
| `UNDEAD` | アンデッド | Undead |

</details>

<details>
<summary>ダンジョン生成フラグ / Dungeon generation flags (33)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `ACID_RIVER` | 酸の川 | Acid river |
| `ARCADE` | アーケード(店舗街) | Arcade |
| `ARENA` | 闘技場(障害物なし広間) | Arena |
| `BEGINNER` | 初心者向け | Beginner |
| `CAVE` | 洞窟 | Cave |
| `CAVERN` | 洞穴(巨大空洞) | Cavern |
| `CHAMELEON` | カメレオン出現 | Chameleon |
| `CURTAIN` | カーテン | Curtain |
| `DARKNESS` | 暗黒(照明なし) | Darkness |
| `DESTROY` | 破壊された領域 | Destroyed area |
| `FORGET` | 地図を忘れる | Forget map |
| `GLASS_DOOR` | ガラスの扉 | Glass door |
| `GLASS_ROOM` | ガラスの部屋 | Glass room |
| `LAKE_ACID` | 酸の湖 | Acid lake |
| `LAKE_LAVA` | 溶岩の湖 | Lava lake |
| `LAKE_POISONOUS` | 毒の湖 | Poison lake |
| `LAKE_RUBBLE` | 瓦礫の湖 | Rubble lake |
| `LAKE_TREE` | 樹木の湖 | Tree lake |
| `LAKE_WATER` | 水の湖 | Water lake |
| `LARGE` | 大きい | Large |
| `LARGEST` | 最大 | Largest |
| `LAVA_RIVER` | 溶岩の川 | Lava river |
| `MAZE` | 迷路 | Maze |
| `NO_CAVE` | 洞窟なし | No cave |
| `NO_DOORS` | 扉なし | No doors |
| `NO_MAGIC` | 魔法禁止(反魔法) | No magic |
| `NO_MELEE` | 近接攻撃禁止 | No melee |
| `NO_VAULT` | ヴォルトなし | No vault |
| `POISONOUS_RIVER` | 毒の川 | Poison river |
| `SMALL` | 小さい | Small |
| `SMALLEST` | 最小 | Smallest |
| `WATER_RIVER` | 水の川 | Water river |
| `WINNER` | クリア対象(勝利) | Winner dungeon |

</details>

---

> 🤖 このページは `lib/edit/DungeonDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/DungeonDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-07-03 22:37 UTC · hengband `5ebae9734` · `tools/generate-wiki.mjs`
