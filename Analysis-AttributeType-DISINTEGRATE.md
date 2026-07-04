# 分解 / AttributeType::DISINTEGRATE

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 81 |
| enum | `AttributeType::DISINTEGRATE` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_disintegration()` |
| モンスター処理 | `effect_monster_disintegration()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | `0x05` |

## 概要

分解（DISINTEGRATE）属性は、物質を原子レベルで分解する攻撃属性である。壁や岩を含む地形を貫通・破壊し、岩石を傷つけるモンスターに強力なダメージを与える。障害物を無視して直進する特殊な射線を持つ。

## モンスターへの効果

`effect_monster_disintegration` による処理。岩石によるダメージ耐性（`HURT_ROCK`）を持たないモンスターにはダメージのみ。持つ場合は追加効果が発生する。

- 「の皮膚がただれた！」と表示される。
- 死亡時メッセージは「は蒸発した！」。
- ダメージが 2 倍になる。

| 条件 | ダメージ倍率 |
| --- | --- |
| `HURT_ROCK` を持つ | ×2 |
| `HURT_ROCK` を持たない | 等倍 |

## プレイヤーへの効果

`effect_player_disintegration` による処理。目が見えない場合「純粋なエネルギーで攻撃された！」と表示される。追加効果は無く、ダメージのみを受ける。

## アイテムへの効果

`affect_item` の `DISINTEGRATE` 処理により、アイテムは「蒸発してしまった！」と表示され破壊される（固定・ランダムアーティファクトを除く）。

## 地形への効果

分解属性は射線計算の段階で特殊な扱いを受ける。`project` において `PROJECT_GRID` が付与され、ブレスやビームの場合は `PROJECT_DISI` が付与される。これにより分解可能な壁を貫通して直進し、分解を阻む地形（`can_block_disintegration_at`）に到達した時点で（半径がある場合）停止する。

`affect_feature` の `DISINTEGRATE` 処理:

- 対象地形が鏡・防御のルーン・爆発のルーンの場合、鏡を除去する（`remove_mirror`）。
- 地形が分解可能（`CAN_DISINTEGRATE`）であり、かつ永久属性（`PERMANENT`）を持たない場合、`cave_alter_feat` により分解される。永久地形や分解不可地形は破壊されない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
