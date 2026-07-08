# 邪悪拘束 / AttributeType::STASIS_EVIL

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 115 |
| enum | `AttributeType::STASIS_EVIL` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_stasis()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

邪悪拘束（STASIS_EVIL）は、邪悪なモンスターを一定時間動けない状態（麻痺・拘束）にする属性である。通常の拘束（STASIS）と同じ処理を用いるが、邪悪（EVIL）でないモンスターには効果が無いという追加条件を持つ。ダメージは常に0。

## モンスターへの効果

`effect_monster_stasis`（`effect-monster-oldies.cpp`、`to_evil = true`）で処理される。以下のいずれかに該当すると抵抗し、効果が無い。

| 抵抗条件 |
| --- |
| ユニークモンスター（`MonsterKindType::UNIQUE`） |
| モンスターのレベルが下記の判定値を上回る |
| 邪悪（`MonsterKindType::EVIL`）でない |

判定に用いるダメージ値と式:

```
stasis_damage = (dam - 10) < 1 ? 1 : (dam - 10)
monrace->level > randint1(stasis_damage) + 10  のとき抵抗
to_evil = true のため、EVIL 属性を持たないモンスターも抵抗
```

抵抗した場合のメッセージ:

```
には効果がなかった。
```

抵抗しなければ拘束状態にする（`do_sleep = 500`）。

```
は動けなくなった！
```

ダメージは常に0。

## プレイヤーへの効果

`effect-player-switcher.cpp` に STASIS_EVIL のケースは無く、default に落ちてダメージ0となる。プレイヤーへの効果は無い。

## アイテムへの効果

`effect-item.cpp` に STASIS_EVIL のケースは無い。アイテムへの効果は無い。

## 地形への効果

`effect-feature.cpp` に STASIS_EVIL のケースは無い。地形への効果は無い。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
