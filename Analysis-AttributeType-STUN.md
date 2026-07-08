# 朦朧 / AttributeType::STUN

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 78 |
| enum | `AttributeType::STUN` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_stun()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

朦朧 (STUN) は、対象に朦朧状態を付与する魔法属性である。この属性自体はダメージを与えず (dam = 0)、朦朧値の蓄積のみを行う。プレイヤーへの専用処理・アイテム・地形への効果はない。

## モンスターへの効果

処理は `effect_monster_stun` (effect-monster-oldies.cpp) で行われる。

まず朦朧付与値 (do_stun) を以下で算出する。

```
do_stun = Dice::roll((caster_lev / 20) + 3, dam) + 1
```

（caster_lev は術者のレベル、dam は威力）

次の条件のいずれかを満たすと耐性ありとみなされ、朦朧は無効化される (do_stun = 0)。

| 耐性条件 |
| --- |
| ユニークモンスター (UNIQUE) である |
| level > randint1(max(1, dam - 10)) + 10 を満たす |

| 条件 | メッセージ | ダメージ |
| --- | --- | --- |
| 耐性あり | 「には効果がなかった。」 | 0 |
| 耐性なし | （朦朧の蓄積） | 0 |

蓄積された朦朧値は `effect_damage_piles_stun` (effect-monster.cpp) で適用される。朦朧耐性 (NO_STUN) を持つモンスターには適用されない。

| 状態 | メッセージ |
| --- | --- |
| 新規に朦朧 | 「はもうろうとした。」 |
| すでに朦朧中に追加 | 「はひどくもうろうとした。」（残り朦朧値 + do_stun/2 を加算） |

## プレイヤーへの効果

朦朧属性に対するプレイヤー専用の処理はなく、ダメージは 0 となる (switch_effects_player の default)。

## アイテムへの効果

アイテムへの効果はない。

## 地形への効果

地形への効果はない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
