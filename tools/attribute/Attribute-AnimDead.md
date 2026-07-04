## 概要

死者復活（ANIM_DEAD）は、床に落ちている死体・骨といったモンスターの残骸（`MONSTER_REMAINS`）を、その種族のモンスターとして蘇生させる属性である。生きているモンスターやプレイヤー、地形には効果が無く、専らアイテム（残骸）に作用する。

## モンスターへの効果

`switch_effects_monster`（`effect-monster-switcher.cpp`）に ANIM_DEAD のケースは無く、default に落ちて `skipped = true`・ダメージ0となる。生きているモンスターへの効果は無い。

## プレイヤーへの効果

`effect-player-switcher.cpp` に ANIM_DEAD のケースは無く、default に落ちてダメージ0となる。プレイヤーへの効果は無い。

## アイテムへの効果

`effect-item.cpp` の `ANIM_DEAD` ケースで処理される。対象アイテムのタイプが残骸（`ItemKindType::MONSTER_REMAINS`）でなければ何もしない。

蘇生させるモンスターの陣営（`mode`）は、術者がプレイヤー、または術者がペットの場合に強制的に味方（`PM_FORCE_PET`）となる。

残骸の個数（`item.number`）分、以下の判定を繰り返す。

| 残骸の種類（sval） | 灰になる確率 |
| --- | --- |
| 死体（`SV_CORPSE`） | `randint1(100) > 80`（およそ20%） |
| 骨（`SV_SKELETON`） | `randint1(100) > 60`（およそ40%） |

灰になる判定に該当しなかった場合、`summon_named_creature` によりその残骸の種族（`monrace.idx`）を召喚する。

メッセージ（`note_kill`）:

```
生き返った時: 生き返った。
灰になった時: 灰になった。
```

処理後、残骸アイテムは削除される（`do_kill = true`）。固定・ランダムアーティファクトや無視設定のアイテムは影響を受けず、その場合は「%sは影響を受けない！」と表示される。

## 地形への効果

`effect-feature.cpp` に ANIM_DEAD のケースは無い。地形への効果は無い。
