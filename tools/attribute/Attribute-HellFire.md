## 概要

地獄の劫火 (HELL_FIRE) 属性は、地獄の炎による攻撃。善良なモンスターに大ダメージを与える。プレイヤー側ではプレイヤーが善の傾向 (alignment) を持つほど大きなダメージを受ける。

ボール系の距離減衰は共通の式で処理される。

```
dam = (dam + r) / (r + 1)
```

## モンスターへの効果

処理は `effect_monster_hell_fire()` (effect-monster-resist-hurt.cpp)。

- 善良 (GOOD) なモンスターには倍のダメージ。
- それ以外のモンスターには倍率補正なし（等倍）。

種別によるダメージ倍率:

| 条件 | ダメージ倍率 | メッセージ |
| --- | --- | --- |
| 善良 (GOOD) | ×2 | 「はひどい痛手をうけた。」 |
| 上記以外 | ×1（等倍） | （なし） |

```
// 善良
dam = dam * 2;
```

聖光 (HOLY_FIRE) と異なり、邪悪 (EVIL) に対する倍増や中立の減衰はない。

## プレイヤーへの効果

処理は `effect_player_hell_fire()` (effect-player-resist-hurt.cpp)。ダメージ倍率は `calc_hell_fire_damage_rate()` による。

```
dam = dam * calc_hell_fire_damage_rate(player_ptr, CALC_RAND) / 100;
```

ダメージ倍率 `calc_hell_fire_damage_rate()`（プレイヤーの善悪傾向 alignment による）:

| 条件 | 倍率 |
| --- | --- |
| alignment > 10（善） | ×2 |
| 上記以外 | ×1（等倍） |

- 追加の状態異常は発生しない。
- 盲目時は「何かで攻撃された！」と表示される。

## アイテムへの効果

処理は `affect_item()` (effect-item.cpp) の HOLY_FIRE / HELL_FIRE 共通 case。

- 床にある呪われたアイテム (`is_cursed()`) のみ破壊される。
- 破壊メッセージ:「（アイテム名）は壊れてしまった！」
- 呪われていないアイテムは影響を受けない。

## 地形への効果

処理は `affect_feature()` (effect-feature.cpp) で、HELL_FIRE は「ほとんどの効果を無視する」グループ（break のみ）に含まれる。地形への変化はない（樹木破壊メッセージの対象属性でもない）。
