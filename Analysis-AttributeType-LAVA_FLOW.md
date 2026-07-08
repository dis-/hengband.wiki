# 溶岩流 / AttributeType::LAVA_FLOW

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 108 |
| enum | `AttributeType::LAVA_FLOW` |
| 分類 | 地形 / Feature |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | 未処理（defaultでスキップ/ダメージ0） |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | 既定色 |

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

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
