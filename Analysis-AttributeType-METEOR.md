# 隕石 / AttributeType::METEOR

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 27 |
| enum | `AttributeType::METEOR` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_meteor()` |
| モンスター処理 | `effect_monster_meteor()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | `0x00` |

## 概要

隕石（METEOR）属性は、空から落下する隕石による打撃を与える属性である。火炎と冷気に弱いアイテムの両方を破壊する。

## モンスターへの効果

`effect_monster_meteor` により処理される。

- 隕石への耐性（RESIST_METEOR）を持たないモンスターには、通常どおりダメージが通る（副次効果なし）。
- 隕石耐性を持つモンスターは「には耐性がある！」というメッセージとともにダメージが軽減される。

```
耐性ありのダメージ = ダメージ × 3 ÷ (randint1(6) + 6)
```

| 状態 | ダメージ倍率 | メッセージ |
| --- | --- | --- |
| 耐性なし | ×1 | ― |
| 隕石耐性あり（RESIST_METEOR） | ×3 ÷ (7〜12) | には耐性がある！ |

## プレイヤーへの効果

`effect_player_meteor` により処理される。盲目時のメッセージは「何かが空からあなたの頭上に落ちてきた！」。

- ダメージは軽減されない（専用のダメージ倍率計算は存在しない）。
- 破片耐性がない、または 1/13 の確率で、以下のアイテム被害が発生する。
  - 火炎免疫がない場合、火炎に弱いアイテムが被害を受ける（`inventory_damage(BreakerFire(), 2)`）。
  - 冷気に弱いアイテムが被害を受ける（`inventory_damage(BreakerCold(), 2)`）。

## アイテムへの効果

`affect_item` により処理される。

- 火炎を嫌うアイテムは燃える。メッセージは「燃えてしまった！」。ただし `TR_IGNORE_FIRE` を持つ場合は無視される。
- 冷気を嫌うアイテムは砕け散る。メッセージは「砕け散ってしまった！」。ただし `TR_IGNORE_COLD` を持つ場合は無視される。
- 冷気による破壊判定が火炎判定を上書きするため、両方に該当する場合は「砕け散ってしまった！」が優先される。
- 固定・ランダムアーティファクトは影響を受けない。

## 地形への効果

`affect_feature` では、METEOR は木（TREE）の破壊メッセージ「木は粉砕された。」の対象に含まれる（当たると 1/3 で藪、それ以外は草地に変わる）。それ以外の地形破壊効果は持たない（switch 文では無視される属性に分類される）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
