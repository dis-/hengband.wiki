# 空腹 / AttributeType::HUNGRY

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 120 |
| enum | `AttributeType::HUNGRY` |
| 分類 | その他 / Other |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | 未処理（defaultでスキップ/ダメージ0） |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

空腹 (HUNGRY) は、対象の満腹度を減少させる属性である。魔法効果 (projection) としてはモンスター・プレイヤーいずれの switch にも該当処理がなく、ダメージは 0 となる。実際の空腹効果はモンスターの近接攻撃 (RaceBlowEffectType::HUNGRY) を通じてプレイヤーの満腹度を減少させる形で発生する。

## モンスターへの効果

魔法効果としての空腹属性に対する専用処理はなく、switch_effects_monster の default に落ちてダメージは 0、skipped となる。

## プレイヤーへの効果

魔法効果としての空腹属性に対するプレイヤー専用処理はなく、ダメージは 0 となる (switch_effects_player の default)。

満腹度減少は、モンスターの近接打撃 (HUNGRY 打撃) を受けた際に発生する。処理は `calc_blow_hungry` → `process_monster_attack_hungry` (monster-attack-switcher.cpp / monster-eating.cpp) で行われる。

まず打撃ダメージ量が以下で補正される。

```
急速回復 (regenerate) があれば damage *= 2
遅消化 (slow_digest) があれば damage /= 2
```

「あなたは腹が減った！」と表示され、補正後の damage 分だけ満腹度 (food) が減少する。ただし境界値をまたぐ場合は以下のように調整される。

| 条件 | 満腹度の設定 |
| --- | --- |
| food ≥ PY_FOOD_ALERT かつ 減算後 < PY_FOOD_ALERT | PY_FOOD_ALERT - 1 |
| food > PY_FOOD_FAINT かつ 減算後 ≤ PY_FOOD_FAINT | PY_FOOD_FAINT |
| 上記以外 | food - damage |

## アイテムへの効果

アイテムへの効果はない。

## 地形への効果

地形への効果はない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
