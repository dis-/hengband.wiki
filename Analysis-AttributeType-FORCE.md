# フォース / AttributeType::FORCE

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 23 |
| enum | `AttributeType::FORCE` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_force()` |
| モンスター処理 | `effect_monster_force()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | `0x09` |

## 概要

フォース（FORCE）属性は、運動エネルギー（衝撃）による打撃を与える属性である。命中したモンスターやプレイヤーを朦朧（stun）状態にする副次効果を持つ。冷気に弱いアイテムを砕く。

## モンスターへの効果

`effect_monster_force` により処理される。

- フォースへの耐性（RESIST_FORCE）を持たないモンスターは朦朧状態になる。

```
朦朧 = (randint1(15) + r) ÷ (r + 1)
```
（r は爆発中心からの距離）

- フォース耐性を持つモンスターは「には耐性がある。」とともにダメージが軽減され、朦朧はしない。

```
耐性ありのダメージ = ダメージ × 3 ÷ (randint1(6) + 6)
```

| 状態 | ダメージ倍率 | 副次効果 |
| --- | --- | --- |
| 耐性なし | ×1 | 朦朧 (1〜15 + r) ÷ (r+1) |
| フォース耐性あり（RESIST_FORCE） | ×3 ÷ (7〜12) | なし |

## プレイヤーへの効果

`effect_player_force` により処理される。盲目時のメッセージは「運動エネルギーで攻撃された！」。

- ダメージは軽減されない（専用のダメージ倍率計算は存在しない）。
- 轟音耐性（`has_resist_sound`）がなく、かつ多重影でない場合、朦朧状態になる。

```
朦朧 = randnum1(20)
```

朦朧の判定に用いられるのは轟音耐性である点に注意（フォース耐性ではない）。

## アイテムへの効果

`affect_item` で ICE / SHARDS / FORCE / SOUND と共通処理される。

- 冷気を嫌うアイテム（主に薬など）は砕け散る。メッセージは「砕け散ってしまった！」。
- 固定・ランダムアーティファクトは影響を受けない。

## 地形への効果

`affect_feature` では、FORCE は木（TREE）の破壊メッセージ「木は粉砕された。」の対象に含まれる（当たると 1/3 で藪、それ以外は草地に変わる）。

一方、地形破壊処理本体（switch 文）では FORCE は明示的に無視される属性に分類されており、鏡・ガラス・壁などへの破壊効果は持たない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
