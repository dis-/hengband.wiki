# 呪力弱点（`TR_VUL_CURSE`）

[← プレイヤー耐性一覧 / Resistances](Resistances)

## 概要
呪力弱点（TR_VUL_CURSE）は、呪力ダメージ倍率ではなく、主にプレイヤーの魔法防御値 `skill_sav` の計算で不利に働く弱点です。装備の `TR_VUL_CURSE` または呪い特性 `CurseTraitType::VUL_CURSE` が原因になります。

## 効果
`has_vuln_curse(player_ptr)` は装備中スロットを走査し、次の条件でスロット由来の原因フラグを立てます。

```cpp
if (flags.has(TR_VUL_CURSE) || o_ptr->curse_flags.has(CurseTraitType::VUL_CURSE)) {
    set_bits(result, convert_inventory_slot_type_to_flag_cause(i_idx));
}
```

`has_heavy_vuln_curse(player_ptr)` は同じ条件に加えて `CurseTraitType::HEAVY_CURSE` を要求します。`calc_skill_sav` では次の加減算が確認できます。

| 条件 | 効果 |
|---|---|
| `has_resist_curse(player_ptr)` | `pow += 30` |
| `has_vuln_curse(player_ptr)` | `pow -= 10` |
| `has_heavy_vuln_curse(player_ptr)` | `pow -= 20` |
| `player_ptr->anti_magic && pow < 90 + player_ptr->lev` | `pow = 90 + player_ptr->lev` |
| `player_ptr->ult_res \|\| player_ptr->resist_magic \|\| player_ptr->magicdef`、かつ `pow < 95 + player_ptr->lev` | `pow = 95 + player_ptr->lev` |
| `player_ptr->down_saving` | 最後に `pow /= 2` |

## 一時耐性・補足
重い呪力弱点は `has_vuln_curse` と `has_heavy_vuln_curse` の両方の条件を満たすため、`calc_skill_sav` 上は `pow -= 10` と `pow -= 20` が別々に評価されます。`execute_cursed_items_effect` では『審判の宝石』の生命力吸収判定が `!one_in_(999) || player_ptr->anti_magic || (one_in_(2) && has_resist_curse(player_ptr))` で中断されますが、呪力弱点による直接の倍率増加は確認できません。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player/player-damage.cpp`, `src/player/player-status-resist.cpp`, `src/player/player-status-flags.cpp` ほか）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
