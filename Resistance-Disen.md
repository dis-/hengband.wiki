# 劣化耐性（`TR_RES_DISEN`）

[← プレイヤー耐性一覧 / Resistances](Resistances)

## 概要

劣化耐性は TR_RES_DISEN を中心に、has_resist_disen() と calc_disenchant_damage_rate() で参照される。劣化属性ダメージを乱数倍率で軽減し、劣化による装備劣化処理 apply_disenchant() を防ぐ。

## 効果

ダメージ倍率は calc_disenchant_damage_rate() の per で計算され、最終ダメージは dam \* per / 100 になる。

    per = 100;
    if (has_resist_disen(player_ptr)) {
        per \*= 600;
        per /= randrate(4, 7, mode);
    }

CALC_RAND の randrate(4, 7, mode) は randint1(4) \* 100 + 7 \* 100。耐性ありの倍率は 60000 / (800..1100)、すなわち 54%..75% 相当になる。

| 条件 | 効果 |
|---|---|
| has_resist_disen() | per \*= 600; per /= randrate(4, 7, mode) |

劣化属性の副次効果は effect_player_disenchant() で処理される。

    ep_ptr->dam = ep_ptr->dam \* calc_disenchant_damage_rate(player_ptr, CALC_RAND) / 100;
    if (!has_resist_disen(player_ptr) && !check_multishadow(player_ptr)) {
        apply_disenchant(player_ptr, 0);
    }

| 条件 | 効果 |
|---|---|
| !has_resist_disen() かつ !check_multishadow() | apply_disenchant(player_ptr, 0) |
| has_resist_disen() | apply_disenchant() を防ぐ |

## 一時耐性・補足

has_resist_disen() は通常耐性に加えて ult_res を耐性要因に含める。

    result = common_cause_flags(player_ptr, TR_RES_DISEN);
    if (player_ptr->ult_res) result |= FLAG_CAUSE_MAGIC_TIME_EFFECT;

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player/player-damage.cpp`, `src/player/player-status-resist.cpp`, `src/player/player-status-flags.cpp` ほか）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 20:48 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
