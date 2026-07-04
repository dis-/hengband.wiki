# 流水 / AttributeType::WATER_FLOW

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 113 |
| enum | `AttributeType::WATER_FLOW` |
| 分類 | 地形 / Feature |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | 未処理（defaultでスキップ/ダメージ0） |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

流水（WATER_FLOW）属性は、地形を水地形へと変化させる専用の属性である。モンスター・プレイヤー・アイテムに対する効果は持たず、床を浅い水／深い水に変える地形操作のみを行う。

## モンスターへの効果

`effect_monster_switcher` に流水属性の case は存在しない。したがってモンスターへのダメージ・状態異常などの効果はない。

## プレイヤーへの効果

`effect_player_switcher` に流水属性の case は存在しない。したがってプレイヤーへのダメージ・状態異常などの効果はない。

## アイテムへの効果

`affect_item` に流水属性の処理は存在せず、アイテムへの効果はない。

## 地形への効果

`affect_feature` により処理される。地形を水地形へと変化させる。

- 永久地形（PERMANENT）には効果がない。
- ダメージ（`dam`）の値によって変化先が決まる。

```
dam == 1 の場合: 対象が床（FLOOR）であれば「浅い水」に変える（床でなければ何もしない）
dam >= 2 の場合: 「深い水」に変える
```

| dam の値 | 変化先 | 条件 |
| --- | --- | --- |
| 1 | 浅い水（SHALLOW_WATER） | 床地形（FLOOR）であること |
| 2 以上 | 深い水（DEEP_WATER） | ― |

なお、この `dam` は `affect_feature` 冒頭で `dam = (dam + r) / (r + 1)` として爆発中心からの距離 r で減衰した後の値である。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
