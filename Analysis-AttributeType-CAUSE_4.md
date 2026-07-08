# 秘孔を突く / AttributeType::CAUSE_4

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 97 |
| enum | `AttributeType::CAUSE_4` |
| 分類 | 精神・呪い / Mind or curse |
| プレイヤー処理 | `effect_player_curse_4()` |
| モンスター処理 | `effect_monster_curse_4()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x0E` |

## 概要

秘孔を突く (CAUSE_4) 属性は、対象の秘孔を突いて「お前は既に死んでいる」と叫び、ダメージと出血 (切り傷) を与える攻撃。モンスターが放つ場合の基本ダメージダイスは以下（`mspell-damage-calculator.cpp`）。

```
dice = Dice(15, 15);   // 15d15
```

ケンシロウ (KENSHIROU) が絡む場合、抵抗判定に特例がある。地形・アイテムには効果がない。

## モンスターへの効果

処理は `effect_monster_curse_4()` (effect-monster-curse.cpp)。

プレイヤーが術者の場合、まず「(対象)の秘孔を突いて、「お前は既に死んでいる」と叫んだ。」と表示される。

抵抗判定は以下。成立するとダメージが 0 になり「には効果がなかった。」と表示される。

```
(randint0(100 + caster_lev / 2) < monrace.level + 35)
  && (!is_monster() || m_caster_ptr->r_idx != MonraceId::KENSHIROU)
```

| 条件 | 内容 |
| --- | --- |
| caster_lev | 術者のレベル |
| monrace.level | 対象モンスターのレベル |
| 術者がケンシロウ | モンスター術者がケンシロウの場合、抵抗されず必ず効果が通る |

抵抗されなければ与えられる予定のダメージがそのまま通る（このハンドラ自体はダメージ値を減算しない）。

## プレイヤーへの効果

処理は `effect_player_curse_4()` (effect-player-curse.cpp)。

抵抗判定は以下。成立し、術者がケンシロウでなく、かつ多重影 (multishadow) でない場合、「しかし秘孔を跳ね返した！」と表示され効果を受けない。

```
(randint0(100 + rlev / 2) < player_ptr->skill_sav)
  && (m_ptr->r_idx != MonraceId::KENSHIROU)
  && !check_multishadow(player_ptr)
```

| 条件 | 内容 |
| --- | --- |
| rlev | 術者モンスターのレベル |
| skill_sav | プレイヤーの魔法防御 (セービングスロー) 値 |
| 術者がケンシロウ | 術者がケンシロウの場合、跳ね返せず必ず効果が通る |

抵抗できなかった場合:

- `take_hit()` により CAUSE_4 のダメージを受ける。
- 多重影でなければ `Dice::roll(10, 10)`（10d10）ターンの切り傷 (cut) を受ける。

## アイテムへの効果

`affect_item()` (effect-item.cpp) に CAUSE_4 の case は存在せず、床のアイテムに影響しない。

## 地形への効果

`affect_feature()` (effect-feature.cpp) では CAUSE_4 は「ほとんどの効果を無視する」case にまとめられており、地形を変化させない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
