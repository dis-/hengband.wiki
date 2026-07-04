# ドア生成 / AttributeType::MAKE_DOOR

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 46 |
| enum | `AttributeType::MAKE_DOOR` |
| 分類 | 地形 / Feature |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | 未処理（defaultでスキップ/ダメージ0） |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

ドア生成属性（AttributeType::MAKE_DOOR）は、床の上に閉じた扉を生成する地形改変属性。「ドア生成」系の効果が発生源。モンスターやプレイヤーへの効果は持たない。

ボール系ではゼロ地点からの距離 `r` に応じて基礎減衰を受ける。

```
dam = (dam + r) / (r + 1)
```

## 地形への効果

`affect_feature()` の `case AttributeType::MAKE_DOOR` で処理される。

| 条件 | 結果 |
| --- | --- |
| 清浄な床でない（`is_clean()` が偽）／モンスターがいる／プレイヤーがいる | 何もしない（`break`） |
| 上記いずれも該当しない | `DoorKind::DOOR` の閉じた扉地形を設置 |

- 地形が記憶済み（`is_mark()`）なら obvious を立てる。
- メッセージは無い。

## モンスターへの効果

`effect_monster_switcher` の `default` 分岐に落ち、`skipped = true`／`dam = 0` となる。モンスターへの効果は無い。

## プレイヤーへの効果

`effect_player_switcher` に MAKE_DOOR の分岐は無く、プレイヤーへの効果は無い。

## アイテムへの効果

`affect_item()` に MAKE_DOOR 用の分岐は無く、アイテムへの効果は無い。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
