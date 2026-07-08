# 精神支配 / AttributeType::DOMINATION

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 89 |
| enum | `AttributeType::DOMINATION` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_domination()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x09` |

## 概要

精神支配（DOMINATION）は敵対的なモンスターの精神を支配し、隷属（ペット化）させる属性。ユニーク・クエスト対象・混乱耐性・高レベルのモンスターには支配が効かず、代わりに朦朧・混乱・恐怖のいずれかを与える。UNDEAD/DEMON の強力なモンスターは攻撃を跳ね返し、プレイヤー側に状態異常を及ぼすことがある。地形・アイテムには効果を及ぼさない。

## モンスターへの効果

敵対的でないモンスターには何もしない（そのまま継続）。

### 支配不能判定

以下のいずれかを満たすと支配は成立しない。

| 条件 |
|------|
| UNIQUE を持つ |
| QUESTOR（クエスト対象）を持つ |
| NO_CONF（混乱耐性）を持つ |
| レベル > d(max(1, ダメージ − 10)) + 10 |

この場合、混乱付与量（do_conf）は0にされ、跳ね返し処理（下記）へ進む。

### 跳ね返し（支配不能だった場合）

以下をすべて満たすと跳ね返しが発生する。満たさなければ「には効果がなかった。」。

- UNDEAD または DEMON（堕落した精神）である
- レベル > プレイヤーレベル / 2
- 1/2 の確率

> 「%sの堕落した精神は攻撃を跳ね返した！」

（跳ね返し後のプレイヤーへの影響は「プレイヤーへの効果」参照）

### 支配判定（支配可能だった場合）

魅了用セービングスロー `common_saving_throw_charm`（下記）に失敗すると隷属（ペット化）。

> 「があなたに隷属した。」

セービングスローに成功（抵抗）した場合、以下の追加効果：

| 抽選(1/4) | 効果 |
|-----------|------|
| 1 | 朦朧 ダメージ / 2 |
| 2 | 混乱 ダメージ / 2 |
| 3〜4 | 恐怖 ダメージ |

#### 魅了セービングスロー（common_saving_throw_charm）

以下のいずれかで無条件に抵抗（支配失敗）：闘技場内、RESIST_ALL、NO_CONF、QUESTOR、NOPET。
そうでなければ：

```
pow = ダメージ + (魅力補正 adj_chr_chm − 1)
UNIQUE または NAZGUL なら pow = pow * 2 / 3
抵抗成立: モンスターレベル > randint1(max(1, pow − 10)) + 5
```

## プレイヤーへの効果

DOMINATION 属性がプレイヤーへ向かう独立処理は存在しない（`switch_effects_player` に分岐が無く default でダメージ0）。プレイヤーが影響を受けるのは、モンスターが攻撃を跳ね返した場合のみ。

跳ね返し後のプレイヤー側の反射判定：

```
randint0(100 + モンスターレベル / 2) < skill_sav
```

成立時：

> 「しかし効力を跳ね返した！」

失敗時の追加効果：

| 抽選(1/4) | 効果 |
|-----------|------|
| 1 | 朦朧 ダメージ / 2 |
| 2 | 混乱 ダメージ / 2 |
| 3〜4 | 恐怖 ダメージ（NO_FEAR モンスターの跳ね返し時は「には効果がなかった。」で無効） |

## アイテムへの効果

なし（`affect_item` に DOMINATION の分岐は存在しない）。

## 地形への効果

なし（`affect_feature` では「Ignore most effects」に分類される）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
