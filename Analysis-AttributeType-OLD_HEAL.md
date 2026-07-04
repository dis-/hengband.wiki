# 回復モンスター / AttributeType::OLD_HEAL

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 53 |
| enum | `AttributeType::OLD_HEAL` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | `effect_player_old_heal()` |
| モンスター処理 | `effect_monster_old_heal()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

回復モンスター（OLD_HEAL）は、対象のモンスターのHPを回復させ、朦朧・混乱・恐怖・睡眠といった状態異常を解除する属性である。プレイヤーが対象の場合は自身のHPを回復する。

## モンスターへの効果

`effect_monster_old_heal`（`effect-monster-oldies.cpp`）で処理される。抵抗判定は無く、常に以下が行われる。

1. 睡眠を解除する（`set_monster_csleep(..., 0)`）。
2. 状態異常を回復する（`effect_monster_old_heal_recovery`）。
   - 朦朧状態のとき: 「%s^は朦朧状態から立ち直った。」
   - 混乱状態のとき: 「%s^は混乱から立ち直った。」
   - 恐怖状態のとき: 「%s^は勇気を取り戻した。」
3. HPを回復する。

HP回復量:

```
hp < MONSTER_MAXHP のとき hp += dam
その後 hp が maxhp を超えたら maxhp に丸める
```

プレイヤーが術者の場合、対象種別に応じて徳（Virtue）が変動する（`effect_monster_old_heal_check_player`）。ユニークなら個人主義、友好的なら誠実、善良（GOOD）なら思いやり+2、悪でも善でもなければ思いやり+1、動物（ANIMAL）なら自然、いずれも生命力+1。

対象がライ病患者（`MonraceId::LEPER`）の場合は治癒扱いとなり（`heal_leper = true`）、プレイヤーが術者なら思いやり+5。

回復時のメッセージ:

```
は体力を回復したようだ。
```

ダメージは常に0。OLD_HEAL は完全耐性（RESIST_ALL）を貫通する特例属性に含まれ、また騎乗中のモンスターに対しても効果が及ぶ。

## プレイヤーへの効果

`effect_player_old_heal`（`effect-player-oldies.cpp`）で処理される。盲目状態のときのメッセージ:

```
何らかの攻撃によって気分がよくなった。
```

`hp_player(player_ptr, dam)` により `dam` 分のHPを回復し、ダメージは0になる。

## アイテムへの効果

`effect-item.cpp` に OLD_HEAL のケースは無い。アイテムへの効果は無い。

## 地形への効果

`effect-feature.cpp` に OLD_HEAL のケースは無い。地形への効果は無い。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
