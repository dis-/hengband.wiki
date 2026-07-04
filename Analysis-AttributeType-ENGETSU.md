# 円月 / AttributeType::ENGETSU

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 104 |
| enum | `AttributeType::ENGETSU` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_engetsu()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

円月 (ENGETSU) は、剣術「幻惑」で用いられる特殊属性である。精神を持たないモンスター (EMPTY_MIND) や睡眠中のモンスターには無効。有効な場合、3回の試行で減速・朦朧・混乱・睡眠のいずれかをランダムに付与する。属性自体のダメージは常に 0。

## モンスターへの効果

処理は `effect_monster_engetsu` (effect-monster-switcher.cpp) で行われる。

以下の条件では無効となり、ダメージ 0・skipped となる。

| 条件 | メッセージ |
| --- | --- |
| 精神を持たない (EMPTY_MIND) | 「には効果がなかった。」 |
| 睡眠中 (is_asleep) | 「には効果がなかった。」 |

上記に該当しない場合、最大3回試行する。各試行では以下を行う。

- randint0(5) < 2 のとき (2/5) はその試行を失敗としてスキップ
- 効力値 power = 10 + randint1(max(1, dam - 10)) を算出し、level > power ならスキップ

試行が成立した場合、randint0(4) で以下の効果を抽選する。

| 抽選値 | 効果 | 条件・メッセージ |
| --- | --- | --- |
| 0 | 減速 | 非ユニークのみ。残り減速値 + 50。「の動きが遅くなった。」 |
| 1 | 朦朧 | 非ユニークのみ。do_stun = Dice::roll((lev/10)+3, dam) + 1。ユニークは do_stun = 0 |
| 2 | 混乱 | 非ユニークかつ NO_CONF なしのみ。do_conf = 10 + randint1(15)。「は混乱したようだ。」 |
| その他 | 睡眠 | 非ユニークかつ NO_SLEEP なしのみ。do_sleep = 500。「は眠り込んでしまった！」 |

睡眠が付与された (do_sleep > 0) 場合は、その時点で試行ループを終了する。

いずれの効果も成立しなかった場合、「には効果がなかった。」と表示され obvious は false。属性による直接ダメージ (dam) は常に 0。

## プレイヤーへの効果

円月属性に対するプレイヤー専用の処理はなく、ダメージは 0 となる (switch_effects_player の default)。

## アイテムへの効果

アイテムへの効果はない。

## 地形への効果

地形への効果はない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
