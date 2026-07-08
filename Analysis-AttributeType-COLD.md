# 冷気 / AttributeType::COLD

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 4 |
| enum | `AttributeType::COLD` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_elements()` |
| モンスター処理 | `effect_monster_cold()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | `0x01` |

## 概要

冷気属性（AttributeType::COLD）は、冷気による攻撃属性。主な発生源は冷気のブレス、アイス・ボルト（フロスト）／ボール、冷気の矢などのボルト・ボール系呪文や、冷気オーラを持つモンスターの接触ダメージ。

ボール系ではゼロ地点からの距離 `r` に応じて基礎減衰を受ける。

```
dam = (dam + r) / (r + 1)
```

## モンスターへの効果

`effect_monster_cold()` で処理される。冷気免疫（IMMUNE_COLD）で軽減、冷気弱点（HURT_COLD）で倍打。

| 条件 | メッセージ | ダメージ倍率 |
| --- | --- | --- |
| IMMUNE_COLD 保持 | 「にはかなり耐性がある！」 | `dam /= 9` |
| HURT_COLD 保持 | 「はひどい痛手をうけた。」 | `dam *= 2` |
| 上記以外 | （なし） | 等倍 |

```
// 免疫時
dam /= 9;
// 弱点時
dam *= 2;
```

## プレイヤーへの効果

`effect_player_switcher` から `effect_player_elements()` 経由で `cold_dam()` が呼ばれる。盲目時のみ「冷気で攻撃された！」と表示。

まず冷気免疫（has_immune_cold）またはダメージ 0 以下なら即 0 を返す。それ以外は `calc_cold_damage_rate()` による倍率を適用。

```
per = 100
（冷気脆弱がある場合、原因ごとに per += per/3。ただし変異由来の脆弱は per *= 2）
耐性(has_resist_cold)      : per = (per + 2) / 3
一時耐性(is_oppose_cold)   : per = (per + 2) / 3
dam = dam * per / 100
```

耐性と一時耐性は乗算的に効く。

副次効果:
- 一時耐性・耐性がない状態で `1/CHANCE_ABILITY_SCORE_DECREASE` の確率で腕力（STR）が低下する。
- `aura` 由来でなく「一時耐性と耐性の両方」が揃っていない場合、`inventory_damage(BreakerCold(), inv)` で所持品破壊判定。`inv` は元ダメージ 30 未満で 1、60 未満で 2、それ以上で 3。

冷気オーラを持つモンスターへの接触時は `touch_zap_player()` から `cold_dam(..., aura=true)` が呼ばれ、「突然とても寒くなった！」と表示される（冷気免疫時はダメージ回避）。

## アイテムへの効果

`affect_item()` の `case AttributeType::COLD` で、`BreakerCold().hates()` に該当する床アイテム（ポーション・瓶など）が破壊される。

- メッセージ: 「砕け散ってしまった！」
- 固定・ランダムアーティファクトは「%sは影響を受けない！」で破壊されない。

## 地形への効果

`affect_feature()` では、対象が木（TREE）の場合のみ効果を持つ。

- メッセージ: 「木は凍り、砕け散った。」
- 木は 1/3 で藪（BRAKE）、それ以外で草（GRASS）へ変化する。

これ以外のダンジョン地形に対しては効果を持たない（無視される属性群に含まれる）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
