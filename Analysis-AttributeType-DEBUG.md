# デバッグ / AttributeType::DEBUG

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 11 |
| enum | `AttributeType::DEBUG` |
| 分類 | その他 / Other |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_nothing()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | `0x0F` |

## 概要

デバッグ用必中属性（`AttributeType::DEBUG`、`GF_DEBUG`）は、開発・デバッグ用途の属性である。属性固有の効果（状態異常や特殊挙動）を一切持たない代わりに、あらゆる耐性を無視してダメージだけを通す「必中」の性質を持つ。ウィザードモード等でのダメージ試験に用いられる。

## モンスターへの効果

`switch_effects_monster()`（`src/effect/effect-monster-switcher.cpp`）では、DEBUG は `effect_monster_nothing()` に振り分けられ、状態異常などの属性固有効果は一切与えず、見えていれば `obvious` を立てるのみである。

DEBUG の特異点は耐性処理にある。`exe_affect_monster()`（`src/effect/effect-monster.cpp`）では、通常「完全耐性」（`MonsterResistanceType::RESIST_ALL`）を持つモンスターはあらゆる効果を無効化するが、DEBUG はこれを貫通する。

```cpp
bool ignore_res_all = (em_ptr->attribute == AttributeType::DEBUG);
ignore_res_all |= (em_ptr->attribute == AttributeType::MONSTER_MELEE);
ignore_res_all |= (em_ptr->attribute == AttributeType::MONSTER_SHOOT);

if (RESIST_ALL を持つ && ignore_res_all) {
    return switch_effects_monster(...); // 耐性を無視して効果処理へ
}
```

| モンスターの状態 | 通常属性 | DEBUG |
| --- | --- | --- |
| `RESIST_ALL` を持つ | 「には完全な耐性がある！」でダメージ0 | 耐性を無視してダメージが通る |

これにより DEBUG は、完全耐性持ちを含むすべてのモンスターへダメージを通す必中属性として機能する。

## プレイヤーへの効果

`switch_effects_player()`（`src/effect/effect-player-switcher.cpp`）に DEBUG の分岐は無く、`default` に落ちて `dam = 0` となり、プレイヤーには何の効果も無い。

## アイテムへの効果

`affect_item()`（`src/effect/effect-item.cpp`）に DEBUG の分岐は無く、`default`（`break` のみ）に落ちるため、アイテムには一切影響しない。

## 地形への効果

`affect_feature()`（`src/effect/effect-feature.cpp`）に DEBUG の分岐は無く、`default`（`break` のみ）に落ちるため、地形には一切影響しない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
