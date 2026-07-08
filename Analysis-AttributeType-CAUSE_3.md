# 致命傷の呪い / AttributeType::CAUSE_3

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 96 |
| enum | `AttributeType::CAUSE_3` |
| 分類 | 精神・呪い / Mind or curse |
| プレイヤー処理 | `effect_player_curse_3()` |
| モンスター処理 | `effect_monster_curse_3()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x0E` |

## 概要

致命傷の呪い (CAUSE_3) 属性は、対象を指さして呪文を唱えることでダメージと装備の呪いを与える攻撃。モンスターが放つ場合の基本ダメージダイスは以下（`mspell-damage-calculator.cpp`）。

```
dice = Dice(10, 15);   // 10d15
```

対象がモンスターかプレイヤーかで処理が分岐する。地形・アイテムには効果がない。

## モンスターへの効果

処理は `effect_monster_curse_3()` (effect-monster-curse.cpp)。

プレイヤーが術者の場合、まず「(対象)を指差し、恐ろしげに呪文を唱えた！」と表示される。

抵抗判定は以下。成立するとダメージが 0 になり「には効果がなかった。」と表示される。

```
randint0(100 + caster_lev / 2) < monrace.level + 35
```

| 変数 | 意味 |
| --- | --- |
| caster_lev | 術者のレベル |
| monrace.level | 対象モンスターのレベル |

抵抗されなければ与えられる予定のダメージがそのまま通る（このハンドラ自体はダメージ値を減算しない）。

## プレイヤーへの効果

処理は `effect_player_curse_3()` (effect-player-curse.cpp)。

抵抗判定は以下。成立し、かつ多重影 (multishadow) でない場合、「しかし効力を跳ね返した！」と表示されダメージ・呪いを受けない。

```
randint0(100 + rlev / 2) < player_ptr->skill_sav
```

| 変数 | 意味 |
| --- | --- |
| rlev | 術者モンスターのレベル |
| skill_sav | プレイヤーの魔法防御 (セービングスロー) 値 |

抵抗できなかった場合:

- 多重影でなければ装備が呪われる。`curse_equipment(player_ptr, 33, std::min(rlev / 2 - 15, 15))` を呼び出す（呪い付与確率 33、パワーは `rlev/2 - 15` と 15 の小さい方）。
- `take_hit()` により CAUSE_3 のダメージを受ける。

## アイテムへの効果

`affect_item()` (effect-item.cpp) に CAUSE_3 の case は存在せず、床のアイテムに影響しない。

## 地形への効果

`affect_feature()` (effect-feature.cpp) では CAUSE_3 は「ほとんどの効果を無視する」case にまとめられており、地形を変化させない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
