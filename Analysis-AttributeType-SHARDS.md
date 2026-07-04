# 破片 / AttributeType::SHARDS

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 20 |
| enum | `AttributeType::SHARDS` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_shards()` |
| モンスター処理 | `effect_monster_shards()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | `0x08` |

## 概要

破片（SHARDS）属性は、鋭い破片による物理的な打撃を与える属性である。命中したプレイヤーには切り傷を負わせ、冷気に弱いアイテム（薬・ロッド等）を砕く。ガラス系の地形や鏡を破壊する効果も持つ。

## モンスターへの効果

`effect_monster_shards` により処理される。

- 破片への耐性（RESIST_SHARDS）を持たないモンスターには、通常どおりダメージが通る（副次効果なし）。
- 破片耐性を持つモンスターは「には耐性がある。」というメッセージとともにダメージが軽減される。

```
耐性ありのダメージ = ダメージ × 3 ÷ (randint1(6) + 6)
```

| 状態 | ダメージ倍率 | メッセージ |
| --- | --- | --- |
| 耐性なし | ×1（軽減なし） | ― |
| 破片耐性あり（RESIST_SHARDS） | ×3 ÷ (7〜12) | には耐性がある。 |

## プレイヤーへの効果

`effect_player_shards` により処理される。盲目時のメッセージは「何か鋭いもので攻撃された！」。

- ダメージは破片耐性の有無で倍率補正される。

```
ダメージ = ダメージ × calc_shards_damage_rate() ÷ 100
```

| 状態 | ダメージ倍率 |
| --- | --- |
| 破片耐性なし | ×100%（等倍） |
| 破片耐性あり | ×600 ÷ (randrate(4,7)) ＝ 約 50%〜85% |

- 破片耐性がなく、かつ多重影（幻影分身）でない場合、ダメージ量に等しい値の切り傷（cut）を受ける。

```
切り傷 = mod_cut(ダメージ)
```

- 破片耐性がない、または 1/13 の確率で、冷気に弱いアイテムが被害を受ける（`inventory_damage(BreakerCold(), 2)`）。

## アイテムへの効果

`affect_item` で ICE / SHARDS / FORCE / SOUND と共通処理される。

- 冷気を嫌うアイテム（`BreakerCold().hates()`、主に薬など）は砕け散る。メッセージは「砕け散ってしまった！」。
- 固定・ランダムアーティファクトは影響を受けない（「影響を受けない！」）。

## 地形への効果

`affect_feature` で ROCKET と共通処理される。

- 対象地点に鏡がある場合、「鏡が割れた！」と表示して鏡を破壊し、さらに破片属性の爆発（半径2、威力 `プレイヤーレベル ÷ 2 + 5`）を誘発する。
- 木（TREE）に当たると「木は粉砕された。」と表示され、1/3 の確率で藪、それ以外は草地に変わる。
- ガラス系地形（GLASS）で永久地形（PERMANENT）でなく、ダメージが 50 以上の場合、地形を破壊する。破壊時、視認していれば「（地形名）が割れた！」と表示される。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
