# アンデッド恐怖 / AttributeType::TURN_UNDEAD

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 64 |
| enum | `AttributeType::TURN_UNDEAD` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_turn_undead()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

アンデッドのモンスターのみを対象とする恐慌（恐怖）効果。ダメージは与えず、対象がアンデッドの場合のみ恐怖状態にする。プレイヤー・アイテム・地形には効果がない。

## モンスターへの効果

対象が UNDEAD 種別を持たない場合、処理はスキップされダメージも 0 になる（何も起こらない）。

UNDEAD 種別を持つ場合、恐怖付与量を次の式で決定する。

```
do_fear = 3d(dam / 2) + 1
```

ただしモンスターのレベルが下記の判定値を上回った場合、恐怖は無効化される。

```
判定値 = randint1( max(dam - 10, 1) ) + 10
モンスターのレベル > 判定値  → 恐怖しない
```

| 条件 | 結果 | メッセージ |
| --- | --- | --- |
| UNDEAD 種別なし | スキップ、ダメージ0 | （なし） |
| 抵抗成功（レベル判定を上回る） | 恐怖無効化 (do_fear = 0) | 「には効果がなかった。」 |
| 抵抗失敗 | 恐怖状態を付与 | （通常の恐怖処理メッセージ） |

このダメージ属性そのものによるダメージは常に 0 に設定される（`dam = 0`）。恐怖は最終適用時に対象が NO_FEAR を持つ場合は付与されない。

## プレイヤーへの効果

プレイヤーへの効果は定義されていない（switcher の default 節でダメージが 0 に設定され、何も起こらない）。

## アイテムへの効果

アイテムへの効果は定義されていない。

## 地形への効果

地形への効果は定義されていない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
