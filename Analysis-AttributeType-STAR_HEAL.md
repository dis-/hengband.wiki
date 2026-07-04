# 星の癒し / AttributeType::STAR_HEAL

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 112 |
| enum | `AttributeType::STAR_HEAL` |
| 分類 | その他 / Other |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_star_heal()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

星の癒し（`AttributeType::STAR_HEAL`、`GF_STAR_HEAL`）は、対象モンスターを回復させる属性である。処理は `effect_monster_star_heal()`（`src/effect/effect-monster-oldies.cpp`）にある。

睡眠を解除し、最大HPが減少している場合はそれを回復させ、さらにダメージ値（`dam`）が指定されていれば通常回復（`effect_monster_old_heal`）を適用してHP・混乱・朦朧・恐怖を癒やす。プレイヤーにとっては、味方モンスターの立て直しなどに用いる支援属性である。

## モンスターへの効果

`effect_monster_star_heal()` の処理内容:

1. 見えていれば `obvious` を立てる。
2. 睡眠状態を解除する（`set_monster_csleep(..., 0)`）。
3. 最大HP（`maxhp`）が本来の最大値（`max_maxhp`）を下回っている場合、`maxhp` を `max_maxhp` まで戻す。見えていれば次のメッセージ:

> %s^の強さが戻った。

4. その後の分岐は `dam` の有無による:

| `dam` | 処理 | 戻り値 |
| --- | --- | --- |
| 0 | ヘルスバー更新のみ（騎乗中なら騎乗表示も更新）。追加回復なし | `PROCESS_FALSE` |
| 1以上 | `effect_monster_old_heal()` を呼び追加回復 | `PROCESS_TRUE` |

`dam` が指定された場合に呼ばれる `effect_monster_old_heal()` では、睡眠解除に加えて以下を行う。

- 朦朧（stun）を解除:

> %s^は朦朧状態から立ち直った。

- 混乱を解除:

> %s^は混乱から立ち直った。

- 恐怖を解除:

> %s^は勇気を取り戻した。

- HPが `MONSTER_MAXHP` 未満なら `hp += dam`、`maxhp` を超えないようクランプ。回復後のメッセージ:

> は体力を回復したようだ。

- 対象がハンセン病患者（LEPER）の場合は治癒フラグを立てる。

なお回復に伴い、プレイヤー起因（`is_player()`）のときは徳（Virtue）が変動する（生命力、また対象の種別に応じて思いやり・自然・個人主義など）。

## プレイヤーへの効果

`switch_effects_player()`（`src/effect/effect-player-switcher.cpp`）に STAR_HEAL の分岐は無く、`default` に落ちて `dam = 0` となり、プレイヤーには何の効果も無い。

## アイテムへの効果

`affect_item()`（`src/effect/effect-item.cpp`）に STAR_HEAL の分岐は無く、`default`（`break` のみ）に落ちるため、アイテムには一切影響しない。

## 地形への効果

`affect_feature()`（`src/effect/effect-feature.cpp`）に STAR_HEAL の分岐は無く、`default`（`break` のみ）に落ちるため、地形には一切影響しない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
