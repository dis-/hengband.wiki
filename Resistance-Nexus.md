# 因果混乱耐性（`TR_RES_NEXUS`）

[← プレイヤー耐性一覧 / Resistances](Resistances)

## 概要

因果混乱耐性は TR_RES_NEXUS を中心に、has_resist_nexus() と effect_player_nexus() で参照される。副次効果 apply_nexus() を防ぐ。一方、ダメージ倍率計算 calc_nexus_damage_rate() の条件はソース上 has_resist_disen() になっている。

## 効果

ダメージ倍率は calc_nexus_damage_rate() の per で計算され、最終ダメージは dam \* per / 100 になる。

    per = 100;
    if (has_resist_disen(player_ptr)) {
        per \*= 600;
        per /= randrate(4, 7, mode);
    }

CALC_RAND の randrate(4, 7, mode) は randint1(4) \* 100 + 7 \* 100。条件成立時の倍率は 60000 / (800..1100)、すなわち 54%..75% 相当になる。

| 条件 | 効果 |
|---|---|
| has_resist_disen() | per \*= 600; per /= randrate(4, 7, mode) |
| has_resist_nexus() | calc_nexus_damage_rate() のダメージ倍率条件には使われていない |

因果混乱属性の副次効果は effect_player_nexus() で処理される。

    ep_ptr->dam = ep_ptr->dam \* calc_nexus_damage_rate(player_ptr, CALC_RAND) / 100;
    if (!has_resist_nexus(player_ptr) && !check_multishadow(player_ptr)) {
        apply_nexus(\*ep_ptr->m_ptr, player_ptr);
    }

| 条件 | 効果 |
|---|---|
| !has_resist_nexus() かつ !check_multishadow() | apply_nexus(\*ep_ptr->m_ptr, player_ptr) |
| has_resist_nexus() | apply_nexus() を防ぐ |

## 一時耐性・補足

has_resist_nexus() は通常耐性に加えて ult_res を耐性要因に含める。

    result = common_cause_flags(player_ptr, TR_RES_NEXUS);
    if (player_ptr->ult_res) result |= FLAG_CAUSE_MAGIC_TIME_EFFECT;

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player/player-damage.cpp`, `src/player/player-status-resist.cpp`, `src/player/player-status-flags.cpp` ほか）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
