# 死の光線 / AttributeType::DEATH_RAY

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 77 |
| enum | `AttributeType::DEATH_RAY` |
| 分類 | 精神・呪い / Mind or curse |
| プレイヤー処理 | `effect_player_death_ray()` |
| モンスター処理 | `effect_monster_death_ray()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x07` |

## 概要

死の光線（DEATH_RAY）属性は、生命そのものを断つ攻撃属性である。非生物（アンデッド・悪魔・無生物）には完全に無効だが、生物に対しては確率で耐性を突破して即死級のダメージを与える。

## モンスターへの効果

`effect_monster_death_ray` による処理。

生きていないモンスター（`has_living_flag()` が偽、すなわちアンデッド・悪魔・無生物など）に対しては、「には完全な耐性がある！」と表示されダメージ 0 となる（完全無効）。

生きているモンスターに対しては、以下のいずれかを満たすと耐性判定に成功し、「には耐性がある！」と表示されダメージ 0 となる。

```
耐性成立 = (ユニークかつ 1d888 != 666)
        または ((モンスターのレベル + 1d20) > 1d(caster_lev/2 + 1d10) かつ 1d100 != 66)
```

耐性が成立しなければ、そのままのダメージが通る。

## プレイヤーへの効果

`effect_player_death_ray` による処理。目が見えない場合「何か非常に冷たいもので攻撃された！」と表示される。ダメージは補正される。

```
dam = dam * calc_deathray_damage_rate() / 100
```

追加のステータス効果は無い。

## アイテムへの効果

`affect_item` に死の光線属性（`DEATH_RAY`）の分岐は無く、アイテムへの固有効果は無い。

## 地形への効果

`affect_feature` において、木（`TREE`）に対しては「木は枯れた。」と表示され、1/3 の確率で藪、それ以外で草地に変化する。それ以外の地形に対する固有の効果は無い。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
