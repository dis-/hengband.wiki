# 時間逆転 / AttributeType::TIME

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 34 |
| enum | `AttributeType::TIME` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_time()` |
| モンスター処理 | `effect_monster_time()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x09` |

## 概要

時間逆転（TIME）属性は、時間を巻き戻す力による攻撃属性である。モンスターに対しては最大HPを減少させて衰弱させ、プレイヤーに対しては経験値や能力値を減少させる追加効果を持つ。

## モンスターへの効果

`effect_monster_time` による処理。時間耐性（`RESIST_TIME`）を持たない場合、衰弱効果 `do_time` が設定される。

```
do_time = (dam + 1) / 2
```

時間耐性を持つ場合は「には耐性がある。」と表示されダメージが減少する。

| 条件 | ダメージ倍率 |
| --- | --- |
| 時間耐性あり | ×3 ÷ (1d6 + 6) |
| 時間耐性なし | 等倍 + 衰弱 |

衰弱の適用（`effect_damage_makes_weak`）: `do_time` が最大HP以上なら「最大HP − 1」に制限される。適用時は「は弱くなったようだ。」と表示され、最大HP が `do_time` 分減少する。この処理はモンスターを怒らせる。

## プレイヤーへの効果

`effect_player_time` による処理。目が見えない場合「過去からの衝撃に攻撃された！」と表示される。ダメージは補正される。

```
dam = dam * calc_time_damage_rate() / 100
```

時間耐性を持ち、分身状態でない場合、「時間が通り過ぎていく気がする。」と表示される。

時間耐性が無く、分身状態でもない場合、`effect_player_time_addition` により `1d10` の抽選で以下の追加効果が発生する。

| 抽選値 | 効果 |
| --- | --- |
| 1〜5 | 「人生が逆戻りした気がする。」と表示され経験値減少 `lose_exp(100 + (exp/100) * MON_DRAIN_LIFE)`（アンドロイドは対象外） |
| 6〜9 | ランダムな能力値 1 つを減少（`decrease_ability_random`） |
| 10 | 全能力値を減少（`decrease_ability_all`） |

## アイテムへの効果

`affect_item` に時間逆転属性（`TIME`）の分岐は無く、アイテムへの固有効果は無い。

## 地形への効果

`affect_feature` において、木（`TREE`）に対しては「木は縮んだ。」と表示され、1/3 の確率で藪、それ以外で草地に変化する。それ以外の地形に対する固有の効果は無い。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
