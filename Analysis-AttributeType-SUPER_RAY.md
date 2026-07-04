# スーパーレイ / AttributeType::SUPER_RAY

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 111 |
| enum | `AttributeType::SUPER_RAY` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_mana()` |
| モンスター処理 | `effect_monster_nothing()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | `0x0E` |

## 概要

スーパーレイ（`AttributeType::SUPER_RAY`、`GF_SUPER_RAY`）は、鏡使い（Mirror Master）が使う特殊光線属性である。実装は `SpellsMirrorMaster::project_super_ray()`（`src/spell-class/spells-mirror-master.cpp`）にある。

貫通ビーム（`PROJECT_BEAM`）として目標へ飛翔し、経路上のすべてのマスに効果を及ぼす。シーカーレイが鏡から鏡へ反射を繰り返すのに対し、スーパーレイは射線の終端が鏡（mirror）だった場合、その鏡を消費して8方向すべてへ光線を放射状に拡散させる（反射拡散）。

射線に使用するフラグ:

```
PROJECT_BEAM | PROJECT_KILL | PROJECT_GRID | PROJECT_ITEM | PROJECT_THRU | PROJECT_MIRROR
```

主光線は投射可能（`TerrainCharacteristics::PROJECTION`）なマスを通る限り進む。終端マスが鏡なら、その鏡を除去したうえで `Direction::directions_8()`（8方向）へ二次光線を生成し、`PROJECT_MIRROR` を外した状態で拡散させる。二次光線は起点（鏡）からの距離ごとにまとめられ、同距離のマスはシャッフルして処理される。`monster_target` はプレイヤー座標に設定される。始点と目標が同一なら `PROJECT_THRU` が外れる。

## モンスターへの効果

`switch_effects_monster()`（`src/effect/effect-monster-switcher.cpp`）では、SUPER_RAY は `effect_monster_nothing()` に振り分けられ、属性固有の状態異常は一切与えない。見えていれば `obvious` を立てるのみで、通常のダメージ処理だけが適用される。

各マスへの効果は `activate_super_ray_effect()` から `affect_monster()` を呼ぶことで及び、主光線経路と8方向の二次光線経路の双方でモンスターにダメージが入る。ビームであるため射線上の複数モンスターすべてに命中する。

## プレイヤーへの効果

`switch_effects_player()`（`src/effect/effect-player-switcher.cpp`）では、SUPER_RAY は MANA・SEEKER と同じく `effect_player_mana()` で処理される。

```
get_damage = take_hit(player_ptr, DAMAGE_ATTACK, dam, killer)
```

盲目時のみ次のメッセージが表示される。

> 魔法のオーラで攻撃された！

軽減判定や耐性は無く、`dam` がそのまま `take_hit` に渡される。

## アイテムへの効果

`affect_item()`（`src/effect/effect-item.cpp`）では、SUPER_RAY は MANA・SEEKER と同じ分岐に入り、対象アイテムを無条件で破壊する。

| 条件 | 結果 |
| --- | --- |
| 常に | `do_kill = true`（破壊） |

破壊時のメッセージ:

> 壊れてしまった！

## 地形への効果

`affect_feature()`（`src/effect/effect-feature.cpp`）では、SUPER_RAY は効果を無視する属性群（`break` のみ）に含まれ、通常の地形変化は起こさない。

ただし対象マスが木（`TerrainCharacteristics::TREE`）の場合のみ、関数冒頭の木破壊処理で SUPER_RAY も対象となり、木を粉砕する。

> 木は粉砕された。

粉砕後、そのマスは 1/3 の確率で下草（BRAKE）、それ以外で草地（GRASS）に変わる。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
