# 水 / AttributeType::WATER

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 14 |
| enum | `AttributeType::WATER` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_water()` |
| モンスター処理 | `effect_monster_water()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | `0x04` |

## 概要

水流（WATER）属性は、激しい水流による打撃を与える属性である。プレイヤーには朦朧・混乱の副次効果と、冷気に弱いアイテムへの被害をもたらす。水棲モンスターの一部には完全耐性がある。

## モンスターへの効果

`effect_monster_water` により処理される。

- 水流への耐性（RESIST_WATER）を持たないモンスターには、通常どおりダメージが通る。
- ウォーター・エレメンタル（WATER_ELEM）およびアンメーカー（UNMAKER）は「には完全な耐性がある！」で、ダメージが 0 になる。
- それ以外の水流耐性を持つモンスターは「には耐性がある。」とともにダメージが軽減される。

```
耐性ありのダメージ = ダメージ × 3 ÷ (randint1(6) + 6)
```

| 状態 | ダメージ倍率 | メッセージ |
| --- | --- | --- |
| 耐性なし | ×1 | ― |
| 水流耐性あり（RESIST_WATER） | ×3 ÷ (7〜12) | には耐性がある。 |
| WATER_ELEM / UNMAKER | ×0（完全無効） | には完全な耐性がある！ |

## プレイヤーへの効果

`effect_player_water` により処理される。盲目時のメッセージは「何か湿ったもので攻撃された！」。

- ダメージは水流耐性の有無で倍率補正される。

```
ダメージ = ダメージ × calc_water_damage_rate() ÷ 100
```

| 状態 | ダメージ倍率 |
| --- | --- |
| 水流耐性なし | ×100%（等倍） |
| 水流耐性あり | ×400 ÷ (randrate(4,7)) ＝ 約 57%〜100% |

- 多重影でない場合、以下の副次効果が発生する。
  - 轟音耐性・水流耐性がいずれもない場合、朦朧状態になる（`mod_stun(randnum1(40))`）。
  - 混乱耐性・水流耐性がいずれもない場合、混乱状態になる（`mod_confusion(randint1(5) + 5)`）。
  - 水流耐性がなく、かつ 1/5 の確率で、冷気に弱いアイテムが被害を受ける（`inventory_damage(BreakerCold(), 3)`）。

## アイテムへの効果

`affect_item` に水流属性の処理は存在せず、アイテムを直接破壊する効果はない。

## 地形への効果

`affect_feature` に水流（WATER）属性の処理は存在せず、地形への効果はない（木の破壊対象にも含まれない）。地形を水地形に変える効果は別属性の「流水（WATER_FLOW）」が担う。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
