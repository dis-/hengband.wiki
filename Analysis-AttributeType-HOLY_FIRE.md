# 聖なる炎 / AttributeType::HOLY_FIRE

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 79 |
| enum | `AttributeType::HOLY_FIRE` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_holy_fire()` |
| モンスター処理 | `effect_monster_holy_fire()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | `0x00` |

## 概要

聖光 (HOLY_FIRE) 属性は、神聖な光の炎による攻撃。善良なモンスターには効かず、邪悪なモンスターに大ダメージを与える。プレイヤー側ではプレイヤーの善悪傾向 (alignment) によってダメージが変動する。

ボール系の距離減衰は共通の式で処理される。

```
dam = (dam + r) / (r + 1)
```

## モンスターへの効果

処理は `effect_monster_holy_fire()` (effect-monster-resist-hurt.cpp)。

- 善良 (GOOD) なモンスターには完全に無効。
- 邪悪 (EVIL) なモンスターには倍のダメージ。
- どちらでもないモンスターにはダメージが減衰する。

種別によるダメージ倍率:

| 条件 | ダメージ倍率 | メッセージ |
| --- | --- | --- |
| 善良 (GOOD) | 0（無効） | 「には完全な耐性がある！」 |
| 邪悪 (EVIL) | ×2 | 「はひどい痛手をうけた。」 |
| 上記以外 | ×3 ÷ (randint1(6)+6)（実効 3/7〜3/12） | 「には耐性がある。」 |

```
// 邪悪
dam = dam * 2;
// 中立
dam = dam * 3 / (randint1(6) + 6);
```

## プレイヤーへの効果

処理は `effect_player_holy_fire()` (effect-player-resist-hurt.cpp)。ダメージ倍率は `calc_holy_fire_damage_rate()` による。

```
dam = dam * calc_holy_fire_damage_rate(player_ptr, CALC_RAND) / 100;
```

ダメージ倍率 `calc_holy_fire_damage_rate()`（プレイヤーの善悪傾向 alignment による）:

| 条件 | 倍率 |
| --- | --- |
| alignment > 10（善） | ×1/2 |
| alignment < -10（悪） | ×2 |
| 上記以外（中立） | ×1（等倍） |

- 追加の状態異常は発生しない。
- 盲目時は「何かで攻撃された！」と表示される。

## アイテムへの効果

処理は `affect_item()` (effect-item.cpp) の HOLY_FIRE / HELL_FIRE 共通 case。

- 床にある呪われたアイテム (`is_cursed()`) のみ破壊される。
- 破壊メッセージ:「（アイテム名）は壊れてしまった！」
- 呪われていないアイテムは影響を受けない。

## 地形への効果

処理は `affect_feature()` (effect-feature.cpp) で、HOLY_FIRE は「ほとんどの効果を無視する」グループ（break のみ）に含まれる。地形への変化はない（樹木破壊メッセージの対象属性でもない）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
