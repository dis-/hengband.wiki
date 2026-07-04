# 精神吸収 / AttributeType::PSI_DRAIN

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 86 |
| enum | `AttributeType::PSI_DRAIN` |
| 分類 | 精神・呪い / Mind or curse |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_psi_drain()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x09` |

## 概要

精神吸収（PSI_DRAIN）はサイキック攻撃（PSI）と同じ耐性・跳ね返し機構を持つが、通ったダメージの一部を術者のMP（超能力パワー／魔力）に変換する点が異なる。モンスターに対しては視線判定・精神の性質による耐性が適用され、跳ね返された場合は術者のMPが吸われる。地形・アイテムには効果を及ぼさない。

## モンスターへの効果

### 耐性判定（PSIと共通、順に評価）

| 条件 | 結果 |
|------|------|
| EMPTY_MIND（精神を持たない）を持つ | 完全耐性。ダメージ0。「には完全な耐性がある！」 |
| STUPID / WEIRD_MIND / ANIMAL のいずれか、またはレベル > d(3×ダメージ) | 耐性。ダメージ 1/3。「には耐性がある！」 |

耐性を発動したモンスターのうち、UNDEAD または DEMON かつ レベル > 術者レベル/2 かつ 1/2 の確率で跳ね返しが発生。

> 「%sの堕落した精神は攻撃を跳ね返した！」

### MP変換（ダメージが通った場合）

ダメージが1以上のとき、変換量を計算：

```
変換MP = d(5, ダメージ) / 4
```

現在MPに加算（最大MPで上限）。

> 「あなたは%sの苦痛を（超能力パワー／魔力）に変換した！」

変換先は職業により異なり、超能力者（MINDCRAFTER）は「超能力パワー」、それ以外は「魔力」。

### 死亡時メッセージ

> 「の精神は崩壊し、肉体は抜け殻となった。」

## プレイヤーへの効果

PSI_DRAIN 属性がプレイヤーに向かう独立した処理は存在しない（`switch_effects_player` に分岐が無く default でダメージ0）。プレイヤーが影響を受けるのは、モンスターが攻撃を跳ね返した場合のみ。

跳ね返し発生後、プレイヤー側の反射判定：

```
randint0(100 + モンスターレベル / 2) < skill_sav  かつ  影分身でない
```

成立時：

> 「あなたは効力を跳ね返した！」

ダメージ0で終了。失敗時の分岐：

| 状況 | 効果 |
|------|------|
| 影分身中 | ダメージを受けるのみ（MP吸収なし）、ダメージ0にリセット |
| 通常 | MP吸収の後にダメージを受ける |

MP吸収：

> 「超能力パワーを吸いとられた！」

```
csp -= d(5, ダメージ) / 2   （0未満は0に補正）
```

## アイテムへの効果

なし（`affect_item` に PSI_DRAIN の分岐は存在しない）。

## 地形への効果

なし（`affect_feature` では「Ignore most effects」に分類される）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
