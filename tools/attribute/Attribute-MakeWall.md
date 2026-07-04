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
