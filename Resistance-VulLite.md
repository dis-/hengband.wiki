# 閃光弱点（`TR_VUL_LITE`）

[← プレイヤー耐性一覧 / Resistances](Resistances)

## 概要
閃光弱点（TR_VUL_LITE）は、閃光属性ダメージ計算 `calc_lite_damage_rate(player_ptr, mode)` では `PlayerRace(player_ptr).tr_flags().has(TR_VUL_LITE)` として確認されています。`has_vuln_lite(player_ptr)` は `common_cause_flags(player_ptr, TR_VUL_LITE)` と `player_ptr->wraith_form` を返しますが、この関数自体は `calc_lite_damage_rate` から呼ばれていません。

## 効果
閃光ダメージ倍率は次の順で計算されます。

```cpp
per = 100;
if (has_immune_lite(player_ptr)) return 0;
if (PlayerRace(player_ptr).tr_flags().has(TR_VUL_LITE)) {
    if (race.life() == PlayerRaceLifeType::UNDEAD) per *= 2;
    else per = per * 4 / 3;
}
if (has_resist_lite(player_ptr)) {
    per *= 400;
    per /= randrate(4, 7, mode);
}
if (player_ptr->wraith_form) per *= 2;
return per;
```

| 条件 | 効果 |
|---|---|
| `has_immune_lite(player_ptr)` | `return 0` |
| 種族フラグに `TR_VUL_LITE` があり、`race.life() == PlayerRaceLifeType::UNDEAD` | `per *= 2` |
| 種族フラグに `TR_VUL_LITE` があり、上記以外 | `per = per * 4 / 3` |
| `has_resist_lite(player_ptr)` | `per *= 400; per /= randrate(4, 7, mode)` |
| `player_ptr->wraith_form` | `per *= 2` |

`effect_player_lite` では、盲目でなく、閃光耐性も盲目耐性もなく、かつ `!check_multishadow(player_ptr)` のとき `BadStatusSetter(player_ptr).mod_blindness(randint1(5) + 2)` を行います。ダメージは `ep_ptr->dam = ep_ptr->dam * calc_lite_damage_rate(player_ptr, CALC_RAND) / 100` です。

## 一時耐性・補足
`randrate(4, 7, CALC_RAND)` は `randint1(4) * 100 + 7 * 100`、つまり 800、900、1000、1100 のいずれかです。`has_resist_lite` は `TR_RES_LITE`、`TR_IM_LITE`、`ult_res`、`tim_res_lite`、`mimic_form == MimicKindType::DEMIGOD` を原因に含みます。アンデッド生命で種族フラグ `TR_VUL_LITE` がある場合、地上昼間の光ったマスや暗黒光源でない光源装備により 1 ダメージを受ける処理もありますが、どちらも `has_resist_lite(player_ptr)` で防がれます。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player/player-damage.cpp`, `src/player/player-status-resist.cpp`, `src/player/player-status-flags.cpp` ほか）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
