# 魔力 / AttributeType::MANA

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 26 |
| enum | `AttributeType::MANA` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_mana()` |
| モンスター処理 | `effect_monster_nothing()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | `0x0E` |

## 概要

純粋魔力 (MANA) 属性は、魔法のエネルギーそのものによる攻撃で、モンスター側にこれを軽減する耐性が存在しない。魔力の嵐 (SEEKER) やスーパー・レイ (SUPER_RAY) と多くの処理を共有する。

ボール系の距離減衰は共通の式で処理される。

```
dam = (dam + r) / (r + 1)
```

## モンスターへの効果

`switch_effects_monster()` (effect-monster-switcher.cpp) で `effect_monster_nothing()` に委譲される（PSY_SPEAR / MISSILE / MANA などと共通）。

- 見えていれば `obvious` を真にするのみ。
- 耐性・弱点によるダメージ補正は一切なく、常に等倍でダメージが通る。

## プレイヤーへの効果

処理は `effect_player_mana()` (effect-player-resist-hurt.cpp)。SEEKER / SUPER_RAY と共通。

```
get_damage = take_hit(player_ptr, DAMAGE_ATTACK, dam, killer);
```

- ダメージ倍率補正や耐性判定はなく、そのままの威力でダメージを受ける。
- 盲目時は「魔法のオーラで攻撃された！」と表示される。
- 追加の状態異常は発生しない。

## アイテムへの効果

処理は `affect_item()` (effect-item.cpp) の MANA / SEEKER / SUPER_RAY 共通 case。

- 床にあるアイテムは無条件で破壊される（`do_kill`）。
- 破壊メッセージ:「（アイテム名）は壊れてしまった！」
- 固定・ランダムアーティファクトは破壊されず「影響を受けない！」と表示される。

## 地形への効果

処理は `affect_feature()` (effect-feature.cpp)。

- 樹木マスに命中した場合、「木は粉砕された。」と表示され、1/3 の確率で藪 (BRAKE)、それ以外は草 (GRASS) に変化する（METEOR / CHAOS / SHARDS 等と共通の破壊メッセージ）。
- 樹木以外の地形に対する変化処理は MANA には存在しない（type 分岐で break）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
