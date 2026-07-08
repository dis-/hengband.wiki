# 壁生成 / AttributeType::MAKE_WALL

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 45 |
| enum | `AttributeType::MAKE_WALL` |
| 分類 | 地形 / Feature |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | 未処理（defaultでスキップ/ダメージ0） |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

壁生成属性（AttributeType::MAKE_WALL）は、`attribute-types.h` に「魔法効果: 壁生成 (現在未使用)」として定義されているが、**現在未使用**の属性である。

- `attribute-types.h` の enum 定義（`MAKE_WALL = 45`）と、`gf-descriptions.cpp` の識別子対応表（`{ "GF_MAKE_WALL", AttributeType::MAKE_WALL }`）にのみ登場する。
- `affect_feature()`・`effect_monster_switcher`・`effect_player_switcher`・`affect_item()` のいずれにも MAKE_WALL の `case` 分岐は存在しない。したがって実際にこの属性で projection しても、専用処理は一切行われない。

実際に床上へ壁を生成する処理は、別属性の STONE_WALL（`TerrainTag::GRANITE_WALL` を設置）が担っている。

## 地形への効果

処理分岐が無いため、地形への効果は無い。

## モンスターへの効果

処理分岐が無く、`effect_monster_switcher` の `default` 分岐に落ちるため、モンスターへの効果は無い。

## プレイヤーへの効果

処理分岐が無いため、プレイヤーへの効果は無い。

## アイテムへの効果

処理分岐が無いため、アイテムへの効果は無い。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
