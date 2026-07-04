# 冷気耐性（`TR_RES_COLD`）

[← プレイヤー耐性一覧 / Resistances](Resistances)

## 概要

冷気耐性は TR_RES_COLD、一時耐性は is_oppose_cold()、免疫は TR_IM_COLD、弱点は TR_VUL_COLD と PlayerMutationType::VULN_ELEM で判定される。冷気属性ダメージは主に cold_dam() で calc_cold_damage_rate() を通して補正される。

## 効果

cold_dam() は has_immune_cold(player_ptr) || (dam <= 0) なら 0 を返す。calc_cold_damage_rate() 自体は免疫を直接 0 にせず、弱点、通常耐性、一時耐性だけを処理する。

~~~cpp
// cold_dam()
if (has_immune_cold(player_ptr) || (dam <= 0)) return 0;

dam = dam \* calc_cold_damage_rate(player_ptr) / 100;

// calc_cold_damage_rate()
per = 100;
for each flag in has_vuln_cold(player_ptr):
    if flag == FLAG_CAUSE_MUTATION:
        per \*= 2;
    else:
        per += per / 3;

if (has_resist_cold(player_ptr)) per = (per + 2) / 3;
if (is_oppose_cold(player_ptr)) per = (per + 2) / 3;
~~~

| 条件 | 効果 |
|---|---|
| has_immune_cold(player_ptr) in cold_dam() | ダメージ 0 で終了する。 |
| has_vuln_cold() の原因が FLAG_CAUSE_MUTATION | 現在の per を 2 倍にする。 |
| has_vuln_cold() のその他の原因 | 現在の per に per / 3 を加える。 |
| has_resist_cold(player_ptr) | per = (per + 2) / 3。 |
| is_oppose_cold(player_ptr) | さらに per = (per + 2) / 3。通常耐性と重複する。 |
| !(is_oppose_cold() || has_resist_cold()) && one_in_(CHANCE_ABILITY_SCORE_DECREASE) | do_dec_stat(player_ptr, A_STR)。 |
| !aura && !(is_oppose_cold() && has_resist_cold()) | inventory_damage(player_ptr, BreakerCold(), inv)。inv は元ダメージが 30 未満なら 1、60 未満なら 2、それ以上なら 3。 |
| effect_player_icee() で (!(has_resist_cold() || is_oppose_cold())) || one_in_(12)、かつ !has_immune_cold() | 追加で inventory_damage(player_ptr, BreakerCold(), 3)。 |

## 一時耐性・補足

has_resist_cold() は TR_RES_COLD の共通原因に加え、player_ptr->ult_res と has_immune_cold() も耐性原因として返す。has_immune_cold() は TR_IM_COLD と、player_ptr->ele_immune && (player_ptr->special_defense & DEFENSE_COLD) を見る。

is_oppose_cold() は次のいずれかで true になる。

| 条件 |
|---|
| player_ptr->oppose_cold != 0 |
| music_singing(player_ptr, MUSIC_RESIST) |
| PlayerClass(player_ptr).samurai_stance_is(SamuraiStanceType::MUSOU) |

set_oppose_cold() は継続時間 v を 0 から 10000 に丸める。既に oppose_cold があり do_dec == false で既存値の方が大きい場合は更新しない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player/player-damage.cpp`, `src/player/player-status-resist.cpp`, `src/player/player-status-flags.cpp` ほか）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 20:48 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
