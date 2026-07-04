## 概要

溶岩噴出属性（AttributeType::LAVA_FLOW）は、対象地点に溶岩を発生させる地形改変属性。威力（`dam`）に応じて浅い溶岩・深い溶岩を生成し分ける。ここでの `dam` は溶岩の種類を選ぶスイッチとして使われる。

## 地形への効果

`affect_feature()` の `case AttributeType::LAVA_FLOW` で処理される。

| 条件 | 結果 |
| --- | --- |
| 対象地形が PERMANENT 特性を持つ（永久地形） | 何もしない（`break`） |
| `dam == 1` かつ 対象が FLOOR 特性を持つ | `TerrainTag::SHALLOW_LAVA`（浅い溶岩）を設置 |
| `dam == 1` かつ 対象が FLOOR 特性を持たない | 何もしない（`break`） |
| `dam != 1` かつ `dam` が真（非0） | `TerrainTag::DEEP_LAVA`（深い溶岩）を設置 |
| `dam == 0` | 何もしない |

- メッセージや obvious の設定は無い（末尾の `lite_spot()` による再描画のみ）。
- `dam == 1` のときのみ床限定で浅い溶岩、それ以外の非0威力で（床以外も含めて）深い溶岩になる点に注意。

## モンスターへの効果

`effect_monster_switcher` の `default` 分岐に落ち、`skipped = true`／`dam = 0` となる。モンスターへの直接効果は無い。

## プレイヤーへの効果

`effect_player_switcher` に LAVA_FLOW の分岐は無く、直接効果は無い。生成された溶岩地形の上に乗ることによる効果は地形側の処理であり、この属性の projection 自体には含まれない。

## アイテムへの効果

`affect_item()` に LAVA_FLOW 用の分岐は無く、アイテムへの効果は無い。
