# 閃光 / AttributeType::LITE

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 15 |
| enum | `AttributeType::LITE` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_lite()` |
| モンスター処理 | `effect_monster_lite()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x06` |

## 概要

閃光 (LITE) 属性は光による攻撃。プレイヤーが放つビーム/ボルト/ボール系では、`project()` 内で breath またはビーム (`PROJECT_BEAM`) の場合に `PROJECT_LOS` フラグが付与され、光が視線 (Line of Sight) の通る限り届く挙動になる。

ボール系の距離減衰は共通で、爆心からの距離 `r` に対して以下の式で基本威力が減衰する。

```
dam = (dam + r) / (r + 1)
```

## モンスターへの効果

処理は `effect_monster_lite()` (effect-monster-lite-dark.cpp)。

- 光耐性 (RESIST_LITE) を持つモンスターは「には耐性がある！」と表示され、ダメージが減衰する。
- 光耐性を持たず、光弱点 (HURT_LITE) を持つモンスターはダメージが倍増し、専用メッセージが表示される。
- どちらも持たないモンスターには倍率補正なし。

耐性・弱点によるダメージ倍率:

| 条件 | ダメージ倍率 |
| --- | --- |
| 光耐性 (RESIST_LITE) | ×2 ÷ (randint1(6)+6)（実効 2/7〜2/12） |
| 光弱点 (HURT_LITE) | ×2 |
| 上記なし | ×1（等倍） |

```
// 光耐性
dam = dam * 2 / (randint1(6) + 6);
// 光弱点
dam = dam * 2;
```

光弱点のモンスターに対するメッセージ:

- 命中時: 「は光に身をすくめた！」
- 死亡時: 「は光を受けてしぼんでしまった！」

## プレイヤーへの効果

処理は `effect_player_lite()` (effect-player-resist-hurt.cpp)。ダメージ倍率は `calc_lite_damage_rate()` による。

```
dam = dam * calc_lite_damage_rate(player_ptr) / 100;
```

ダメージ倍率 `calc_lite_damage_rate()`:

| 条件 | 倍率 |
| --- | --- |
| 光免疫 (immune_lite) | 0%（無効） |
| 光弱点 (VUL_LITE) かつ アンデッド系種族 | ×2 |
| 光弱点 (VUL_LITE) かつ 上記以外 | ×4/3 |
| 光耐性 (resist_lite) | ×400 ÷ randrate(4,7)（実効 400/28〜400/49 相当 ≒ 8〜14%） |
| 幽体化 (wraith_form) 中 | ×2 |

（上記の各補正は該当すれば累積で適用される）

追加効果:

- 盲目でなく、光耐性・盲目耐性のいずれも持たず、多重影でない場合、`randint1(5)+2` ターンの盲目になる。
- アンデッド系種族で光弱点 (VUL_LITE) を持つ場合、「光で肉体が焦がされた！」と表示される（多重影中を除く）。
- 幽体化 (wraith_form) 中の場合、多重影中でなければ幽体化が解除され「閃光のため非物質的な影の存在でいられなくなった。」と表示される。
- 盲目時は攻撃を受けると「何かで攻撃された！」と表示される。

## アイテムへの効果

`affect_item()` (effect-item.cpp) に LITE 属性の case は存在せず、床のアイテムを破壊しない。

## 地形への効果

処理は `affect_feature()` (effect-feature.cpp) の LITE_WEAK / LITE 共通 case。

- ダンジョンが暗黒属性 (DARKNESS) を持つ場合は何もしない。
- それ以外では対象マスに `CAVE_GLOW` を付与して照らし、周辺の照明を更新する。
- マスにモンスターがいれば状態を更新する。
- プレイヤーがそのマスにいる場合、超隠密 (superstealth) 状態を解除する。

樹木マスに命中した場合、（LITE は樹木破壊メッセージの対象属性ではないため）特別な変化はない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
