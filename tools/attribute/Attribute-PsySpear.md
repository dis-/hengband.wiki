## 概要

光の剣 (PSY_SPEAR) 属性は、光の槍による貫通攻撃。モンスター側に耐性が存在しない。プレイヤーが受ける場合は特殊なダメージ種別 (DAMAGE_FORCE) で処理される。

ボール系の距離減衰は共通の式で処理される。

```
dam = (dam + r) / (r + 1)
```

## モンスターへの効果

`switch_effects_monster()` (effect-monster-switcher.cpp) で `effect_monster_nothing()` に委譲される（MISSILE / MANA などと共通）。

- 見えていれば `obvious` を真にするのみ。
- 耐性・弱点によるダメージ補正は一切なく、常に等倍でダメージが通る。

## プレイヤーへの効果

処理は `effect_player_psy_spear()` (effect-player-resist-hurt.cpp)。

```
get_damage = take_hit(player_ptr, DAMAGE_FORCE, dam, killer);
```

- ダメージ種別が `DAMAGE_FORCE` である点が他の攻撃と異なる。これにより、無敵バリア (invulnerability) を貫通してダメージを与える。
- ダメージ倍率補正や耐性判定はなく、そのままの威力でダメージを受ける。
- 盲目時は「エネルギーの塊で攻撃された！」と表示される。
- 追加の状態異常は発生しない。

## アイテムへの効果

`affect_item()` (effect-item.cpp) に PSY_SPEAR 属性の case は存在せず、床のアイテムを破壊しない。

## 地形への効果

処理は `affect_feature()` (effect-feature.cpp) で、PSY_SPEAR は「ほとんどの効果を無視する」グループ（break のみ）に含まれる。地形への変化はない。
