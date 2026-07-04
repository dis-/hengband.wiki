# 深淵 / AttributeType::ABYSS

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 119 |
| enum | `AttributeType::ABYSS` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_abyss()` |
| モンスター処理 | `effect_monster_abyss()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

深淵（ABYSS）属性は、深淵の暗黒に引きずり込む攻撃属性である。暗黒を放つモンスターや暗黒耐性を持つモンスターが耐性を示し、飛べないモンスターは深淵に囚われる。プレイヤーには減速・幻覚・混乱・恐怖の追加効果を持ち、地形を暗くする。

## モンスターへの効果

`effect_monster_abyss` による処理。以下の順で判定される。

- 自己や周囲に暗黒を持つ（`SELF_DARK_1/2`、`HAS_DARK_1/2`）場合、「には耐性がある！」と表示されダメージ減少（÷(1d6 + 6)）。
- 暗黒耐性（`RESIST_DARK`）を持つ場合、「には耐性がある！」と表示されダメージ減少（÷(1d4 + 5)）。
- 飛行不可（`CAN_FLY` を持たない）場合、テレポート耐性を持つならダメージ 1.25 倍。「は深淵に囚われていく。」（死亡時「は深淵に堕ちてしまった。」）と表示され、1/3 の確率で減速する。

| 条件 | ダメージ倍率 |
| --- | --- |
| 暗黒を放つ（各種 DARK フラグ） | ×3 ÷ (1d6 + 6) |
| 暗黒耐性（`RESIST_DARK`） | ×3 ÷ (1d4 + 5) |
| 飛行不可 + テレポート耐性 | ×5 ÷ 4（1.25倍） |
| 飛行不可（テレポート耐性なし） | 等倍 |

さらに、`ELDRITCH_HORROR` または `EMPTY_MIND` を持たないモンスターには、1/3 の確率で追加効果が発生する（そのうち 1/2 で混乱、1/2 で恐怖）。

```
do_conf または do_fear = (10 + 1d15 + r) / (r + 1)
```

## プレイヤーへの効果

`effect_player_abyss` による処理。目が見えない場合「身体が沈み込む気がする！」、そうでなければ「深淵があなたを誘い込んでいる！」と表示される。ダメージは補正される。

```
dam = dam * calc_abyss_damage_rate() / 100
```

分身状態の場合はここで終了する。分身状態でなければ:

- 浮遊していない場合、減速を `randint0(4) + 4` 追加。
- 目が見えない場合はここで終了する。
- 目が見える場合、「深淵から何かがあなたを覗き込んでいる！」と表示され、以下が発生する。
  - カオス耐性が無ければ幻覚を `1d10` 追加。
  - 混乱耐性が無ければ混乱を `1d10` 追加。
  - 恐怖耐性が無ければ恐怖を `1d10` 追加。

## アイテムへの効果

`affect_item` に深淵属性（`ABYSS`）の分岐は無く、アイテムへの固有効果は無い。

## 地形への効果

`affect_feature` において、深淵属性（`ABYSS`）は暗黒（`DARK`）と同じ分岐で処理される。位相外でなく鏡でもない地形について、地下または夜間であれば周囲に光る地形が無い場合に限り、そのマスの光（`CAVE_GLOW`）を消す。地形が記憶対象でない、または闇の元素耐性を持つ場合はマスの記憶（`CAVE_MARK`）も消去する。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
