# 施錠 / AttributeType::JAM_DOOR

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 88 |
| enum | `AttributeType::JAM_DOOR` |
| 分類 | 地形 / Feature |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | 未処理（defaultでスキップ/ダメージ0） |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | 既定色 |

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

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
