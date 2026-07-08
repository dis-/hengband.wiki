# 冷気免疫（`TR_IM_COLD`）

[← プレイヤー耐性一覧 / Resistances](Resistances)

## 概要
冷気免疫は `TR_IM_COLD`、または `ele_immune` 中に対応する `DEFENSE_*` が立っている状態で得られる。`has_immune_cold()` が真なら、冷気属性ダメージは免疫として扱われる。

`has_resist_cold()` は通常耐性と `ult_res` に加えて `has_immune_cold()` の結果も含む。免疫がある場合、通常耐性・一時耐性・弱点より強く、通常の被ダメージは 0 になる。

## 効果
`cold_dam()` では、倍率計算の前に次の判定を行う。`calc_cold_damage_rate()` 自体には免疫判定はない。

```cpp
if (has_immune_cold(player_ptr) || (dam <= 0)) return 0;
```

冷気属性の倍率式は次の通り。

```cpp
per = 100;
for each cause in has_vuln_cold(player_ptr):
    if (cause == FLAG_CAUSE_MUTATION) per *= 2;
    else per += per / 3;
if (has_resist_cold(player_ptr)) per = (per + 2) / 3;
if (is_oppose_cold(player_ptr)) per = (per + 2) / 3;
return per;
```

| 条件 | 効果 |
|---|---|
| `has_immune_cold(player_ptr)` | 通常の冷気HPダメージは 0 |
| 変異以外の弱点要因 | 要因ごとに `per += per / 3` |
| `PlayerMutationType::VULN_ELEM` による弱点 | `per *= 2` |
| `has_resist_cold(player_ptr)` | `per = (per + 2) / 3` |
| `is_oppose_cold(player_ptr)` | さらに `per = (per + 2) / 3` |

副次効果は次の条件で処理される。

| 処理 | 条件 |
|---|---|
| `do_dec_stat(player_ptr, A_STR)` | `aura || !check_multishadow(player_ptr)` かつ `!(is_oppose_cold(player_ptr) || has_resist_cold(player_ptr))` かつ `one_in_(CHANCE_ABILITY_SCORE_DECREASE)` |
| 所持品破壊 `inventory_damage(..., BreakerCold(), inv)` | `!aura && !(is_oppose_cold(player_ptr) && has_resist_cold(player_ptr))` |

## 一時耐性・補足
`is_oppose_cold()` は次のいずれかで真になる。

| 条件 |
|---|
| `player_ptr->oppose_cold != 0` |
| `music_singing(player_ptr, MUSIC_RESIST)` |
| `PlayerClass(player_ptr).samurai_stance_is(SamuraiStanceType::MUSOU)` |

地形 `TerrainCharacteristics::COLD_PUDDLE` は `!is_invuln(player_ptr) && !has_immune_cold(player_ptr)` のときだけ地形ダメージ処理に入る。走行判定でも、冷気の水たまりは冷気免疫があれば危険地形扱いで停止しない。

`TR_SELF_COLD` や騎乗中の冷気オーラも `!has_immune_cold(player_ptr)` のときだけ処理される。これらは弱点なら `damage += damage / 3`、通常耐性なら `damage = damage / 3`、一時耐性ならさらに `damage = damage / 3`、最後に `std::max(damage, 1)` が適用される。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player/player-damage.cpp`, `src/player/player-status-resist.cpp`, `src/player/player-status-flags.cpp` ほか）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
