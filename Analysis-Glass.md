# ガラス地形

[← 解析 / Analysis](Analysis)

## ガラス地形

変愚蛮怒には「ガラス製」の地形が複数存在し、通常の壁・ドア・床とは異なる独自の挙動を持つ。これらの地形は共通して `GLASS` 特性フラグを持ち、このフラグが「光・視線を通す」「特定の手段でのみ破壊できる」といった性質を与える。ガラス地形は主に「ガラス部屋」（`GLASS_ROOM` を持つダンジョン、または部屋タイプ `GLASS`）やヴォールト内に生成される。

## GLASS フラグの効果

`GLASS` フラグ（`TerrainCharacteristics::GLASS`、内部値 112）は「ガラス製の地形である」ことを示す。ソース上で確認できる効果は次のとおり。

| 効果 | 内容 | 確認できるソース |
|---|---|---|
| 分解属性による破砕 | 通常の壁破壊処理では壊れず、地形が持つ他フラグに応じた破壊アクション時に `CRASH_GLASS` アクションが発生し、破片（後述）が飛散する | `src/system/terrain/terrain-definition.cpp`、`src/grid/grid.cpp` |
| 破片の飛散 | ガラス地形が `CRASH_GLASS` を伴って破壊されると、その地点から破片（シャーズ属性）が放射される | `src/grid/grid.cpp` |
| 破砕音 | 破壊・トンネル・体当たり・こじ開け時に専用のガラス破砕音（`SoundKind::GLASS`）が鳴る | `src/action/tunnel-execution.cpp`、`src/action/open-close-execution.cpp`、`src/monster-floor/monster-move.cpp` |
| シャーズ／ロケットで破壊可能 | シャーズ（破片）またはロケット属性の一定以上のダメージで割れて破壊される | `src/effect/effect-feature.cpp` |
| 轟音で破壊可能 | 轟音（サウンド）属性の一定以上のダメージで割れて破壊される | `src/effect/effect-feature.cpp` |
| モンスターの破壊制限 | ガラス地形は、体力が一定以上あるか愚鈍なモンスターでないと壊せない | `src/monster-floor/monster-move.cpp` |
| 食べたときの味 | 地形を食べる変異能力で、ガラス地形は「ガラスの味は好きじゃない！」となり栄養にならない | `src/mutation/mutation-techniques.cpp` |

なお `GLASS` フラグ自体は「視線を通す」性質を直接与えるものではない。視線・投射を通す挙動は、各ガラス地形が別途持つ `LOS`（視界が通る）・`PROJECTION`（飛び道具が通過できる）フラグによって成立している（後述の一覧参照）。ガラス地形はいずれも `LOS` を持つため、壁・ドアであっても向こう側が見通せる。

## 魔法による破壊のしきい値

魔法でガラス地形を割る場合、ダメージ属性ごとに必要ダメージが決まっている。永久地形（`PERMANENT` を持つ「永久ガラスの壁」など）は魔法でも破壊できない。

| 属性 | 破壊に必要な最低ダメージ | 破壊後 | 確認できるソース |
|---|---|---|---|
| シャーズ（破片） | 50 以上 | `STONE`（岩石溶解）扱いで破壊 | `src/effect/effect-feature.cpp` |
| ロケット | 50 以上 | 同上 | `src/effect/effect-feature.cpp` |
| 轟音（サウンド） | 200 以上 | 同上 | `src/effect/effect-feature.cpp` |

上記いずれも、対象地形が `GLASS` を持たない、または `PERMANENT` を持つ場合は破壊されない。破壊時にはガラス破砕音が鳴り、既知の地形であればその地形が砕けた旨のメッセージが表示される。

## 破片（ガラスシャーズ）

ガラス地形が破壊アクション（`CRASH_GLASS`）を伴って壊れると、その地点を中心に破片が飛散する。破片はシャーズ属性の投射として扱われ、発生要因は内部的に「破壊されたガラス地形の破片」（`PROJECT_WHO_GLASS_SHARDS`）として区別される。プレイヤーが被弾した場合、killer 表記は「ガラスの破片」となる。

- 破片のダメージは、現在のダンジョン階層（最大 100 で頭打ち）を 4 で割った値。
- 射程は 1（発生マスに隣接する範囲）。

（`src/grid/grid.cpp`、`src/spell/spells-util.h`、`src/effect/effect-player.cpp` で確認）

## ガラス地形の一覧

`TerrainDefinitions.jsonc` 上で `GLASS` フラグを持つ地形は以下のとおり。「壁貫通」欄の `CAN_PASS` は、壁抜け能力を持つ存在がその地形を通過できることを示すフラグである。ドアの `power` は錠・くさびの強度、`tunnel power` は掘削の必要強度を示す。

| ID | キー | 名称（日本語） | 記号 | 主なフラグ | 破壊後の地形 |
|---|---|---|---|---|---|
| 199 | GLASS_FLOOR | ガラスの床 | `.` | LOS, PROJECTION, MOVE, FLOOR, CAN_FLY, CAN_DISINTEGRATE, TELEPORTABLE, GLASS | DARK_PIT（暗い落とし穴） |
| 200 | OPEN_GLASS_DOOR | 開いたガラスのドア | `'` | LOS, CLOSE, CAN_FLY, CAN_DISINTEGRATE, TELEPORTABLE, GLASS | \*FLOOR\* |
| 201 | BROKEN_GLASS_DOOR | 壊れたガラスのドア | `'` | LOS, CLOSE, CAN_FLY, CAN_DISINTEGRATE, TELEPORTABLE, GLASS | \*FLOOR\* |
| 202 | CLOSED_GLASS_DOOR | ガラスのドア | `+` | LOS, OPEN, BASH, SPIKE, STONE, CAN_PASS, CAN_DISINTEGRATE, GLASS | \*FLOOR\* |
| 203 | LOCKED_GLASS_DOOR_1 | 鍵のかかったガラスのドア | `+`（外見はガラスのドア） | LOS, OPEN, BASH, SPIKE, STONE, CAN_PASS, CAN_DISINTEGRATE, GLASS | \*FLOOR\* |
| 204 | LOCKED_GLASS_DOOR_2 | 鍵のかかったガラスのドア | `+`（同上） | 同上 | \*FLOOR\* |
| 205 | LOCKED_GLASS_DOOR_3 | 鍵のかかったガラスのドア | `+`（同上） | 同上 | \*FLOOR\* |
| 206 | LOCKED_GLASS_DOOR_4 | 鍵のかかったガラスのドア | `+`（同上） | 同上 | \*FLOOR\* |
| 218 | GLASS_WALL | ガラスの壁 | `#` | LOS, WALL, STONE, CAN_PASS, CAN_DISINTEGRATE, GLASS | \*FLOOR\* |
| 219 | PERMANENT_GLASS_WALL | 永久ガラスの壁 | `#` | LOS, WALL, PERMANENT, GLASS | （UNPERM 時に GLASS_WALL 化） |
| 226 | GLASS_WALL_ON_SHALLOW_WATER | ガラスの壁 | `#` | LOS, WALL, STONE, CAN_PASS, CAN_DISINTEGRATE, GLASS | SHALLOW_WATER（浅い水） |
| 239 | GLASS_WALL_ON_DEEP_WATER | ガラスの壁 | `#` | LOS, WALL, STONE, CAN_PASS, CAN_DISINTEGRATE, GLASS | DEEP_WATER（深い水） |

補足:

- 鍵のかかったガラスのドア（203〜206）は、外見（mimic）が「ガラスのドア」に偽装されており、`door power`（錠の強度）がそれぞれ 1・2・3・4 と設定されている（`LOCKED_GLASS_DOOR_1` は 1、以降 2、3、4 と増加）。解除（DISARM）に成功すると通常の「ガラスのドア」に戻る。
- ガラスのドア系（202〜206）は、こじ開け（BASH）で「壊れたガラスのドア」、開錠（OPEN）で「開いたガラスのドア」、くさび打ち（SPIKE）で「固く閉ざされたガラスのドア」に変化する。
- ガラスの壁（218・226・239）は `tunnel power` が 40 と高く、掘削しにくい。破壊後は元の下地（何もなければ床、浅い水、深い水）に戻る。
- 永久ガラスの壁（219）は `PERMANENT` を持つため掘削・魔法いずれでも破壊できず、`tunnel power` は 0（掘削対象外）。

## 通行・視線・テレポートに関する挙動

- 視線・光: すべてのガラス地形が `LOS` を持ち、壁やドアであっても向こう側を見通せる。ガラスの床は加えて `PROJECTION` を持ち、投射（飛び道具・魔法）も通過する。
- 壁抜け: ガラスの壁・ガラスのドア（開いていないもの）は `CAN_PASS` を持ち、壁抜け能力を持つ存在の通過対象となる。
- テレポート先: ガラスの床・開いた／壊れたガラスのドアは `TELEPORTABLE` を持ち、テレポートの着地先になり得る（`src/grid/grid.cpp` の判定は `TELEPORTABLE` の有無で行われる）。閉じた・鍵のかかったガラスのドアやガラスの壁は `TELEPORTABLE` を持たないため着地先にならない。
- 飛行: ガラスの床・開いた／壊れたガラスのドアは `CAN_FLY` を持つ。

（本文中の数値・フラグはすべて `C:\hengband\lib\edit\TerrainDefinitions.jsonc` および `C:\hengband\src` 配下のソースで確認したもの。）

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/TerrainDefinitions.jsonc`, `src/system/enums/terrain/terrain-characteristics.h`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
