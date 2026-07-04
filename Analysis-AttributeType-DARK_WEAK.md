# 弱い暗黒 / AttributeType::DARK_WEAK

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 18 |
| enum | `AttributeType::DARK_WEAK` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | 未処理（defaultでスキップ/ダメージ0） |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x07` |

## 概要

弱暗 (DARK_WEAK) 属性は、ダメージを与えることを目的としない弱い闇の属性。主にマスを暗くするために使われる。

## モンスターへの効果

`switch_effects_monster()` (effect-monster-switcher.cpp) に DARK_WEAK の case は存在せず、default に落ちる。この場合 `skipped` が真になりダメージが 0 になる。モンスターにダメージや状態異常は与えない。

## プレイヤーへの効果

`switch_effects_player()` (effect-player-switcher.cpp) に DARK_WEAK の case は存在せず、default に落ちてダメージが 0 になる。プレイヤーには影響しない。

## アイテムへの効果

`affect_item()` (effect-item.cpp) に DARK_WEAK 属性の case は存在せず、床のアイテムを破壊しない。

## 地形への効果

処理は `affect_feature()` (effect-feature.cpp) の DARK_WEAK / DARK / ABYSS 共通 case（マスを暗くする処理）。暗黒 (DARK) と同一の処理。

- 幻影階 (phase out) 中、または対象マスが鏡の場合は何もしない。
- 地下、または夜間の場合、隣接する 8 マスのいずれかが発光地形 (GLOW) を持っていれば暗くしない。
- 上記条件を満たせば対象マスの `CAVE_GLOW` を消去して暗くする。
- 地形が REMEMBER 特性を持たない、または闇の元素耐性 (ElementRealmType::DARKNESS) を持つ場合、マスの記憶 (CAVE_MARK) を消去する。
- 周辺の照明を更新し、マスにモンスターがいれば状態を更新する。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
