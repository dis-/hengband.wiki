# スリープ・モンスター / AttributeType::OLD_SLEEP

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 57 |
| enum | `AttributeType::OLD_SLEEP` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | `effect_player_old_sleep()` |
| モンスター処理 | `effect_monster_old_sleep()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

スリープ・モンスター (OLD_SLEEP) 属性は、対象を眠らせる (麻痺させる) 効果。モンスターには睡眠、プレイヤーには麻痺として作用する。ダメージは与えない（処理後に `dam = 0`）。アイテム・地形への効果はない。

## モンスターへの効果

処理は `effect_monster_old_sleep()` (effect-monster-oldies.cpp)。

次のいずれかが真なら抵抗となり「には効果がなかった。」と表示される。

```
monrace.kind_flags.has(UNIQUE)
|| monrace.resistance_flags.has(NO_SLEEP)
|| (monrace.level > randint1(std::max(1, dam - 10)) + 10)
```

| 条件 | 内容 |
| --- | --- |
| ユニーク (UNIQUE) | 抵抗 |
| 眠らない (NO_SLEEP) | 抵抗 |
| レベル判定 `monrace.level > randint1(max(1, dam-10)) + 10` | 抵抗 |

抵抗されなかった場合:

- 「は眠り込んでしまった！」と表示される。
- 睡眠 (`do_sleep`) を 500 に設定する。

## プレイヤーへの効果

処理は `effect_player_old_sleep()` (effect-player-oldies.cpp)。

- 麻痺知らず (free_act) を持つ場合は何も起こらず終了する。
- 盲目状態の場合「眠ってしまった！」と表示される。
- 鉄人・悪夢モード (ironman_nightmare) の場合「恐ろしい光景が頭に浮かんできた。」と表示され、`sanity_blast()`（正気度攻撃）が発生する。
- `dam` ターンの麻痺 (`mod_paralysis`) を受ける。

## アイテムへの効果

`affect_item()` (effect-item.cpp) に OLD_SLEEP の case は存在せず、床のアイテムに影響しない。

## 地形への効果

`affect_feature()` (effect-feature.cpp) に OLD_SLEEP の case は存在せず、地形を変化させない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
