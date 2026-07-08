# 閃光耐性（`TR_RES_LITE`）

[← プレイヤー耐性一覧 / Resistances](Resistances)

## 概要

閃光耐性は TR_RES_LITE を中心に、has_resist_lite() と calc_lite_damage_rate() で参照される。閃光属性ダメージを乱数倍率で軽減し、閃光属性による盲目付与条件にも関係する。

## 効果

ダメージ倍率は calc_lite_damage_rate() の per で計算され、最終ダメージは dam \* per / 100 になる。

    per = 100;
    if (has_immune_lite(player_ptr)) return 0;
    if (race.tr_flags().has(TR_VUL_LITE)) {
        if (race.life() == PlayerRaceLifeType::UNDEAD) per \*= 2;
        else per = per \* 4 / 3;
    }
    if (has_resist_lite(player_ptr)) {
        per \*= 400;
        per /= randrate(4, 7, mode);
    }
    if (player_ptr->wraith_form) per \*= 2;

CALC_RAND の randrate(4, 7, mode) は randint1(4) \* 100 + 7 \* 100。耐性ありの倍率は per \* 400 / (800..1100) になる。

| 条件 | 効果 |
|---|---|
| has_immune_lite() | ダメージ倍率 0 |
| TR_VUL_LITE かつ PlayerRaceLifeType::UNDEAD | per \*= 2 |
| TR_VUL_LITE かつアンデッド以外 | per = per \* 4 / 3 |
| has_resist_lite() | per \*= 400; per /= randrate(4, 7, mode) |
| player_ptr->wraith_form | per \*= 2 |

閃光属性の盲目付与は effect_player_lite() で処理される。

    if (!is_blind && !has_resist_lite(player_ptr) && !has_resist_blind(player_ptr) && !check_multishadow(player_ptr)) {
        BadStatusSetter(player_ptr).mod_blindness(randint1(5) + 2);
    }

| 条件 | 効果 |
|---|---|
| 既に盲目でない、かつ !has_resist_lite()、かつ !has_resist_blind()、かつ !check_multishadow() | randint1(5) + 2 の盲目を加算 |
| has_resist_lite() | 上記の閃光による盲目付与を防ぐ |

## 一時耐性・補足

has_resist_lite() は通常耐性に加えて TR_IM_LITE、ult_res、tim_res_lite、MimicKindType::DEMIGOD を耐性要因に含める。

    result = common_cause_flags(player_ptr, TR_RES_LITE) | common_cause_flags(player_ptr, TR_IM_LITE);
    if (player_ptr->ult_res || player_ptr->tim_res_lite || player_ptr->mimic_form == MimicKindType::DEMIGOD) {
        result |= FLAG_CAUSE_MAGIC_TIME_EFFECT;
    }

has_immune_lite() は TR_IM_LITE と MimicKindType::DEMIGOD を参照する。effect_player_lite() では、アンデッドかつ TR_VUL_LITE ならメッセージを出し、wraith_form で分身回避していない場合はダメージ処理後に wraith_form = 0 になる。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player/player-damage.cpp`, `src/player/player-status-resist.cpp`, `src/player/player-status-flags.cpp` ほか）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
