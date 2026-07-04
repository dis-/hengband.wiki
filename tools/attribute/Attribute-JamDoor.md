## 概要

施錠属性（AttributeType::JAM_DOOR）は、扉に楔（くさび）を打ち込んで開かなくする地形改変属性。「施錠」系の効果が発生源。モンスターやプレイヤーへの効果は持たない。

ボール系ではゼロ地点からの距離 `r` に応じて基礎減衰を受ける。

```
dam = (dam + r) / (r + 1)
```

## 地形への効果

`affect_feature()` の `case AttributeType::JAM_DOOR` で処理される。

| 条件 | 結果 | メッセージ |
| --- | --- | --- |
| SPIKE 特性を持たない地形 | 何もしない（`break`） | （なし） |
| SPIKE 特性を持つ（楔を打てる扉） | `cave_alter_feat(..., SPIKE)` で施錠強度を上げる | 下記参照 |

- 施錠処理では、元の `mimic`（擬態表示）を保存・復元し、`note_spot()`／`lite_spot()` で再描画する。
- 既知（`known`）かつ擬態地形（MIMIC）が OPEN 特性を持つ（＝開けられる扉）場合のみ、メッセージ「%sに何かがつっかえて開かなくなった。」（%s は地形名）を表示し obvious を立てる。

木やその他の地形には効果を持たない。

## モンスターへの効果

`effect_monster_switcher` の `default` 分岐に落ち、`skipped = true`／`dam = 0` となる。モンスターへの効果は無い。

## プレイヤーへの効果

`effect_player_switcher` に JAM_DOOR の分岐は無く、プレイヤーへの効果は無い。

## アイテムへの効果

`affect_item()` に JAM_DOOR 用の分岐は無く、アイテムへの効果は無い。
