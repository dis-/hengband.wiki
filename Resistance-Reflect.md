# 反射（`TR_REFLECT`）

[← プレイヤー耐性一覧 / Resistances](Resistances)

## 概要

反射は `TR_REFLECT` に対応する能力で、`has_reflect()` により判定される。`has_reflect()` は装備・種族・職業・構えの `TR_REFLECT` に加え、`ult_res`、`wraith_form`、`magicdef`、`tim_reflect` を原因として成立する。

反射の対象は `PROJECT_REFLECTABLE` が付いた攻撃で、ソース上のコメントでは「反射可能、ボルト系魔法に利用」とされている。プレイヤーへの効果処理では、反射に成功するとプレイヤーへの命中処理に進まず、攻撃を別位置へ投げ返す。

## 効果

### 成立条件

| 条件 | 効果 |
|---|---|
| 装備・種族・職業・構えが `TR_REFLECT` を持つ | `has_reflect()` が真になる |
| `ult_res` | `has_reflect()` が真になる |
| `wraith_form` | `has_reflect()` が真になる |
| `magicdef` | `has_reflect()` が真になる |
| `tim_reflect` | `has_reflect()` が真になる |

### 反射判定

`process_bolt_reflection()` の判定式は次の通り。

```
can_reflect = has_reflect(player) != 0
can_reflect &= ep.flag has PROJECT_REFLECTABLE
can_reflect &= !one_in_(10)
```

| 条件 | 結果 |
|---|---|
| `has_reflect(player) == 0` | 反射しない |
| 攻撃フラグに `PROJECT_REFLECTABLE` がない | 反射しない |
| `one_in_(10)` が真 | 反射しない |
| 上記以外 | 反射する |

確率部分だけを見ると、`PROJECT_REFLECTABLE` かつ反射能力ありの攻撃は `!one_in_(10)`、つまり 10 回中 9 回の判定で反射する。

### 反射時の処理

反射に成功すると、音とメッセージを出し、攻撃元モンスターの周囲、またはプレイヤー周囲へ同じダメージ・属性の `project()` を発生させる。

```
project(
    player,
    0,
    0,
    reflected_y,
    reflected_x,
    ep.dam,
    ep.attribute,
    PROJECT_STOP | PROJECT_KILL | PROJECT_REFLECTABLE
)
```

反射成功時は `process_bolt_reflection()` が `true` を返すため、プレイヤー側の通常被弾処理には進まない。

## 補足

`PROJECT_REFLECTABLE` は `effect-characteristics.h` で `0x0800` と定義されている。通常のボルト魔法側では `PROJECT_STOP | PROJECT_KILL | PROJECT_REFLECTABLE` を付けて発射している箇所がある。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player/player-damage.cpp`, `src/player/player-status-resist.cpp`, `src/player/player-status-flags.cpp` ほか）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:52 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
