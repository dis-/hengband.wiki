# パニック・モンスター / AttributeType::OLD_CONF

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 56 |
| enum | `AttributeType::OLD_CONF` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_old_conf()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

パニック・モンスター (OLD_CONF) 属性は、対象モンスターを混乱させる効果。ダメージは与えない（処理後に `dam = 0`）。効果はモンスターへの混乱付与のみで、プレイヤー・アイテム・地形への効果はない。

## モンスターへの効果

処理は `effect_monster_old_conf()` (effect-monster-oldies.cpp)。

まず付与する混乱量が決定される。

```
do_conf = Dice::roll(3, dam / 2) + 1;   // 3d(dam/2) + 1
```

その後、次のいずれかが真なら抵抗となり、混乱量が 0 に戻され「には効果がなかった。」と表示される。

```
monrace.kind_flags.has(UNIQUE)
|| monrace.resistance_flags.has(NO_CONF)
|| (monrace.level > randint1(std::max(1, dam - 10)) + 10)
```

| 条件 | 内容 |
| --- | --- |
| ユニーク (UNIQUE) | 抵抗 |
| 混乱しない (NO_CONF) | 抵抗 |
| レベル判定 `monrace.level > randint1(max(1, dam-10)) + 10` | 抵抗 |

抵抗されなければ算出された混乱量が付与される。

## プレイヤーへの効果

OLD_CONF に対応するプレイヤー側 case は `effect-player-switcher.cpp` に存在せず、`default` により `dam = 0` となり効果はない。

## アイテムへの効果

`affect_item()` (effect-item.cpp) に OLD_CONF の case は存在せず、床のアイテムに影響しない。

## 地形への効果

`affect_feature()` (effect-feature.cpp) に OLD_CONF の case は存在せず、地形を変化させない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
