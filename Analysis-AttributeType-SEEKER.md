# シーカーレイ / AttributeType::SEEKER

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 110 |
| enum | `AttributeType::SEEKER` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_mana()` |
| モンスター処理 | `effect_monster_nothing()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | `0x0E` |

## 概要

シーカーレイ（`AttributeType::SEEKER`、`GF_SEEKER`）は、鏡使い（Mirror Master）が使う特殊光線属性である。実装は `SpellsMirrorMaster::project_seeker_ray()`（`src/spell-class/spells-mirror-master.cpp`）にある。

貫通ビーム（`PROJECT_BEAM`）として飛翔し、経路上のすべてのマスのモンスター・アイテム・地形に効果を及ぼす。射線が鏡（mirror）のマスに到達すると、その鏡を消費して新たな鏡の位置へ反射し、飛翔を継続する（反射のたびにその鏡は消える）。フロア上に鏡があればその中からランダムに次の反射先を選び、鏡が無ければ現在位置の周囲（±2マスの範囲内でランダム）へ反射する。

射線に使用するフラグ:

```
PROJECT_BEAM | PROJECT_KILL | PROJECT_GRID | PROJECT_ITEM | PROJECT_THRU | PROJECT_MIRROR
```

`monster_target_y` / `monster_target_x` はプレイヤー自身の座標に設定される。始点と目標が同一マスの場合は `PROJECT_THRU` が外れる。飛距離は `project_length` が設定されていればその値、無ければ最大射程となる。

## モンスターへの効果

`switch_effects_monster()`（`src/effect/effect-monster-switcher.cpp`）では、SEEKER は `effect_monster_nothing()` に振り分けられ、属性固有の状態異常などは一切与えない。モンスターに見えていれば `obvious` を立てるのみで、あとは通常のダメージ処理のみが適用される。

つまりモンスターに対しては、耐性区分を持たない純粋なダメージを与えるビームとして働く。ビームであるため射線上の複数のモンスターすべてにダメージが及ぶ。

## プレイヤーへの効果

`switch_effects_player()`（`src/effect/effect-player-switcher.cpp`）では、SEEKER は MANA と同じく `effect_player_mana()` で処理される。

```
get_damage = take_hit(player_ptr, DAMAGE_ATTACK, dam, killer)
```

盲目時のみ次のメッセージが表示される。

> 魔法のオーラで攻撃された！

軽減判定や耐性は無く、`dam` がそのまま `take_hit` に渡される。

## アイテムへの効果

`affect_item()`（`src/effect/effect-item.cpp`）では、SEEKER は MANA・SUPER_RAY と同じ分岐に入り、対象アイテムを無条件で破壊する。

| 条件 | 結果 |
| --- | --- |
| 常に | `do_kill = true`（破壊） |

破壊時のメッセージ:

> 壊れてしまった！

## 地形への効果

`affect_feature()`（`src/effect/effect-feature.cpp`）では、SEEKER は効果を無視する属性群（`break` のみ）に含まれ、通常の地形変化は起こさない。

ただし対象マスが木（`TerrainCharacteristics::TREE`）の場合のみ、関数冒頭の木破壊処理で SEEKER も対象となり、木を粉砕する。

> 木は粉砕された。

粉砕後、そのマスは 1/3 の確率で下草（BRAKE）、それ以外で草地（GRASS）に変わる。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
