# 暗黒免疫（`TR_IM_DARK`）

[← プレイヤー耐性一覧 / Resistances](Resistances)

## 概要
暗黒免疫は `TR_IM_DARK`、`wraith_form`、または `tim_imm_dark` で得られる。`has_immune_dark()` が真なら、暗黒属性ダメージ倍率は `calc_dark_damage_rate()` の先頭で `0` になる。

`has_resist_dark()` は `TR_RES_DARK`、`TR_IM_DARK`、`ult_res`、`tim_res_dark`、`tim_imm_dark` を含む。ただし `calc_dark_damage_rate()` では `has_immune_dark()` が通常耐性より先に処理される。

## 効果
暗黒属性ダメージ倍率は次の通り。

```cpp
per = 100;
if (has_immune_dark(player_ptr)) return 0;
if (has_resist_dark(player_ptr)) {
    per *= 400;
    per /= randrate(4, 7, mode);
}
return per;
```

| 条件 | 効果 |
|---|---|
| `has_immune_dark(player_ptr)` | `calc_dark_damage_rate()` が `0` を返す |
| `has_resist_dark(player_ptr)` かつ免疫なし | `per = per * 400 / randrate(4, 7, mode)` |

`randrate(4, 7, mode)` の値は次の通り。

| mode | 値 |
|---|---|
| `CALC_RAND` | `randint1(4) * 100 + 700` |
| `CALC_AVERAGE` | `950` |
| `CALC_MIN` | `800` |
| `CALC_MAX` | `1100` |

盲目付与は `effect_player_dark()` で次の条件をすべて満たすときだけ発生する。

| 条件 |
|---|
| まだ盲目ではない |
| `!has_resist_blind(player_ptr)` |
| `!(has_resist_dark(player_ptr) || has_immune_dark(player_ptr))` |
| `!check_multishadow(player_ptr)` |

```cpp
BadStatusSetter(player_ptr).mod_blindness(randint1(5) + 2);
```

## 一時耐性・補足
`has_immune_dark()` は `common_cause_flags(player_ptr, TR_IM_DARK)` に加えて、次の条件で `FLAG_CAUSE_MAGIC_TIME_EFFECT` を立てる。

| 条件 |
|---|
| `player_ptr->wraith_form` |
| `player_ptr->tim_imm_dark` |

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player/player-damage.cpp`, `src/player/player-status-resist.cpp`, `src/player/player-status-flags.cpp` ほか）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
