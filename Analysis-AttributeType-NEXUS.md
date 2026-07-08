# 因果混乱 / AttributeType::NEXUS

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 33 |
| enum | `AttributeType::NEXUS` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_nexus()` |
| モンスター処理 | `effect_monster_nexus()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | `0x0C` |

## 概要

因果混乱（NEXUS）属性は、空間と因果を歪める攻撃属性である。プレイヤーに対しては、テレポート・レベルテレポート・能力値入れ替えといった多彩な空間・因果的追加効果を持つ。

## モンスターへの効果

`effect_monster_nexus` による処理。因果混乱耐性（`RESIST_NEXUS`）を持たない場合はダメージのみ。持つ場合は「には耐性がある。」と表示されダメージが減少する。モンスター側にはテレポート等の追加効果は無い。

| 条件 | ダメージ倍率 |
| --- | --- |
| 因果混乱耐性あり | ×3 ÷ (1d6 + 6) |
| 因果混乱耐性なし | 等倍 |

## プレイヤーへの効果

`effect_player_nexus` による処理。目が見えない場合「何か奇妙なもので攻撃された！」と表示される。ダメージは補正される。

```
dam = dam * calc_nexus_damage_rate() / 100
```

因果混乱耐性が無く、分身状態でもない場合、`apply_nexus` によって `1d7` の抽選で以下の効果が発生する。

| 抽選値 | 効果 |
| --- | --- |
| 1〜3 | 距離 200 のテレポート |
| 4〜5 | 攻撃元モンスターの位置へテレポート |
| 6 | レベル・テレポート（`skill_sav` で確率的に「しかし効力を跳ね返した！」と抵抗） |
| 7 | 「体がねじれ始めた...」と表示され能力値シャッフル（`skill_sav` で抵抗可） |

## アイテムへの効果

`affect_item` に因果混乱属性（`NEXUS`）の分岐は無く、アイテムへの固有効果は無い。

## 地形への効果

`affect_feature` に因果混乱属性（`NEXUS`）の分岐は無く、木を含め地形への固有効果は無い。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
