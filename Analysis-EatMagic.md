# 魔力喰い

[← 解析 / Analysis](Analysis)

## 概要

「魔力喰い」は、杖・魔法棒・ロッドに充填された魔力を吸収してMP（`csp`）へ変換する能力。以下の2経路から使え、いずれも `eat_magic(player_ptr, power)`（`src/mind/mind-mage.cpp`）を呼び出し、**`power = プレイヤーLv × 2`** で処理される。

- **職業固有能力** … メイジ・ハイメイジ・スペルマスター（`src/racial/racial-switcher.cpp`）。
- **突然変異「魔力喰い」（EAT_MAGIC、発動型）** … [発動型突然変異](Mutations-Activatable) 参照（`src/action/mutation-execution.cpp`）。

対象は再充填可能なアイテム（`can_recharge`＝杖・魔法棒・ロッド）で、所持品・床のいずれからも選べる。判定に用いる `item_level`・`base_pval` はそのアイテムの**基本アイテムレベル**・**基本pval**である。

## 成功率（吸収成功 ／ 暴発）

吸収の可否は「充填強度 `recharge_strength`」に対する `one_in_(recharge_strength)` で決まり、**真なら暴発（失敗）**、偽なら吸収成功。

| 対象 | `recharge_strength`（整数除算） |
|---|---|
| 杖・魔法棒 | `(100 + power − item_level) / 15`（0未満は0に切り上げ） |
| ロッド | `power > item_level/2` のとき `(power − item_level/2) / 5`、それ以外は0 |

`power = Lv×2`。暴発率は `1 / recharge_strength`。ただし `randint0(0)=0`・`randint0(1)=0` のため、**`recharge_strength` が 0 か 1 のときは `one_in_()` が必ず真＝必ず暴発（成功率0%）**。したがって吸収成功率は次式となる。

```
吸収成功率 = 1 − 1 / recharge_strength   （recharge_strength ≥ 2）
           = 0                            （recharge_strength ≤ 1）
```

| `recharge_strength` | 吸収成功率 |
|--:|--:|
| 0〜1 | 0% |
| 2 | 50.0% |
| 3 | 66.7% |
| 4 | 75.0% |
| 5 | 80.0% |
| 7 | 85.7% |
| 10 | 90.0% |
| 15 | 93.3% |
| 20 | 95.0% |

例: Lv40（`power=80`）で基本レベル30の魔法棒なら `recharge_strength = (100+80−30)/15 = 10` → 成功率90%。基本レベル50のロッドなら `power − item_level/2 = 80−25 = 55`、`55/5 = 11` → 成功率 `1−1/11 ≈ 90.9%`。

## MP回復量（吸収成功時）

| 対象 | MP回復量 | 付随処理 |
|---|---|---|
| ロッド | `item_level`（基本レベル分） | 充填時間を `base_pval` 加算（1回使用扱い）。すでに充填切れ（`timeout > (本数−1)×base_pval`）のロッドからは吸収不可。 |
| 杖・魔法棒 | `item_level / 2` | 魔力を1チャージ消費（`pval−−`）。`pval` が0なら「吸収できる魔力がありません！」で回復なし。杖が2本以上なら吸収時に1本へ分離される。 |

回復後はMP表示が再描画される。MPの上限超過分の扱いは通常のMP回復と同じ。

## 破損率（暴発時）

暴発（`one_in_(recharge_strength)` が真）した場合の結末。**固定アーティファクトは破壊されず、魔力を完全に失うだけ**。それ以外は職業が魔法系か否かで分岐する（`is_wizard`＝メイジ／ハイメイジ／スペルマスター／魔道具術師／青魔道師／元素使い）。

| 対象 | 魔法系（is_wizard） | その他の職業 |
|---|---|---|
| ロッド | 1/10 で1本破壊、9/10 は破損を免れ充填切れ | 1/3 で1本破壊、2/3 は破損を免れ充填切れ |
| 魔法棒 | 2/3 で1本破壊、1/3 は破損を免れ魔力全損 | 1/5 で束ごと全破壊、4/5 で1本破壊 |
| 杖 | 1/2 で1本破壊、1/2 は無傷 | 必ず1本破壊 |

結末の内部種別（`fail_type`）:

- **無傷（fail_type 0）** … 何も起こらない（魔法系の杖 1/2 のみ）。
- **破損回避・魔力全損（fail_type 1）** … アイテムは残るが充填魔力を全て失う（ロッドは充填時間を最大化、魔法棒は `pval=0`）。
- **1本破壊（fail_type 2）** … 束から1本消費（`vary_item −1`）。ロッドは束の最大充填時間を減算、魔法棒は残り魔力を本数比で減らす。
- **束ごと全破壊（fail_type 3）** … 束を丸ごと失う（`vary_item −999`。魔法系以外の魔法棒 1/5 のみ）。

なお上表の破損はいずれも「暴発が起きた場合」の条件付き確率であり、実際に破損する総確率は `(1 / recharge_strength) × 各破損確率` となる。吸収に成功する限りアイテムは（魔力消費・充填時間以外は）失われない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/mind/mind-mage.cpp`（eat_magic）, `src/racial/racial-switcher.cpp`, `src/action/mutation-execution.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-05 00:09 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
