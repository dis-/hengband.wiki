# 毒 / AttributeType::POIS

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 2 |
| enum | `AttributeType::POIS` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_poison()` |
| モンスター処理 | `effect_monster_pois()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x03` |

## 概要

毒属性（AttributeType::POIS）は、毒による攻撃属性。主な発生源は毒のブレス、ポイズン・ボール、悪臭雲などのボール系呪文。

ボール系ではゼロ地点からの距離 `r` に応じて基礎減衰を受ける。

```
dam = (dam + r) / (r + 1)
```

## モンスターへの効果

`effect_monster_pois()` で処理される。毒免疫（IMMUNE_POISON）を持つモンスターのみ軽減され、それ以外は素通し（等倍）。

| 条件 | メッセージ | ダメージ倍率 |
| --- | --- | --- |
| IMMUNE_POISON 保持 | 「にはかなり耐性がある！」 | `dam /= 9` |
| 上記以外 | （なし） | 等倍 |

```
// 免疫時
dam /= 9;
```

## プレイヤーへの効果

`effect_player_poison()` で処理される。盲目時のみ「毒で攻撃された！」と表示。

ダメージ倍率は `calc_pois_damage_rate()` による。

```
per = 100
耐性(has_resist_pois)      : per = (per + 2) / 3
一時耐性(is_oppose_pois)   : per = (per + 2) / 3
dam = dam * per / 100
```

耐性と一時耐性（double_resist = is_oppose_pois）は乗算的に効く。両方あれば約 1/9 まで軽減。

副次効果（耐性・一時耐性のいずれも無く、分身でない場合）:
- `1/CHANCE_ABILITY_SCORE_DECREASE` の確率で耐久力（CON）が低下する。
- ダメージ適用後、毒状態を `randint0(dam) + 10` ターン付与する。

```
// 毒付与量
mod_poison(randint0(dam) + 10);
```

## アイテムへの効果

`affect_item()` に毒属性（POIS）の case は無く、床アイテムへの破壊効果は持たない。

## 地形への効果

`affect_feature()` では、対象が木（TREE）の場合のみ効果を持つ。

- メッセージ: 「木は枯れた。」
- 木は 1/3 で藪（BRAKE）、それ以外で草（GRASS）へ変化する。

これ以外のダンジョン地形に対しては効果を持たない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
