# 重力 / AttributeType::GRAVITY

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 35 |
| enum | `AttributeType::GRAVITY` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_gravity()` |
| モンスター処理 | `effect_monster_gravity()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x09` |

## 概要

重力（GRAVITY）属性は、重力場のゆがみによる打撃を与える属性である。命中したモンスターをテレポートさせ、減速・朦朧させる複合的な副次効果を持つ。プレイヤーに対してもテレポート・減速・朦朧を引き起こす。

## モンスターへの効果

`effect_monster_gravity` により処理される。強力なモンスターは耐性を示し、通常のモンスターは減速する。さらに非ユニークモンスターを減速・朦朧させることができる。

### テレポート（吹き飛ばし）

`effect_monster_gravity_resist_teleport` で判定される。

- テレポート耐性（RESIST_TELEPORT）を持たない場合、距離 10 で吹き飛ばされる。
- テレポート耐性を持つユニークは「には効果がなかった。」で無効。
- テレポート耐性を持つ非ユニークは、モンスターレベル ≦ randint1(100) なら吹き飛ばされ、そうでなければ「には耐性がある！」で無効。
- 騎乗中のモンスターは吹き飛ばされない（`do_dist = 0`）。

### 重力耐性

- 重力への耐性（RESIST_GRAVITY）を持つモンスターは「には耐性がある！」とともにダメージが軽減され、吹き飛ばし・減速・朦朧を受けない。

```
耐性ありのダメージ = ダメージ × 3 ÷ (randint1(6) + 6)
```

### 減速（`effect_monster_gravity_slow`）

ユニーク、または `モンスターレベル > randint1(max(1, ダメージ - 10)) + 10` の場合は効果なし。それ以外は減速する（「の動きが遅くなった。」）。

```
減速値 = 現在の残り減速量 + 50
```

### 朦朧（`effect_monster_gravity_stun`）

```
朦朧 = Dice::roll( (術者レベル ÷ 20) + 3, ダメージ ) + 1
```

ただし、ユニーク、`モンスターレベル > randint1(max(1, ダメージ - 10)) + 10`、または重力耐性のいずれかを満たす場合は朦朧しない（0）。

## プレイヤーへの効果

`effect_player_gravity` により処理される。盲目時のメッセージは「何か重いもので攻撃された！」。加えて必ず「周辺の重力がゆがんだ。」と表示される。

- 多重影でない場合、以下が発生する。
  - テレポート：`teleport_player(5, TELEPORT_PASSIVE)`。
  - 減速：浮遊していない場合、`mod_deceleration(randint0(4) + 4)`。
  - 朦朧：轟音耐性がなく浮遊もしていない場合、`mod_stun( randnum1(ダメージ > 90 ? 35 : (ダメージ ÷ 3 + 5)) )`。

- ダメージは浮遊の有無で倍率補正される。

```
ダメージ = ダメージ × calc_gravity_damage_rate() ÷ 100
```

| 状態 | ダメージ倍率 |
| --- | --- |
| 浮遊なし | ×100%（等倍） |
| 浮遊あり（levitation） | ×2 ÷ 3 ＝ 約 67% |

- 浮遊していない、または 1/13 の確率で、冷気に弱いアイテムが被害を受ける（`inventory_damage(BreakerCold(), 2)`）。

## 地形への効果

`affect_feature` では、GRAVITY は木（TREE）の破壊メッセージ「木は粉砕された。」の対象に含まれる（当たると 1/3 で藪、それ以外は草地に変わる）。それ以外の地形破壊効果は持たない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
