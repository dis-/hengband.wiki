# スロウ・モンスター / AttributeType::OLD_SLOW

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 55 |
| enum | `AttributeType::OLD_SLOW` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | `effect_player_old_slow()` |
| モンスター処理 | `effect_monster_old_slow()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

スロウ・モンスター（OLD_SLOW）は、対象のモンスターを減速させる属性である。プレイヤーが対象の場合は自身が減速する。ダメージは常に0。強力なモンスターは抵抗する。

## モンスターへの効果

`effect_monster_old_slow`（`effect-monster-oldies.cpp`）で処理される。以下のいずれかに該当すると抵抗し、効果が無い。

| 抵抗条件 |
| --- |
| ユニークモンスター（`MonsterKindType::UNIQUE`） |
| モンスターのレベルが下記の判定値を上回る |

レベル判定式（この値を `monrace->level` が上回ると抵抗）:

```
randint1(max(1, dam - 10)) + 10
```

抵抗した場合のメッセージ:

```
には効果がなかった。
```

抵抗しなければ減速を付与する。

減速量:

```
set_monster_slow(..., 現在の減速残り時間 + 50)
```

減速に成功した場合のメッセージ:

```
の動きが遅くなった。
```

ダメージは常に0。

## プレイヤーへの効果

`effect_player_old_slow`（`effect-player-oldies.cpp`）で処理される。盲目状態のときのメッセージ:

```
何か遅いもので攻撃された！
```

`BadStatusSetter(player_ptr).mod_deceleration(randint0(4) + 4, false)` により減速を付与する。

## アイテムへの効果

`effect-item.cpp` に OLD_SLOW のケースは無い。アイテムへの効果は無い。

## 地形への効果

`effect-feature.cpp` に OLD_SLOW のケースは無い。地形への効果は無い。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
