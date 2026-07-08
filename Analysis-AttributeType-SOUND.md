# 轟音 / AttributeType::SOUND

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 21 |
| enum | `AttributeType::SOUND` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_sound()` |
| モンスター処理 | `effect_monster_sound()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | `0x09` |

## 概要

轟音（SOUND）属性は、爆音・衝撃波による打撃を与える属性である。命中したモンスターやプレイヤーを朦朧（stun）状態にする副次効果を持つ。冷気に弱いアイテムを砕き、ガラス系地形や鏡を破壊する。

## モンスターへの効果

`effect_monster_sound` により処理される。

- 轟音への耐性（RESIST_SOUND）を持たないモンスターは朦朧状態になる。

```
朦朧 = (10 + randint1(15) + r) ÷ (r + 1)
```
（r は爆発中心からの距離）

- 轟音耐性を持つモンスターは「には耐性がある。」とともにダメージが軽減され、朦朧はしない。

```
耐性ありのダメージ = ダメージ × 2 ÷ (randint1(6) + 6)
```

| 状態 | ダメージ倍率 | 副次効果 |
| --- | --- | --- |
| 耐性なし | ×1 | 朦朧 (10 + 1〜15 + r) ÷ (r+1) |
| 轟音耐性あり（RESIST_SOUND） | ×2 ÷ (7〜12) | なし |

## プレイヤーへの効果

`effect_player_sound` により処理される。盲目時のメッセージは「轟音で攻撃された！」。

- ダメージは轟音耐性の有無で倍率補正される。

```
ダメージ = ダメージ × calc_sound_damage_rate() ÷ 100
```

| 状態 | ダメージ倍率 |
| --- | --- |
| 轟音耐性なし | ×100%（等倍） |
| 轟音耐性あり | ×500 ÷ (randrate(4,7)) ＝ 約 42%〜71% |

- 轟音耐性がなく、かつ多重影でない場合、朦朧状態になる。

```
朦朧 = randnum1( ダメージ > 90 ? 35 : (ダメージ ÷ 3 + 5) )
```

- 轟音耐性がない、または 1/13 の確率で、冷気に弱いアイテムが被害を受ける（`inventory_damage(BreakerCold(), 2)`）。

## アイテムへの効果

`affect_item` で ICE / SHARDS / FORCE / SOUND と共通処理される。

- 冷気を嫌うアイテム（主に薬など）は砕け散る。メッセージは「砕け散ってしまった！」。
- 固定・ランダムアーティファクトは影響を受けない。

## 地形への効果

`affect_feature` により処理される。

- 対象地点に鏡があり、かつプレイヤーレベルが 40 未満の場合、「鏡が割れた！」と表示して鏡を破壊し、破片属性の爆発（半径2、威力 `プレイヤーレベル ÷ 2 + 5`）を誘発する。
- 木（TREE）に当たると「木は粉砕された。」と表示され、1/3 の確率で藪、それ以外は草地に変わる。
- ガラス系地形（GLASS）で永久地形でなく、ダメージが 200 以上の場合、地形を破壊する。破壊時、視認していれば「（地形名）が割れた！」と表示される。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
