# 撮影 / AttributeType::PHOTO

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 106 |
| enum | `AttributeType::PHOTO` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_photo()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | `0x06` |

## 概要

撮影（`AttributeType::PHOTO`、`GF_PHOTO`）は、対象モンスターを「写真に撮る」属性である。撮影の副次効果として閃光（光）ダメージを与え、撮影後には写真アイテムを生成してプレイヤーの足元に落とす。処理は `effect_monster_photo()`（`src/effect/effect-monster-switcher.cpp`）と、後処理の `postprocess_by_taking_photo()`（`src/effect/effect-monster.cpp`）にある。

## モンスターへの効果

`effect_monster_photo()` の処理内容:

プレイヤー起因（`is_player()`）の場合、まず次のメッセージ:

> %sを写真に撮った。

続いてモンスターの光耐性（`MonsterResistanceType::HURT_LITE`＝光に弱い）で分岐する。

| 条件 | 効果 |
| --- | --- |
| `HURT_LITE` を持つ（光に弱い） | ダメージはそのまま。見えていれば `obvious`、種族知識に `HURT_LITE` を記録。下記のメッセージを設定 |
| `HURT_LITE` を持たない | `dam = 0`（ダメージ無効化） |

光に弱いモンスターに設定されるメッセージ:

> は光に身をすくめた！

（死亡時）

> は光を受けてしぼんでしまった！

最後に `em_ptr->photo` に対象モンスターの種族ID（`r_idx`）を格納し、後続処理へ渡す。すなわち PHOTO は「光に弱い相手にのみ閃光ダメージが通り、それ以外にはダメージ0」という光属性系の挙動を持つ。

**撮影の後処理**（`postprocess_by_taking_photo()`）: `photo` が0でなければ、種族IDを `pval` に持つ写真アイテム（`ItemKindType::STATUE`／`SV_PHOTO`）を生成し、完全鑑定済みの状態にしてプレイヤーの足元へ落とす（`drop_near`）。

## プレイヤーへの効果

`switch_effects_player()`（`src/effect/effect-player-switcher.cpp`）に PHOTO の分岐は無く、`default` に落ちて `dam = 0` となり、プレイヤーには何の効果も無い。

## アイテムへの効果

`affect_item()`（`src/effect/effect-item.cpp`）に PHOTO の分岐は無く、`default`（`break` のみ）に落ちるため、既存アイテムには影響しない。なお撮影で生成される写真アイテムは前述のモンスター効果の後処理側で新規に落とされるものであり、`affect_item()` の処理とは別である。

## 地形への効果

`affect_feature()`（`src/effect/effect-feature.cpp`）に PHOTO の分岐は無く、`default`（`break` のみ）に落ちるため、地形には一切影響しない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
