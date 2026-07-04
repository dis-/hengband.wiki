# チェンジ・モンスター / AttributeType::OLD_POLY

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 52 |
| enum | `AttributeType::OLD_POLY` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_old_poly()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

チェンジ・モンスター（OLD_POLY）は、対象のモンスターを別の種族へ変身（ポリモーフ）させる属性である。ダメージは常に0で、変身の成否のみを判定する。強力なモンスターは抵抗する。

## モンスターへの効果

`effect_monster_old_poly`（`effect-monster-oldies.cpp`）で処理される。まず変身フラグ `do_polymorph` を立てたうえで、以下のいずれかに該当すると抵抗され、変身は起きない。

| 抵抗条件 |
| --- |
| ユニークモンスター（`MonsterKindType::UNIQUE`） |
| クエスト出現モンスター（`MonsterMiscType::QUESTOR`） |
| モンスターのレベルが下記の判定値を上回る |

レベル判定式（この値を `monrace->level` が上回ると抵抗）:

```
randint1(max(1, dam - 10)) + 10
```

抵抗した場合のメッセージ:

```
には効果がなかった。
```

抵抗しなければ後続処理で実際にポリモーフが実行される。いずれの場合もダメージは0。

## プレイヤーへの効果

`switch_effects_player`（`effect-player-switcher.cpp`）に OLD_POLY のケースは無く、default に落ちてダメージ0となる。プレイヤーへの効果は無い。

## アイテムへの効果

`effect-item.cpp` に OLD_POLY のケースは無い。アイテムへの効果は無い。

## 地形への効果

`effect-feature.cpp` に OLD_POLY のケースは無い。地形への効果は無い。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
