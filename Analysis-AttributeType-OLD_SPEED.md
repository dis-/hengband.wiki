# スピード・モンスター / AttributeType::OLD_SPEED

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 54 |
| enum | `AttributeType::OLD_SPEED` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | `effect_player_old_speed()` |
| モンスター処理 | `effect_monster_old_speed()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

スピード・モンスター（OLD_SPEED）は、対象のモンスターを加速させる属性である。プレイヤーが対象の場合は自身を加速する。ダメージは常に0で、抵抗判定は無い。

## モンスターへの効果

`effect_monster_old_speed`（`effect-monster-oldies.cpp`）で処理される。抵抗判定は無く、常に加速を付与する。

加速量:

```
set_monster_fast(..., 現在の加速残り時間 + 100)
```

加速に成功した場合のメッセージ:

```
の動きが速くなった。
```

プレイヤーが術者の場合、ユニークなら徳「個人主義」+1、友好的なら徳「誠実」+1が加算される。

ダメージは常に0。OLD_SPEED は完全耐性（RESIST_ALL）を貫通する特例属性に含まれ、また騎乗中のモンスターに対しても効果が及ぶ。

## プレイヤーへの効果

`effect_player_old_speed`（`effect-player-oldies.cpp`）で処理される。盲目状態のときのメッセージ:

```
何かで攻撃された！
```

`mod_acceleration(player_ptr, randnum1<short>(5), false)` により加速を付与し、ダメージは0になる。

## アイテムへの効果

`effect-item.cpp` に OLD_SPEED のケースは無い。アイテムへの効果は無い。

## 地形への効果

`effect-feature.cpp` に OLD_SPEED のケースは無い。地形への効果は無い。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
