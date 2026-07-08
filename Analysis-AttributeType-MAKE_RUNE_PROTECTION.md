# 守りのルーン生成 / AttributeType::MAKE_RUNE_PROTECTION

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 74 |
| enum | `AttributeType::MAKE_RUNE_PROTECTION` |
| 分類 | 地形 / Feature |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | 未処理（defaultでスキップ/ダメージ0） |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

守りのルーン生成属性（AttributeType::MAKE_RUNE_PROTECTION）は、床の上に「守りのルーン」を刻む地形改変属性。モンスターやプレイヤーへの直接効果は持たない。

ボール系ではゼロ地点からの距離 `r` に応じて基礎減衰を受ける。

```
dam = (dam + r) / (r + 1)
```

## 地形への効果

`affect_feature()` の `case AttributeType::MAKE_RUNE_PROTECTION` で処理される。

| 条件 | 結果 |
| --- | --- |
| 清浄な床でない（`is_clean()` が偽）／モンスターがいる／プレイヤーがいる | 何もしない（`break`） |
| 上記いずれも該当しない | 守りのルーンを設置 |

- 設置処理では `CAVE_OBJECT` フラグを立て、擬態地形（MIMIC）として `TerrainTag::RUNE_PROTECTION` を設定する。地形自体は床のまま、ルーンが上に重なる形で表現される。
- `note_spot()`／`lite_spot()` で再描画する。
- メッセージや obvious の設定は無い。

## モンスターへの効果

`effect_monster_switcher` の `default` 分岐に落ち、`skipped = true`／`dam = 0` となる。モンスターへの効果は無い。

## プレイヤーへの効果

`effect_player_switcher` に MAKE_RUNE_PROTECTION の分岐は無く、プレイヤーへの効果は無い。

## アイテムへの効果

`affect_item()` に MAKE_RUNE_PROTECTION 用の分岐は無く、アイテムへの効果は無い。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
