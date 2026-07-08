# 劣化 / AttributeType::DISENCHANT

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 32 |
| enum | `AttributeType::DISENCHANT` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_disenchant()` |
| モンスター処理 | `effect_monster_disenchant()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x05` |

## 概要

劣化（DISENCHANT）属性は、魔法的な強化を打ち消す攻撃属性である。プレイヤーに対しては装備品の強化度（能力値）を劣化させる追加効果を持つ。

## モンスターへの効果

`effect_monster_disenchant` による処理。劣化耐性（`RESIST_DISENCHANT`）を持たない場合はダメージのみ。持つ場合は「には耐性がある。」と表示されダメージが減少する。

| 条件 | ダメージ倍率 |
| --- | --- |
| 劣化耐性あり | ×3 ÷ (1d6 + 6) |
| 劣化耐性なし | 等倍 |

## プレイヤーへの効果

`effect_player_disenchant` による処理。目が見えない場合「何かさえないもので攻撃された！」と表示される。ダメージは補正される。

```
dam = dam * calc_disenchant_damage_rate() / 100
```

劣化耐性が無く、分身状態でもない場合、装備品の劣化処理 `apply_disenchant` が発生する。

## アイテムへの効果

`affect_item` に劣化属性（`DISENCHANT`）の分岐は無く、床落ちアイテムへの固有効果は無い（劣化はプレイヤーの装備品に対してのみ適用される）。

## 地形への効果

`affect_feature` において、木（`TREE`）に対しては「木は粉砕された。」と表示され、1/3 の確率で藪、それ以外で草地に変化する。それ以外の地形に対する固有の効果は無い。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
