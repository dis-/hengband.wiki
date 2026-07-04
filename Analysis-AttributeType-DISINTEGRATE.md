# 分解 / AttributeType::DISINTEGRATE

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 81 |
| enum | `AttributeType::DISINTEGRATE` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_disintegration()` |
| モンスター処理 | `effect_monster_disintegration()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | `0x05` |

## 処理の読み方

- プレイヤーが効果を受ける場合は `switch_effects_player()` の分岐が使われます。
- モンスターが効果を受ける場合は `switch_effects_monster()` の分岐が使われます。
- 地形・アイテム欄が `○` の属性は、ダメージ以外に床/壁/ドア/罠/アイテム破壊などの副作用を持つ可能性があります。
- 弾色は `spell_color()` の新グラフィック分岐から抽出しています。通常表示では `gf_colors` のランダム色が使われる場合があります。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 05:30 UTC · hengband `5ebae9734` · `tools/generate-wiki.mjs`
