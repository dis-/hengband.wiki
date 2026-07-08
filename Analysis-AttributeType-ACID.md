# 酸 / AttributeType::ACID

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 3 |
| enum | `AttributeType::ACID` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_elements()` |
| モンスター処理 | `effect_monster_acid()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | `0x04` |

## 概要

酸属性（AttributeType::ACID）は、酸による攻撃属性。主な発生源は酸のブレス、アシッド・ボルト／ボール、酸の矢などのボルト・ボール系呪文。

ボール系ではゼロ地点からの距離 `r` に応じて基礎減衰を受ける。

```
dam = (dam + r) / (r + 1)
```

## モンスターへの効果

`effect_monster_acid()` で処理される。酸免疫（IMMUNE_ACID）を持つモンスターのみ軽減され、それ以外は素通し（等倍）。

| 条件 | メッセージ | ダメージ倍率 |
| --- | --- | --- |
| IMMUNE_ACID 保持 | 「にはかなり耐性がある！」 | `dam /= 9` |
| 上記以外 | （なし） | 等倍 |

```
// 免疫時
dam /= 9;
```

## プレイヤーへの効果

`effect_player_switcher` から `effect_player_elements()` 経由で `acid_dam()` が呼ばれる。盲目時のみ「酸で攻撃された！」と表示。

ダメージ倍率は `calc_acid_damage_rate()` による。

```
per = 100
（酸脆弱がある場合、原因ごとに per += per/3。ただし変異由来の脆弱は per *= 2）
耐性(has_resist_acid)      : per = (per + 2) / 3
一時耐性(is_oppose_acid)   : per = (per + 2) / 3
酸免疫(has_immune_acid)    : per = 0（ダメージ無効）
dam = dam * per / 100
```

耐性と一時耐性は乗算的に効く。

副次効果:
- 免疫・一時耐性・耐性がない状態で `1/CHANCE_ABILITY_SCORE_DECREASE` の確率で魅力（CHR）が低下する。
- 装備の酸による腐食判定 `acid_minus_ac()`。防具スロット（主手・盾手・胴・外套・腕・頭・足）から 1 つ選ばれ、
  - 既に `ac + to_a <= 0` なら「%sは既にボロボロだ！」（腐食なし）
  - `TR_IGNORE_ACID` 保持なら「しかし%sには効果がなかった！」（腐食を防ぎ、この場合ダメージ半減はされる扱い）
  - それ以外は「%sが酸で腐食した！」で `to_a` が 1 減少。
  - 腐食（または防護）が発生した場合、`dam = (dam + 1) / 2`（ダメージ半減）。
- `aura` 由来でなく「一時耐性と耐性の両方」が揃っていない場合、`inventory_damage(BreakerAcid(), inv)` で所持品破壊判定。`inv` は元ダメージ 30 未満で 1、60 未満で 2、それ以上で 3。

## アイテムへの効果

`affect_item()` の `case AttributeType::ACID` で、`BreakerAcid().hates()` に該当する床アイテムが破壊される。

- メッセージ: 「融けてしまった！」
- `TR_IGNORE_ACID` を持つアイテムは無視（破壊されない）。
- 固定・ランダムアーティファクトは「%sは影響を受けない！」で破壊されない。

## 地形への効果

`affect_feature()` では、対象が木（TREE）の場合のみ効果を持つ。

- メッセージ: 「木は溶けた。」
- 木は 1/3 で藪（BRAKE）、それ以外で草（GRASS）へ変化する。

これ以外のダンジョン地形に対しては効果を持たない（無視される属性群に含まれる）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
