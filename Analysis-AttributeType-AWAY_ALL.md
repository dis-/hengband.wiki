# テレポート・アウェイ / AttributeType::AWAY_ALL

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 63 |
| enum | `AttributeType::AWAY_ALL` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_away_all()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

テレポート・アウェイ（AWAY_ALL）は、対象モンスターを種別を問わずテレポートで飛ばす効果です。ダメージは与えません。

アンデッド・アウェイや邪悪飛ばしと異なり対象種別の制限がなく、全モンスターが対象となります。プレイヤー・アイテム・地形には効果がありません。

## モンスターへの効果

処理は `effect_monster_away_all()`（`effect-monster-evil.cpp`）で行われます。

種別のチェックは行われず、いきなり共通のテレポート耐性判定 `effect_monster_away_resist()` を行い、耐性で弾かれなければテレポートさせます。飛ばす距離は効果の威力（`dam`）がそのまま使われます。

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
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
