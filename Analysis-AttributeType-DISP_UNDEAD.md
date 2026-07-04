# アンデッド退散 / AttributeType::DISP_UNDEAD

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 67 |
| enum | `AttributeType::DISP_UNDEAD` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_disp_undead()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

アンデッドのモンスターのみを対象として退散（ダメージ）させる効果。対象がアンデッドの場合はビームのダメージをそのまま与える。アンデッド以外・プレイヤー・アイテム・地形には効果がない。

## モンスターへの効果

対象が UNDEAD 種別を持たない場合、処理はスキップされダメージも 0 になる（何も起こらない）。

UNDEAD 種別を持つ場合、ダメージ（`dam`）は減算・変更されずそのまま適用される。

| 条件 | 結果 | メッセージ |
| --- | --- | --- |
| UNDEAD 種別なし | スキップ、ダメージ0 | （なし） |
| UNDEAD 種別あり | ダメージをそのまま適用 | 「は身震いした。」 |
| UNDEAD 種別ありで撃破 | 撃破 | 「はドロドロに溶けた！」 |

## プレイヤーへの効果

プレイヤーへの効果は定義されていない（switcher の default 節でダメージが 0 に設定され、何も起こらない）。

## アイテムへの効果

アイテムへの効果は定義されていない。

## 地形への効果

地形への効果は定義されていない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
