# 念動力 / AttributeType::TELEKINESIS

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 87 |
| enum | `AttributeType::TELEKINESIS` |
| 分類 | 精神・呪い / Mind or curse |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_telekinesis()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x09` |

## 概要

テレキネシス（TELEKINESIS）は対象モンスターを念力で朦朧させ、確率で短距離テレポート（追い払い）させる属性。ユニークや高レベルのモンスターには朦朧が無効化される。地形・アイテムには効果を及ぼさない。

## モンスターへの効果

### テレポート（追い払い）

1/4 の確率で発動。

| 条件 | テレポート距離 |
|------|----------------|
| 騎乗中のモンスター | 0（テレポートしない） |
| それ以外 | 7 |

距離7の short teleport（`teleport_away`）で追い払われる。

### 朦朧

```
朦朧 = d((術者レベル / 20) + 3, ダメージ) + 1
```

ただし以下の場合は朦朧が0にリセットされ、`obvious` も false（＝効果なし扱い）。

| 条件 |
|------|
| UNIQUE を持つ |
| レベル > 5 + d(ダメージ) |

### ダメージ

直接ダメージ属性ではなく、朦朧とテレポートのみを与える（`dam` は damage としては用いられない）。

## プレイヤーへの効果

なし（`switch_effects_player` に TELEKINESIS の分岐は存在せず、default でダメージ0）。

## アイテムへの効果

なし（`affect_item` に TELEKINESIS の分岐は存在しない）。

## 地形への効果

なし（`affect_feature` では「Ignore most effects」に分類される）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
