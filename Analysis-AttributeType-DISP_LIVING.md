# 生命退散 / AttributeType::DISP_LIVING

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 71 |
| enum | `AttributeType::DISP_LIVING` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_disp_living()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

生命を持つモンスターのみを対象として退散（ダメージ）させる効果。対象が生命体の場合はビームのダメージをそのまま与える。非生命体（アンデッド・非生物など）・プレイヤー・アイテム・地形には効果がない。

## モンスターへの効果

対象が生命判定（`has_living_flag()`）を満たさない場合、処理はスキップされダメージも 0 になる（何も起こらない）。

生命体の場合、ダメージ（`dam`）は減算・変更されずそのまま適用される。

| 条件 | 結果 | メッセージ |
| --- | --- | --- |
| 非生命体 | スキップ、ダメージ0 | （なし） |
| 生命体 | ダメージをそのまま適用 | 「は身震いした。」 |
| 生命体で撃破 | 撃破 | 「はドロドロに溶けた！」 |

## プレイヤーへの効果

プレイヤーへの効果は定義されていない（switcher の default 節でダメージが 0 に設定され、何も起こらない）。

## アイテムへの効果

アイテムへの効果は定義されていない。

## 地形への効果

地形への効果は定義されていない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
