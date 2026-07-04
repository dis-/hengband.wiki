## 概要

衰弱 (HYPODYNAMIA) は、生物モンスターの最大HPを減少させる魔法属性である。非生物 (アンデッド・悪魔・無生物など生命を持たないモンスター) には効果がない。プレイヤーへの専用処理・アイテム・地形への効果はない。

## モンスターへの効果

処理は `effect_monster_hypodynamia` (effect-monster-switcher.cpp) で行われる。

生命フラグ (has_living_flag) を持つモンスターに対しては、衰弱値 (do_time) を以下で設定する。

```
do_time = (dam + 7) / 8
```

生命を持たないモンスターには効果がない。

| 条件 | 結果 |
| --- | --- |
| 生物 | do_time 分の衰弱を適用 |
| 非生物 | 「には効果がなかった。」、ダメージ 0 |

（非生物の場合、視認済みなら悪魔・アンデッド・無生物の種族フラグが記憶される）

衰弱値は `effect_damage_makes_weak` (effect-monster.cpp) で最大HPの減少として適用される。

```
do_time が maxhp 以上なら do_time = maxhp - 1
maxhp -= do_time
```

「は弱くなったようだ。」と表示される。

## プレイヤーへの効果

衰弱属性に対するプレイヤー専用の処理はなく、ダメージは 0 となる (switch_effects_player の default)。

## アイテムへの効果

アイテムへの効果はない。

## 地形への効果

地形への効果はない。
