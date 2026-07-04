# 虚無 / AttributeType::VOID_MAGIC

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 118 |
| enum | `AttributeType::VOID_MAGIC` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_void()` |
| モンスター処理 | `effect_monster_void()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | 既定色 |

## 概要

虚無（VOID_MAGIC）属性は、存在そのものを消し去る力による攻撃属性である。量子生物や壁抜けモンスターに強力なダメージを与え、テレポート・フォース・重力の各耐性を持つモンスターが耐性を示す。プレイヤーには減速とインベントリ破壊の追加効果を持つ。

## モンスターへの効果

`effect_monster_void` による処理。以下の順で判定される。

- 量子生物（`QUANTUM`）の場合、「の存在確率が減少した。」（死亡時「は観測されなくなった。」）と表示され、ダメージ 2 倍。
- 壁抜け（`PASS_WALL`）の場合、「の存在が薄れていく。」（死亡時「は消えてしまった。」）と表示され、ダメージ 1.5 倍。
- テレポート耐性・フォース耐性・重力耐性のいずれかを持つ場合、「には耐性がある！」と表示されダメージが減少する。
- いずれにも該当しない場合、死亡時メッセージ「は消滅してしまった。」が設定される。

| 条件 | ダメージ倍率 |
| --- | --- |
| 量子生物（`QUANTUM`） | ×2 |
| 壁抜け（`PASS_WALL`） | ×3 ÷ 2（1.5倍） |
| テレポート/フォース/重力 耐性 | ×3 ÷ (1d6 + 6) |
| 上記以外 | 等倍 |

## プレイヤーへの効果

`effect_player_void` による処理。目が見えない場合「何かに身体が引っ張りこまれる！」、そうでなければ「周辺の空間が歪んだ。」と表示される。

分身状態でなく、浮遊も反テレポートも無い場合、減速を `randint0(4) + 4` 追加する。

ダメージは補正される。

```
dam = dam * calc_void_damage_rate() / 100
```

浮遊していない、または 1/13 の確率で、冷気によるインベントリ破壊（威力 2）が発生する。

## アイテムへの効果

`affect_item` の `VOID_MAGIC` 処理により、アイテムは「消滅してしまった！」と表示され破壊される（固定・ランダムアーティファクトを除く）。

## 地形への効果

`affect_feature` において、木（`TREE`）に対しては「木は消滅した。」と表示され、1/3 の確率で藪、それ以外で草地に変化する。それ以外の地形に対する固有の効果は無い。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
