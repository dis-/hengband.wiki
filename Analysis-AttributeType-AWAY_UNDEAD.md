# アンデッド・アウェイ / AttributeType::AWAY_UNDEAD

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 61 |
| enum | `AttributeType::AWAY_UNDEAD` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_away_undead()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

アンデッド・アウェイ（AWAY_UNDEAD）は、対象のうち**アンデッド属性のモンスターのみ**をテレポートで飛ばす効果です。ダメージは与えません。

アンデッド以外のモンスターには一切効果がなく（スキップ扱い）、プレイヤー・アイテム・地形には効果がありません。

## モンスターへの効果

処理は `effect_monster_away_undead()`（`effect-monster-evil.cpp`）で行われます。

対象がアンデッド属性（`MonsterKindType::UNDEAD`）を持たない場合、スキップされ効果はありません。

アンデッド属性を持つ場合、共通のテレポート耐性判定 `effect_monster_away_resist()` を行い、耐性で弾かれなければテレポートさせます。飛ばす距離は効果の威力（`dam`）がそのまま使われます。

```
テレポート距離 = 効果の威力(dam)
```

### テレポート耐性判定

以下のいずれかで「耐性あり」となり、テレポートしません。

| 条件 | 結果 | メッセージ |
| --- | --- | --- |
| テレポート耐性（RESIST_TELEPORT）を持たない | 耐性なし（飛ぶ） | — |
| RESIST_TELEPORT を持ち、かつユニーク または 全耐性（RESIST_ALL） | 耐性あり（飛ばない） | `には効果がなかった。` |
| RESIST_TELEPORT を持ち、`モンスターのレベル > randint1(100)` | 耐性あり（飛ばない） | `には耐性がある！` |
| RESIST_TELEPORT を持つが上記いずれにも該当せず | 耐性なし（飛ぶ） | — |

テレポートが成立すると、ダメージ処理の後段でテレポートが実行され、次のメッセージが表示されます。

> `が消え去った！`

## プレイヤーへの効果

プレイヤーへの効果はありません（`effect-player-switcher.cpp` に該当 case なし）。

## アイテムへの効果

アイテムへの効果はありません（`effect-item.cpp` に該当処理なし）。

## 地形への効果

地形への効果はありません（`effect-feature.cpp` に該当処理なし）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
