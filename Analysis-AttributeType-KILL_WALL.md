# 岩石溶解 / AttributeType::KILL_WALL

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 40 |
| enum | `AttributeType::KILL_WALL` |
| 分類 | 地形 / Feature |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_kill_wall()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

岩石溶解属性（AttributeType::KILL_WALL）は、岩盤・鉱脈などの石系地形を溶かして床に変える地形改変属性。「岩石溶解」の呪文・杖などが発生源。地形改変に加え、岩を苦手とするモンスター（HURT_ROCK）へダメージを与える効果も持つ。

ボール系ではゼロ地点からの距離 `r` に応じて基礎減衰を受ける。

```
dam = (dam + r) / (r + 1)
```

## 地形への効果

`affect_feature()` の `case AttributeType::KILL_WALL` で処理される。

| 条件 | 結果 |
| --- | --- |
| 対象地形が STONE 特性を持つ（岩盤・鉱脈など） | `cave_alter_feat(..., STONE)` で床へ変化 |
| STONE 特性を持たない | 何もしない（`break`） |

- 既知（`known`）かつ記憶済み（`is_mark()`）の場合のみメッセージ「%sが溶けて泥になった！」（%s は地形名）を表示し obvious を立てる。
- 地形改変後、`StatusRecalculatingFlag::FLOW` を立てて流れ場（モンスターの経路探索用マップ）を再計算する。
- `cave_alter_feat()` は STONE 地形が金鉱脈（HAS_GOLD）や埋蔵物（HAS_ITEM）を持つ場合、床へ変わる際に金・アイテムを落とすことがある。

木（TREE）や、その他の非 STONE 地形には効果を持たない。

## モンスターへの効果

`effect_monster_kill_wall()` で処理される。岩を苦手とするモンスター（HURT_ROCK 保持）のみダメージを受ける。

| 条件 | メッセージ | ダメージ |
| --- | --- | --- |
| HURT_ROCK を持たない | （なし） | `dam = 0`（無効） |
| HURT_ROCK 保持 | 「の皮膚がただれた！」／致死時「はドロドロに溶けた！」 | 等倍 |

- HURT_ROCK 保持モンスターを視認していれば obvious を立て、`r_resistance_flags` に HURT_ROCK を記録する（弱点を覚える）。

## アイテムへの効果

`affect_item()` に KILL_WALL 用の分岐は無く、床のアイテムには効果を持たない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
