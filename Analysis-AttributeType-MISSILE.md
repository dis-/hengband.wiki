# 魔力の矢 / AttributeType::MISSILE

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 10 |
| enum | `AttributeType::MISSILE` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_missile()` |
| モンスター処理 | `effect_monster_nothing()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | `0x0F` |

## 概要

弱魔力 (MISSILE) 属性は、マジック・ミサイル等に使われる基本的な魔力の攻撃。モンスター側に耐性が存在しない。

ボール系の距離減衰は共通の式で処理される。

```
dam = (dam + r) / (r + 1)
```

## モンスターへの効果

`switch_effects_monster()` (effect-monster-switcher.cpp) で `effect_monster_nothing()` に委譲される（PSY_SPEAR / MANA などと共通）。

- 見えていれば `obvious` を真にするのみ。
- 耐性・弱点によるダメージ補正は一切なく、常に等倍でダメージが通る。

## プレイヤーへの効果

処理は `effect_player_missile()` (effect-player-resist-hurt.cpp)。MONSTER_MELEE（モンスターの打撃）と共通。

```
get_damage = take_hit(player_ptr, DAMAGE_ATTACK, dam, killer);
```

- ダメージ倍率補正や耐性判定はなく、そのままの威力でダメージを受ける。
- 盲目時は「何かで攻撃された！」と表示される。
- 追加の状態異常は発生しない。

## アイテムへの効果

`affect_item()` (effect-item.cpp) に MISSILE 属性の case は存在せず、床のアイテムを破壊しない。

## 地形への効果

`affect_feature()` (effect-feature.cpp) に MISSILE 属性の case は存在せず（樹木破壊メッセージの対象属性でもない）、地形への変化はない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
