# トラップ破壊 / AttributeType::KILL_TRAP

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 42 |
| enum | `AttributeType::KILL_TRAP` |
| 分類 | 地形 / Feature |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | 未処理（defaultでスキップ/ダメージ0） |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | 既定色 |

## 概要

トラップ破壊属性（AttributeType::KILL_TRAP）は、罠の解除・隠し扉の発見・施錠された扉の解錠を行う地形改変属性。「トラップ・ドア破壊」系の効果が発生源。モンスターへの直接ダメージは持たない。

ボール系ではゼロ地点からの距離 `r` に応じて基礎減衰を受ける。

```
dam = (dam + r) / (r + 1)
```

## 地形への効果

`affect_feature()` の `case AttributeType::KILL_TRAP` で処理される。以下を順に判定する。

| 条件 | 結果 | メッセージ |
| --- | --- | --- |
| 隠し扉（`is_hidden_door()`）がある | `disclose_grid()` で扉を露出 | （なし） |
| 罠がある（`has_trap_at()`） | `cave_alter_feat(..., DISARM)` で罠を解除 | 既知時「まばゆい閃光が走った！」 |
| 閉じた扉があり、扉の施錠強度（`door_power`）を持ち OPEN 特性を持つ | `cave_alter_feat(..., DISARM)`（解錠）。地形が変化したら | 既知かつ変化時「カチッと音がした！」 |

- 上記処理後、盲目でなく視線が通る（`has_los()`）場合、`CAVE_UNSAFE` フラグを消して再描画し obvious を立てる。

木やその他の地形には効果を持たない。

## モンスターへの効果

`effect_monster_switcher` の `default` 分岐に落ち、`skipped = true`／`dam = 0` となる。モンスターへの効果は無い。

## プレイヤーへの効果

`effect_player_switcher` に KILL_TRAP の分岐は無く、プレイヤーへの効果は無い。

## アイテムへの効果

`affect_item()` の `case AttributeType::KILL_TRAP`（KILL_DOOR と共通）で処理される。対象は箱（CHEST）のみ。

| 条件 | 結果 | メッセージ |
| --- | --- | --- |
| 箱（CHEST）でない | 何もしない | （なし） |
| 箱の `pval <= 0`（罠・施錠が無い） | 何もしない | （なし） |
| 箱に罠・施錠がある（`pval > 0`） | `pval` を負値化して罠・施錠を解除、鑑定済みにする | 既知かつ発見済みなら「カチッと音がした！」 |

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
