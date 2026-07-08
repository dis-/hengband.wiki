# 弱い閃光 / AttributeType::LITE_WEAK

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 17 |
| enum | `AttributeType::LITE_WEAK` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_lite_weak()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x06` |

## 概要

弱光 (LITE_WEAK) 属性は、光を弱点とするモンスターにのみ効く弱い光。閃光 (LITE) と同じく、`project()` 内で breath またはビーム (`PROJECT_BEAM`) の場合に `PROJECT_LOS` フラグが付与され、視線の通る限り光が届く。

ボール系の距離減衰は共通の式で処理される。

```
dam = (dam + r) / (r + 1)
```

## モンスターへの効果

処理は `effect_monster_lite_weak()` (effect-monster-lite-dark.cpp)。

- ダメージが 0 の場合は `skipped` として何もしない。
- 光弱点 (HURT_LITE) を持たないモンスターにはダメージが 0 になる（無効）。
- 光弱点 (HURT_LITE) を持つモンスターにはそのままダメージが通り、専用メッセージが表示される。倍率補正はない（LITE と異なりダメージ倍増はしない）。

光弱点のモンスターに対するメッセージ:

- 命中時: 「は光に身をすくめた！」
- 死亡時: 「は光を受けてしぼんでしまった！」

## プレイヤーへの効果

`switch_effects_player()` (effect-player-switcher.cpp) に LITE_WEAK の case は存在せず、default に落ちてダメージが 0 になる。プレイヤーには影響しない。

## アイテムへの効果

`affect_item()` (effect-item.cpp) に LITE_WEAK 属性の case は存在せず、床のアイテムを破壊しない。

## 地形への効果

処理は `affect_feature()` (effect-feature.cpp) の LITE_WEAK / LITE 共通 case で、閃光 (LITE) と同一。

- ダンジョンが暗黒属性 (DARKNESS) を持つ場合は何もしない。
- それ以外では対象マスに `CAVE_GLOW` を付与して照らし、周辺の照明を更新する。
- マスにモンスターがいれば状態を更新する。
- プレイヤーがそのマスにいる場合、超隠密 (superstealth) 状態を解除する。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
