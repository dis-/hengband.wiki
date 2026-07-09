# ダンジョン一覧 / Dungeon List

変愚蛮怒のダンジョン定義。プレイヤーが荒野（ワールドマップ）の各地点から潜れる21のダンジョンを規定します。各ダンジョンは深さの範囲（最浅・最深階、1階=50フィート）、入場に必要なプレイヤーレベル、出現モンスターの種別制限、生成される巣（nest）・落し穴部屋（pit）の種類、床・壁の地形、そして地形生成を制御するフラグを持ちます。「鉄獄（Angband）」が本編の主ダンジョンで、最深127階（6350フィート）まで続きます。`final_floor` を持つダンジョンは最深階に守護者（ボスモンスター）や固定アーティファクト・アイテムが配置されます。`wild_y`/`wild_x` は荒野マップ上の入口座標です。

Dungeon definitions for Hengband. These govern the 21 dungeons the player can descend into from locations on the wilderness (overworld) map. Each dungeon specifies its depth range (min/max floor, where one floor = 50 feet), the minimum player level required to enter, restrictions on which monster kinds spawn, the kinds of monster nests and pits that can generate, floor and wall terrain, and flags controlling level generation. "Angband" (鉄獄) is the main dungeon of the game, running to a maximum of floor 127 (6350 feet). Dungeons with a `final_floor` place a guardian boss and/or fixed artifact/item on their deepest level. `wild_y`/`wild_x` are the entrance coordinates on the wilderness map.

[荒野](#dg-0) ・ [鉄獄](#dg-1) ・ [イークの洞穴](#dg-2) ・ [オークの洞窟](#dg-3) ・ [迷宮](#dg-4) ・ [竜の住みか](#dg-5) ・ [墓地](#dg-6) ・ [森](#dg-7) ・ [火山](#dg-8) ・ [地獄](#dg-9) ・ [天界](#dg-10) ・ [水没した遺跡](#dg-11) ・ [城](#dg-12) ・ [ルルイエ](#dg-13) ・ [山](#dg-14) ・ [金鉱](#dg-15) ・ [反魔法の洞窟](#dg-16) ・ [反攻撃の洞窟](#dg-17) ・ [カメレオン洞](#dg-18) ・ [暗闇の洞窟](#dg-19) ・ [ガラスの城](#dg-20)

<a name="dg-0"></a>

## 荒野 / Wilderness

> 荒野<br>wilderness

- **ID**: 0
- **必要Lv / Min PL**: 0
- **荒野座標 (y,x) / Wild (y,x)**: 0, 0
- **種別条件 / Filter mode**: 制限なし/No restriction
- **良/優品率 / Good/Great %**: 75%/20%
- **通常モンスター率 / Normal rate %**: 100

<a name="dg-1"></a>

## 鉄獄 / Angband

> 鉄獄への入り口<br>the entrance to the Dungeon of Angband

- **ID**: 1
- **深さ (最浅〜最深) / Depth (min–max)**: 1–127
- **必要Lv / Min PL**: 30
- **荒野座標 (y,x) / Wild (y,x)**: 40, 57
- **種別条件 / Filter mode**: 制限なし/No restriction
- **巣穴 (pit) / Pits**: オーク, トロル, 巨人, 狂気, シンボル(善), シンボル(悪), 教会, ドラゴン, デーモン, ダークエルフ
- **巣 (nest) / Nests**: クローン, ゼリー, シンボル(善), シンボル(悪), ミミック, 狂気, 犬小屋, 動物園, 教会, アンデッド
- **生成フラグ / Gen flags**: 洞穴(巨大空洞), 水の川, 溶岩の川, 闘技場(障害物なし広間), 破壊された領域, カーテン, ガラスの部屋, 水の湖, 溶岩の湖, 瓦礫の湖, 樹木の湖, アーケード(店舗街), 酸の湖, 酸の川, 毒の湖, 毒の川
- **良/優品率 / Good/Great %**: 75%/20%
- **通常モンスター率 / Normal rate %**: 100

<a name="dg-2"></a>

## イークの洞穴 / Yeek cave

> イークの住みかへと続く小さな洞穴<br>the entrance to the cave leading to the Yeek's den

- **ID**: 2
- **深さ (最浅〜最深) / Depth (min–max)**: 1–13
- **必要Lv / Min PL**: 1
- **荒野座標 (y,x) / Wild (y,x)**: 48, 5
- **種別条件 / Filter mode**: いずれかを満たす/Match any flag
- **出現記号 / Symbols**: y
- **生成フラグ / Gen flags**: ヴォルトなし, 初心者向け, 洞窟
- **最深階配置 / Final floor**: 守護者/Guardian: [イークの大王『ボルドール』 / Boldor, King of the Yeeks](Monster-237-boldor-king-of-the-yeeks) ・ 配置/Placed: 耐光耐暗の指輪 / Ring of Light and Darkness Resistance
- **良/優品率 / Good/Great %**: 75%/20%
- **通常モンスター率 / Normal rate %**: 25

<a name="dg-3"></a>

## オークの洞窟 / Orc cave

> オークの洞窟へ続く薄暗いトンネル<br>a dark tunnel leading to an Orc Cave

- **ID**: 3
- **深さ (最浅〜最深) / Depth (min–max)**: 10–23
- **必要Lv / Min PL**: 5
- **荒野座標 (y,x) / Wild (y,x)**: 45, 30
- **種別条件 / Filter mode**: いずれかを満たす/Match any flag
- **モンスター種別 / Monster kinds**: オーク, トロル
- **出現記号 / Symbols**: o, O, T
- **巣穴 (pit) / Pits**: オーク, シンボル(善), シンボル(悪)
- **巣 (nest) / Nests**: クローン, シンボル(善), シンボル(悪), 狂気, 犬小屋
- **生成フラグ / Gen flags**: 洞窟, 水の川, 洞穴(巨大空洞), 樹木の湖, 破壊された領域, 最大
- **最深階配置 / Final floor**: 守護者/Guardian: [ウルク=ハイの大王『アゾグ』 / Azog, King of the Uruk-Hai](Monster-373-azog-king-of-the-uruk-hai) ・ 配置/Placed: 氷の指輪 / Ring of Ice
- **良/優品率 / Good/Great %**: 75%/20%
- **通常モンスター率 / Normal rate %**: 15

<a name="dg-4"></a>

## 迷宮 / Labyrinth

> 恐るべき奇妙な迷宮<br>the frightening entrance to the Labyrinth

- **ID**: 4
- **深さ (最浅〜最深) / Depth (min–max)**: 10–18
- **必要Lv / Min PL**: 1
- **荒野座標 (y,x) / Wild (y,x)**: 57, 31
- **種別条件 / Filter mode**: 制限なし/No restriction
- **生成フラグ / Gen flags**: 迷路, 最小, 地図を忘れる
- **最深階配置 / Final floor**: 守護者/Guardian: [『迷宮のミノタウロス』 / The Minotaur of the Labyrinth](Monster-1034-the-minotaur-of-the-labyrinth) ・ 配置/Placed: 帰還のロッド / Rod of Recall
- **良/優品率 / Good/Great %**: 75%/20%
- **通常モンスター率 / Normal rate %**: 100

<a name="dg-5"></a>

## 竜の住みか / Dragon's lair

> 竜の住みかへ続く大きく、薄暗い恐るべきトンネル<br>a big tunnel leading to a Dragon's Lair

- **ID**: 5
- **深さ (最浅〜最深) / Depth (min–max)**: 60–72
- **必要Lv / Min PL**: 25
- **荒野座標 (y,x) / Wild (y,x)**: 28, 74
- **種別条件 / Filter mode**: いずれかを満たす/Match any flag
- **モンスター種別 / Monster kinds**: ドラゴン
- **出現記号 / Symbols**: d, D
- **巣穴 (pit) / Pits**: トロル, 巨人, シンボル(悪), ドラゴン
- **巣 (nest) / Nests**: クローン, 犬小屋, 動物園
- **生成フラグ / Gen flags**: 最大, 溶岩の川, 洞穴(巨大空洞), 破壊された領域, 洞窟, 溶岩の湖, 樹木の湖, 瓦礫の湖, 酸の湖, 酸の川, 毒の湖, 毒の川
- **良/優品率 / Good/Great %**: 75%/20%
- **通常モンスター率 / Normal rate %**: 15

<a name="dg-6"></a>

## 墓地 / Graveyard

> 墓地の地下への穴<br>a hole to the Graveyard underground

- **ID**: 6
- **深さ (最浅〜最深) / Depth (min–max)**: 40–70
- **必要Lv / Min PL**: 18
- **荒野座標 (y,x) / Wild (y,x)**: 19, 85
- **種別条件 / Filter mode**: いずれかを満たす/Match any flag
- **モンスター種別 / Monster kinds**: アンデッド, 非生物
- **巣穴 (pit) / Pits**: 狂気, シンボル(悪), デーモン
- **巣 (nest) / Nests**: クローン, ゼリー, シンボル(悪), ミミック, 狂気, 犬小屋, アンデッド
- **生成フラグ / Gen flags**: 水の川, 破壊された領域, 闘技場(障害物なし広間), 水の湖, 瓦礫の湖, 毒の湖, 毒の川
- **最深階配置 / Final floor**: 守護者/Guardian: [エンペラー・リッチ『ベクナ』 / Vecna, the Emperor Lich](Monster-804-vecna-the-emperor-lich) ・ 配置/Placed: ★[シミター『ソウルソード』 / The Scimitar 'Soulsword'](Artifact-89-the-scimitar-soulsword)
- **良/優品率 / Good/Great %**: 75%/20%
- **通常モンスター率 / Normal rate %**: 6

<a name="dg-7"></a>

## 森 / Forest

> 森へ続く草の道<br>a path leading to a Forest

- **ID**: 7
- **深さ (最浅〜最深) / Depth (min–max)**: 15–32
- **必要Lv / Min PL**: 5
- **荒野座標 (y,x) / Wild (y,x)**: 53, 63
- **種別条件 / Filter mode**: いずれかを満たす/Match any flag
- **モンスター種別 / Monster kinds**: 動物, 森林に出現
- **出現記号 / Symbols**: S, J, Z, #
- **巣穴 (pit) / Pits**: オーク
- **巣 (nest) / Nests**: ゼリー, ミミック, 犬小屋
- **生成フラグ / Gen flags**: 扉なし, 水の川
- **最深階配置 / Final floor**: 守護者/Guardian: [闇の蜘蛛『シェロブ』 / Shelob, Spider of Darkness](Monster-481-shelob-spider-of-darkness) ・ 配置/Placed: 毒針 / Poison Needle
- **良/優品率 / Good/Great %**: 75%/20%
- **通常モンスター率 / Normal rate %**: 23

<a name="dg-8"></a>

## 火山 / Volcano

> 火山の中心への穴<br>a hole to the center of the Volcano

- **ID**: 8
- **深さ (最浅〜最深) / Depth (min–max)**: 50–60
- **必要Lv / Min PL**: 18
- **荒野座標 (y,x) / Wild (y,x)**: 53, 13
- **種別条件 / Filter mode**: いずれかを満たす/Match any flag
- **モンスター種別 / Monster kinds**: 火炎耐性(免疫), 飛行可能, 火山に出現
- **巣穴 (pit) / Pits**: オーク, トロル, 巨人, 狂気, シンボル(善), シンボル(悪), ドラゴン, デーモン
- **巣 (nest) / Nests**: クローン, シンボル(善), シンボル(悪), ミミック, 狂気, 犬小屋, 動物園, アンデッド
- **生成フラグ / Gen flags**: 洞窟, 洞穴(巨大空洞), 溶岩の湖, 溶岩の川, 破壊された領域
- **最深階配置 / Final floor**: 守護者/Guardian: [火竜山の魔竜『シューティングスター』 / Shooting Star the Red Dragon](Monster-972-shooting-star-the-red-dragon) ・ 配置/Placed: 魔力の嵐の杖 / Staff of Mana Storm
- **良/優品率 / Good/Great %**: 80%/30%
- **通常モンスター率 / Normal rate %**: 0

<a name="dg-9"></a>

## 地獄 / Hell

> 地獄への階段<br>the stairway to Hell

- **ID**: 9
- **深さ (最浅〜最深) / Depth (min–max)**: 666–696
- **必要Lv / Min PL**: 50
- **荒野座標 (y,x) / Wild (y,x)**: 62, 94
- **種別条件 / Filter mode**: 全条件を満たす/Match all flags
- **モンスター種別 / Monster kinds**: 火炎耐性(免疫), 邪悪
- **巣穴 (pit) / Pits**: 狂気, ドラゴン, デーモン
- **巣 (nest) / Nests**: 動物園, アンデッド
- **生成フラグ / Gen flags**: 洞穴(巨大空洞), 溶岩の湖, 溶岩の川, クリア対象(勝利), 最大
- **良/優品率 / Good/Great %**: 90%/77%
- **通常モンスター率 / Normal rate %**: 0

<a name="dg-10"></a>

## 天界 / Heaven

> 天界へと通じる道<br>the way to Heaven

- **ID**: 10
- **深さ (最浅〜最深) / Depth (min–max)**: 555–585
- **必要Lv / Min PL**: 50
- **荒野座標 (y,x) / Wild (y,x)**: 2, 94
- **種別条件 / Filter mode**: 全条件を満たす/Match all flags
- **モンスター種別 / Monster kinds**: 善良
- **巣穴 (pit) / Pits**: 教会
- **巣 (nest) / Nests**: シンボル(善), 教会
- **生成フラグ / Gen flags**: 水の川, クリア対象(勝利), 最大, ガラスの部屋
- **良/優品率 / Good/Great %**: 85%/35%
- **通常モンスター率 / Normal rate %**: 0

<a name="dg-11"></a>

## 水没した遺跡 / Numenor

> 失われた地ヌメノールへの水没した道<br>a submerged way to the lost land of Numenor

- **ID**: 11
- **深さ (最浅〜最深) / Depth (min–max)**: 55–75
- **必要Lv / Min PL**: 30
- **荒野座標 (y,x) / Wild (y,x)**: 27, 30
- **種別条件 / Filter mode**: いずれかを満たす/Match any flag
- **モンスター種別 / Monster kinds**: 泳ぐことができる, 飛行可能, 水棲生物, 海洋に出現
- **生成フラグ / Gen flags**: 水の湖, 水の川, 破壊された領域
- **最深階配置 / Final floor**: 守護者/Guardian: [ミドガルドの大蛇『ヨルムンガンド』 / Jormungand the Midgard Serpent](Monster-854-jormungand-the-midgard-serpent) ・ 配置/Placed: ★[憤怒の三叉槍 / The Trifurcate Spear of Wrath](Artifact-107-the-trifurcate-spear-of-wrath)
- **良/優品率 / Good/Great %**: 80%/30%
- **通常モンスター率 / Normal rate %**: 0

<a name="dg-12"></a>

## 城 / Castle

> 城<br>the entrance to the Castle

- **ID**: 12
- **深さ (最浅〜最深) / Depth (min–max)**: 20–65
- **必要Lv / Min PL**: 30
- **荒野座標 (y,x) / Wild (y,x)**: 34, 88
- **種別条件 / Filter mode**: いずれかを満たす/Match any flag
- **モンスター種別 / Monster kinds**: デーモン
- **出現記号 / Symbols**: p, h, H, g
- **巣穴 (pit) / Pits**: オーク, トロル, 巨人, 狂気, シンボル(善), シンボル(悪), 教会, デーモン, ダークエルフ
- **巣 (nest) / Nests**: クローン, ゼリー, シンボル(善), シンボル(悪), ミミック, 狂気, 教会, アンデッド
- **生成フラグ / Gen flags**: 闘技場(障害物なし広間), 洞窟なし, カーテン, ガラスの部屋
- **最深階配置 / Final floor**: 守護者/Guardian: [皇帝『レイザーク』 / Layzark, the Emperor](Monster-882-layzark-the-emperor)
- **良/優品率 / Good/Great %**: 75%/20%
- **通常モンスター率 / Normal rate %**: 25

<a name="dg-13"></a>

## ルルイエ / R'lyeh

> ルルイエ<br>a way to R'lyeh

- **ID**: 13
- **深さ (最浅〜最深) / Depth (min–max)**: 80–96
- **必要Lv / Min PL**: 45
- **荒野座標 (y,x) / Wild (y,x)**: 3, 40
- **種別条件 / Filter mode**: いずれかを満たす/Match any flag
- **モンスター種別 / Monster kinds**: デーモン, 狂気(正気を失わせる)
- **巣穴 (pit) / Pits**: 狂気, シンボル(悪), ドラゴン, デーモン
- **巣 (nest) / Nests**: クローン, ゼリー, シンボル(善), シンボル(悪), ミミック, 狂気, アンデッド
- **生成フラグ / Gen flags**: 闘技場(障害物なし広間), 大きい, 水の川, 水の湖, 酸の湖, 酸の川, 毒の湖, 毒の川
- **最深階配置 / Final floor**: 守護者/Guardian: [『偉大なるクトゥルフ』 / Great Cthulhu](Monster-857-great-cthulhu) ・ 配置/Placed: ★[万色ドラゴン・スケイルメイル『剣竜の鎧』 / The Multi-Hued Dragon Scale Mail 'Razorback'](Artifact-129-the-multi-hued-dragon-scale-mail-razorback)
- **良/優品率 / Good/Great %**: 75%/20%
- **通常モンスター率 / Normal rate %**: 25

<a name="dg-14"></a>

## 山 / Mountain

> 山<br>a way leading to the mountain

- **ID**: 14
- **深さ (最浅〜最深) / Depth (min–max)**: 25–50
- **必要Lv / Min PL**: 20
- **荒野座標 (y,x) / Wild (y,x)**: 46, 76
- **種別条件 / Filter mode**: いずれかを満たす/Match any flag
- **モンスター種別 / Monster kinds**: トロル, 巨人, 飛行可能, 動物, 山地に出現
- **出現記号 / Symbols**: O, Y, H
- **巣穴 (pit) / Pits**: オーク, トロル, 巨人, シンボル(善), シンボル(悪), ドラゴン
- **巣 (nest) / Nests**: クローン, ゼリー, シンボル(善), シンボル(悪), ミミック, 犬小屋, 動物園
- **生成フラグ / Gen flags**: 水の川, 洞窟, 洞穴(巨大空洞), 扉なし, 最大
- **最深階配置 / Final floor**: 守護者/Guardian: [大鷲王『ソロンドール』 / Thorondor](Monster-468-thorondor) ・ 配置/Placed: 新生の薬 / Potion of New Life
- **良/優品率 / Good/Great %**: 75%/20%
- **通常モンスター率 / Normal rate %**: 25

<a name="dg-15"></a>

## 金鉱 / Mine

> 金鉱<br>the entrance to the Mine

- **ID**: 15
- **深さ (最浅〜最深) / Depth (min–max)**: 75–80
- **必要Lv / Min PL**: 50
- **荒野座標 (y,x) / Wild (y,x)**: 23, 49
- **種別条件 / Filter mode**: いずれかを満たす/Match any flag
- **出現記号 / Symbols**: $
- **巣 (nest) / Nests**: ミミック
- **生成フラグ / Gen flags**: 水の川, 洞窟, 洞穴(巨大空洞), 最小, 溶岩の川, 破壊された領域, 酸の湖, 酸の川
- **良/優品率 / Good/Great %**: 80%/25%
- **通常モンスター率 / Normal rate %**: 1

<a name="dg-16"></a>

## 反魔法の洞窟 / Anti-magic cave

> 反魔法の洞窟<br>the entrance to the cave filled with anti-magic cloud

- **ID**: 16
- **深さ (最浅〜最深) / Depth (min–max)**: 40–50
- **必要Lv / Min PL**: 30
- **荒野座標 (y,x) / Wild (y,x)**: 6, 84
- **種別条件 / Filter mode**: 制限なし/No restriction
- **巣穴 (pit) / Pits**: オーク, トロル, 巨人, 狂気, シンボル(善), シンボル(悪), 教会, ドラゴン, デーモン
- **巣 (nest) / Nests**: クローン, シンボル(善), シンボル(悪), 狂気, 犬小屋, 動物園, 教会
- **生成フラグ / Gen flags**: 洞穴(巨大空洞), 水の川, 溶岩の川, 闘技場(障害物なし広間), 破壊された領域, 水の湖, 溶岩の湖, 瓦礫の湖, 樹木の湖, 魔法禁止(反魔法)
- **良/優品率 / Good/Great %**: 75%/20%
- **通常モンスター率 / Normal rate %**: 0

<a name="dg-17"></a>

## 反攻撃の洞窟 / Anti-melee cave

> 反攻撃の洞窟<br>the entrance to the cave filled with restricting magical field

- **ID**: 17
- **深さ (最浅〜最深) / Depth (min–max)**: 40–50
- **必要Lv / Min PL**: 30
- **荒野座標 (y,x) / Wild (y,x)**: 45, 47
- **種別条件 / Filter mode**: 制限なし/No restriction
- **巣穴 (pit) / Pits**: オーク, トロル, 巨人, 狂気, シンボル(善), シンボル(悪), 教会, ドラゴン, デーモン
- **巣 (nest) / Nests**: クローン, シンボル(善), シンボル(悪), 狂気, 犬小屋, 動物園, 教会
- **生成フラグ / Gen flags**: 洞穴(巨大空洞), 水の川, 溶岩の川, 闘技場(障害物なし広間), 破壊された領域, ガラスの部屋, 水の湖, 溶岩の湖, 瓦礫の湖, 樹木の湖, 近接攻撃禁止
- **良/優品率 / Good/Great %**: 75%/20%
- **通常モンスター率 / Normal rate %**: 0

<a name="dg-18"></a>

## カメレオン洞 / Chameleon cave

> カメレオンだけが棲息する洞窟<br>the entrance to the chameleon's den

- **ID**: 18
- **深さ (最浅〜最深) / Depth (min–max)**: 30–45
- **必要Lv / Min PL**: 30
- **荒野座標 (y,x) / Wild (y,x)**: 52, 94
- **種別条件 / Filter mode**: いずれかを満たす/Match any flag
- **モンスター種別 / Monster kinds**: カメレオン
- **生成フラグ / Gen flags**: 洞穴(巨大空洞), 水の川, 溶岩の川, 闘技場(障害物なし広間), 破壊された領域, 水の湖, 溶岩の湖, 瓦礫の湖, 樹木の湖, カメレオン出現
- **最深階配置 / Final floor**: 守護者/Guardian: [カメレオンの王 / Chameleon Lord](Monster-1041-chameleon-lord) ・ 配置/Placed: 突然変異の薬 / Potion of Polymorph
- **良/優品率 / Good/Great %**: 75%/20%
- **通常モンスター率 / Normal rate %**: 0

<a name="dg-19"></a>

## 暗闇の洞窟 / Dark cave

> 暗闇の洞窟<br>the dark entrance to the cave filled with magical darkness

- **ID**: 19
- **深さ (最浅〜最深) / Depth (min–max)**: 55–72
- **必要Lv / Min PL**: 30
- **荒野座標 (y,x) / Wild (y,x)**: 12, 57
- **種別条件 / Filter mode**: 制限なし/No restriction
- **巣穴 (pit) / Pits**: オーク, トロル, 巨人, 狂気, シンボル(善), シンボル(悪), 教会, ドラゴン, デーモン, ダークエルフ
- **巣 (nest) / Nests**: クローン, ゼリー, シンボル(善), シンボル(悪), ミミック, 狂気, 犬小屋, 動物園, 教会, アンデッド
- **生成フラグ / Gen flags**: 洞穴(巨大空洞), 水の川, 溶岩の川, 闘技場(障害物なし広間), 破壊された領域, 小さい, ガラスの部屋, 水の湖, 溶岩の湖, 瓦礫の湖, 樹木の湖, 酸の湖, 酸の川, 毒の湖, 毒の川, 暗黒(照明なし)
- **最深階配置 / Final floor**: 守護者/Guardian: [生ける虚無『ヌル』 / Null the Living Void](Monster-803-null-the-living-void)
- **良/優品率 / Good/Great %**: 80%/30%
- **通常モンスター率 / Normal rate %**: 100

<a name="dg-20"></a>

## ガラスの城 / Glass castle

> ガラスの城<br>the entrance to the glass castle

- **ID**: 20
- **深さ (最浅〜最深) / Depth (min–max)**: 40–60
- **必要Lv / Min PL**: 30
- **荒野座標 (y,x) / Wild (y,x)**: 40, 37
- **種別条件 / Filter mode**: いずれかを満たす/Match any flag
- **モンスター種別 / Monster kinds**: 透明, 光源を持つ(弱), 自身が発光(弱), 光源を持つ(強), 自身が発光(強), 暗黒を持つ(弱), 自身が暗黒(弱), 暗黒を持つ(強), 自身が暗黒(強)
- **巣穴 (pit) / Pits**: 狂気, シンボル(善), シンボル(悪), 教会, ドラゴン, デーモン
- **巣 (nest) / Nests**: クローン, シンボル(善), シンボル(悪), ミミック, 狂気, 教会, アンデッド
- **生成フラグ / Gen flags**: 闘技場(障害物なし広間), 洞窟なし, カーテン, ガラスの扉, ガラスの部屋
- **良/優品率 / Good/Great %**: 75%/20%
- **通常モンスター率 / Normal rate %**: 0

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
> 生成 / Generated: 2026-07-09 08:50 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
