## 概要

スリープ・モンスター (OLD_SLEEP) 属性は、対象を眠らせる (麻痺させる) 効果。モンスターには睡眠、プレイヤーには麻痺として作用する。ダメージは与えない（処理後に `dam = 0`）。アイテム・地形への効果はない。

## モンスターへの効果

処理は `effect_monster_old_sleep()` (effect-monster-oldies.cpp)。

次のいずれかが真なら抵抗となり「には効果がなかった。」と表示される。

```
monrace.kind_flags.has(UNIQUE)
|| monrace.resistance_flags.has(NO_SLEEP)
|| (monrace.level > randint1(std::max(1, dam - 10)) + 10)
```

| 条件 | 内容 |
| --- | --- |
| ユニーク (UNIQUE) | 抵抗 |
| 眠らない (NO_SLEEP) | 抵抗 |
| レベル判定 `monrace.level > randint1(max(1, dam-10)) + 10` | 抵抗 |

抵抗されなかった場合:

- 「は眠り込んでしまった！」と表示される。
- 睡眠 (`do_sleep`) を 500 に設定する。

## プレイヤーへの効果

処理は `effect_player_old_sleep()` (effect-player-oldies.cpp)。

- 麻痺知らず (free_act) を持つ場合は何も起こらず終了する。
- 盲目状態の場合「眠ってしまった！」と表示される。
- 鉄人・悪夢モード (ironman_nightmare) の場合「恐ろしい光景が頭に浮かんできた。」と表示され、`sanity_blast()`（正気度攻撃）が発生する。
- `dam` ターンの麻痺 (`mod_paralysis`) を受ける。

## アイテムへの効果

`affect_item()` (effect-item.cpp) に OLD_SLEEP の case は存在せず、床のアイテムに影響しない。

## 地形への効果

`affect_feature()` (effect-feature.cpp) に OLD_SLEEP の case は存在せず、地形を変化させない。
