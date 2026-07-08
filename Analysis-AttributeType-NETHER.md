# 地獄 / AttributeType::NETHER

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 31 |
| enum | `AttributeType::NETHER` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_nether()` |
| モンスター処理 | `effect_monster_nether()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | `0x07` |

## 概要

地獄（NETHER）属性は、死と冥界の力による攻撃属性である。追加効果としてプレイヤーの経験値を吸収する。アンデッドは完全な耐性を持ち、幽霊（スペクター）系はダメージを受けず回復する。

## モンスターへの効果

`effect_monster_nether` による処理。まず耐性判定 `effect_monster_nether_resist` を行う。

- 地獄耐性（`RESIST_NETHER`）を持ち、かつアンデッド（`UNDEAD`）の場合、「には完全な耐性がある！」と表示されダメージ 0。
- 地獄耐性を持つがアンデッドでない場合、「には耐性がある。」と表示されダメージ減少。
- 地獄耐性が無く、邪悪（`EVIL`）でもない場合はそのまま。
- 地獄耐性が無いが邪悪な場合、「はいくらか耐性を示した。」と表示されダメージが半減する。

| 条件 | ダメージ倍率 |
| --- | --- |
| 地獄耐性あり・アンデッド | ×0（完全耐性） |
| 地獄耐性あり・非アンデッド | ×3 ÷ (1d6 + 6) |
| 地獄耐性なし・邪悪 | ÷2 |
| 地獄耐性なし・非邪悪 | 等倍 |

## プレイヤーへの効果

`effect_player_nether` による処理。目が見えない場合「地獄の力で攻撃された！」と表示される。

スペクター（`SPECTRE`）種族の場合、ダメージを受けず、分身状態でなければ以下で回復する。

```
hp_player(dam / 4)
```

それ以外の種族では、ダメージが補正される。

```
dam = dam * calc_nether_damage_rate() / 100
```

地獄耐性が無く、分身状態でもない場合、経験値吸収が発生する。

```
drain_exp(200 + exp/100, 200 + exp/1000, 75)
```

## アイテムへの効果

`affect_item` に地獄属性（`NETHER`）の分岐は無く、アイテムへの固有効果は無い。

## 地形への効果

`affect_feature` に地獄属性（`NETHER`）の分岐は無く、木を含め地形への固有効果は無い。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
