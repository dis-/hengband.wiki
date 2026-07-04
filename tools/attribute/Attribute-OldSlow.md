## 概要

スロウ・モンスター（OLD_SLOW）は、対象のモンスターを減速させる属性である。プレイヤーが対象の場合は自身が減速する。ダメージは常に0。強力なモンスターは抵抗する。

## モンスターへの効果

`effect_monster_old_slow`（`effect-monster-oldies.cpp`）で処理される。以下のいずれかに該当すると抵抗し、効果が無い。

| 抵抗条件 |
| --- |
| ユニークモンスター（`MonsterKindType::UNIQUE`） |
| モンスターのレベルが下記の判定値を上回る |

レベル判定式（この値を `monrace->level` が上回ると抵抗）:

```
randint1(max(1, dam - 10)) + 10
```

抵抗した場合のメッセージ:

```
には効果がなかった。
```

抵抗しなければ減速を付与する。

減速量:

```
set_monster_slow(..., 現在の減速残り時間 + 50)
```

減速に成功した場合のメッセージ:

```
の動きが遅くなった。
```

ダメージは常に0。

## プレイヤーへの効果

`effect_player_old_slow`（`effect-player-oldies.cpp`）で処理される。盲目状態のときのメッセージ:

```
何か遅いもので攻撃された！
```

`BadStatusSetter(player_ptr).mod_deceleration(randint0(4) + 4, false)` により減速を付与する。

## アイテムへの効果

`effect-item.cpp` に OLD_SLOW のケースは無い。アイテムへの効果は無い。

## 地形への効果

`effect-feature.cpp` に OLD_SLOW のケースは無い。地形への効果は無い。
