# ロケット / AttributeType::ROCKET

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 72 |
| enum | `AttributeType::ROCKET` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_rocket()` |
| モンスター処理 | `effect_monster_rocket()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x0F` |

## 概要

ロケット（ROCKET）属性は、爆発を伴うロケット弾による打撃を与える属性である。破片（切り傷）と轟音（朦朧）両方の副次効果を併せ持つ。冷気に弱いアイテムを砕き、ガラス系地形や鏡を破壊する。破片属性とは異なり、破片耐性による軽減が緩やか（半減のみ）である点が特徴。

## モンスターへの効果

`effect_monster_rocket` により処理される。

- 破片への耐性（RESIST_SHARDS）を持たないモンスターには、通常どおりダメージが通る（副次効果なし）。
- 破片耐性を持つモンスターは「はいくらか耐性を示した。」というメッセージとともにダメージが半減される。

```
耐性ありのダメージ = ダメージ ÷ 2
```

| 状態 | ダメージ倍率 | メッセージ |
| --- | --- | --- |
| 耐性なし | ×1 | ― |
| 破片耐性あり（RESIST_SHARDS） | ×1/2 | はいくらか耐性を示した。 |

## プレイヤーへの効果

`effect_player_rocket` により処理される。盲目時のメッセージは「爆発があった！」。

- 轟音耐性がなく、かつ多重影でない場合、朦朧状態になる。

```
朦朧 = randnum1(20)
```

- ダメージは破片耐性の有無で倍率補正される。

```
ダメージ = ダメージ × calc_rocket_damage_rate() ÷ 100
```

| 状態 | ダメージ倍率 |
| --- | --- |
| 破片耐性なし | ×100%（等倍） |
| 破片耐性あり | ×1/2（50%） |

- 破片耐性がなく、かつ多重影でない場合、ダメージの半分の切り傷（cut）を受ける。

```
切り傷 = mod_cut(ダメージ ÷ 2)
```

- 破片耐性がない、または 1/12 の確率で、冷気に弱いアイテムが被害を受ける（`inventory_damage(BreakerCold(), 3)`）。

## アイテムへの効果

`affect_item` では、ROCKET 専用の処理は存在しない。したがってアイテムを直接破壊する効果はない。

（なお地形処理により誘発される破片属性の爆発を経由して、間接的に冷気を嫌うアイテムが砕ける場合がある。）

## 地形への効果

`affect_feature` で SHARDS と共通処理される。

- 対象地点に鏡がある場合、「鏡が割れた！」と表示して鏡を破壊し、さらに破片属性の爆発（半径2、威力 `プレイヤーレベル ÷ 2 + 5`）を誘発する。
- 木（TREE）に当たると「木は粉砕された。」と表示され、1/3 の確率で藪、それ以外は草地に変わる。
- ガラス系地形（GLASS）で永久地形でなく、ダメージが 50 以上の場合、地形を破壊する。破壊時、視認していれば「（地形名）が割れた！」と表示される。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
