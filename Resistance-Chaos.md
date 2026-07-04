# カオス耐性（`TR_RES_CHAOS`）

[← プレイヤー耐性一覧 / Resistances](Resistances)

## 概要

カオス耐性は TR_RES_CHAOS を中心に、has_resist_chaos() と calc_chaos_damage_rate() で参照される。カオス属性ダメージを乱数倍率で軽減し、混乱・幻覚・突然変異・経験値吸収・アイテム破壊条件にも関係する。

## 効果

ダメージ倍率は calc_chaos_damage_rate() の per で計算され、最終ダメージは dam \* per / 100 になる。

    per = 100;
    if (has_resist_chaos(player_ptr)) {
        per \*= 600;
        per /= randrate(4, 7, mode);
    }

CALC_RAND の randrate(4, 7, mode) は randint1(4) \* 100 + 7 \* 100。耐性ありの倍率は 60000 / (800..1100)、すなわち 54%..75% 相当になる。

| 条件 | 効果 |
|---|---|
| has_resist_chaos() | per \*= 600; per /= randrate(4, 7, mode) |

カオス属性の副次効果は effect_player_chaos() で処理される。check_multishadow() で回避した場合、ダメージ処理だけ行って副次効果へ進まない。

    if (!has_resist_conf(player_ptr) && !has_resist_chaos(player_ptr)) bss.mod_confusion(randint0(20) + 10);
    if (!has_resist_chaos(player_ptr)) {
        bss.mod_hallucination(randnum1<short>(10));
        if (one_in_(3)) gain_mutation(player_ptr, 0);
    }
    if (!has_resist_neth(player_ptr) && !has_resist_chaos(player_ptr)) {
        drain_exp(player_ptr, 5000 + (player_ptr->exp / 100), 500 + (player_ptr->exp / 1000), 75);
    }
    if (!has_resist_chaos(player_ptr) || one_in_(9)) {
        inventory_damage(player_ptr, BreakerElec(), 2);
        inventory_damage(player_ptr, BreakerFire(), 2);
    }

| 条件 | 効果 |
|---|---|
| !has_resist_conf() かつ !has_resist_chaos() | randint0(20) + 10 の混乱を加算 |
| !has_resist_chaos() | randnum1<short>(10) の幻覚を加算 |
| !has_resist_chaos() かつ one_in_(3) | gain_mutation(player_ptr, 0) |
| !has_resist_neth() かつ !has_resist_chaos() | drain_exp(5000 + exp / 100, 500 + exp / 1000, 75) |
| !has_resist_chaos() または one_in_(9) | BreakerElec() と BreakerFire() で強度 2 のインベントリ破壊 |

## 一時耐性・補足

has_resist_chaos() は通常耐性に加えて ult_res を耐性要因に含める。

    result = common_cause_flags(player_ptr, TR_RES_CHAOS);
    if (player_ptr->ult_res) result |= FLAG_CAUSE_MAGIC_TIME_EFFECT;

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player/player-damage.cpp`, `src/player/player-status-resist.cpp`, `src/player/player-status-flags.cpp` ほか）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 20:48 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
