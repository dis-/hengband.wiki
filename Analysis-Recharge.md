# 魔力充填

[← 解析 / Analysis](Analysis)

## 概要

魔力充填は、魔法棒(WAND)・杖(STAFF)・ロッド(ROD)の充填を回復する処理である。呪文・巻物・アーティファクト発動のいずれからも共通の `recharge(player_ptr, power)`（`src/spell-kind/magic-item-recharger.cpp`）が呼ばれ、渡された充填パワー `power` の大きさによって成功しやすさと充填量が決まる。失敗すると魔力が暴走し、アイテムがドレイン・破損することがある。

対象になるのは `can_recharge()` を満たす魔法棒・杖・ロッドのみ。

## 発動源と充填パワー (power)

| 発動源 | power |
|---|---|
| 魔力充填（Sorcery 領域・呪文） | `プレイヤーLv × 4` |
| 魔力充填（Hex 領域・呪文） | `プレイヤーLv × 2` |
| 魔力封入（Chaos 領域・呪文 / Arcane Binding） | `90` |
| 魔力充填の巻物 | `130` |
| アーティファクト発動「魔力充填」(RECHARGE) | `130` |
| アーティファクト発動・上位版 (RECHARGE_XTRA) | `1000` |

power が大きいほど成功しやすく、ロッドでは充填量も大きくなる。

## 成否判定

充填強度 `recharge_strength` を求め、`one_in_(recharge_strength)`（＝確率 `1 / recharge_strength`）で **失敗** する。値が大きいほど成功しやすい。`lv` はアイテム種別のベースレベル、`pval` は現在の充填回数。

```
ロッド:              recharge_strength = ((power > lv/2) ? power - lv/2 : 0) / 5
魔法棒（複数所持）:   recharge_strength = (100 + power - lv - 8*pval/個数) / 15
魔法棒（単体）・杖:   recharge_strength = (100 + power - lv - 8*pval) / 15   ※負値は 0
```

- ベースレベルが高いアイテム、現在の充填回数 `pval` が多いアイテムほど `recharge_strength` が小さくなり、失敗しやすい。
- `recharge_strength` が 0 になると `one_in_(0)`（= `randint0(0) == 0`）が真となり、必ず失敗する。

## 充填量 (成功時)

### ロッド

```
recharge_amount = power × 3d2        （3d2 = 3〜6）
timeout -= recharge_amount            （下限 0）
```

ロッドは充填回数ではなく「充填までの残り時間」`timeout` を操作し、これを `recharge_amount` 分だけ短縮する。つまり充填量とは待ち時間の短縮量であり、power が大きいほど大きく短縮される。

### 魔法棒・杖

```
recharge_amount = randnum1(1 + ベースpval/2)   （1 〜 (1 + ベースpval/2) の一様乱数）
pval += recharge_amount                          （充填回数に加算）
```

- **魔法棒を複数所持**: `recharge_amount += randint1(recharge_amount × (個数-1)) / 2` を加えたのち **[1, 12] にクランプ**。まとめ持ちほど多く充填されるが、上限は 12。
- **杖を複数所持**: `recharge_amount /= 個数`（最低 1）。杖は重ねて持つほど 1 本あたりの充填量が減る。

（ベースpval = そのアイテム種別の標準 `pval`、`get_baseitem_pval()`）

## オーバーチャージ (満充填を超える場合)

充填量が満充填を超えるときの扱いは種別で異なり、専用の分岐処理が入る／入らないの差がある。

- **ロッド**: `timeout` は下限 0 でクランプされる。`recharge_amount` が残り `timeout` 以上でも `timeout = 0`（満充填）になるだけで、超過分は単に捨てられる。負値にはならず、追加のペナルティも無い（`if (timeout > recharge_amount) timeout -= amount; else timeout = 0;`）。
- **魔法棒・杖**: 充填回数 `pval` に上限クランプは無く、成功するたび際限なく加算される（`item->pval += recharge_amount`）。ただし成否判定の `recharge_strength` に `- 8 × pval`（魔法棒のスタックは `- 8 × pval / 個数`）の項があるため、現在の充填回数が多いほど成功率が下がる。`8 × pval ≥ 100 + power - lv` に達すると `recharge_strength` が 0 に張り付き、`one_in_(0)` が真＝以降の充填は必ず失敗する（＝破損リスクだけが残る）。したがって固定の上限値ではなく、power とアイテムレベルに応じた「実質的な上限」を確率的に形成する。

## 失敗時の破損

失敗すると、対象の種別とプレイヤーのクラスに応じて破損内容が決まる。

### 固定アーティファクト

破壊はされず、魔力が逆流して完全にドレインされる。

- ロッド: `timeout = (timeout + 100) × 2`（`timeout < 10000` のとき）
- 魔法棒・杖: `pval = 0`

### 通常アイテム — クラス別の破損率

魔法系クラス（`is_wizard`: **メイジ／ハイ=メイジ／スペルマスター／魔道具術師／青魔道師／元素使い**）は破損が緩やかになる。

| 種別 | 魔法系クラス (is_wizard) | その他のクラス |
|---|---|---|
| ロッド | `1/10` で 1 本破壊、他はドレイン | `1/3` で 1 本破壊、他はドレイン |
| 魔法棒 | `2/3` で 1 本破壊、他は充填消失（本体は残る） | `1/5` でスタック全破壊、他 (`4/5`) は 1 本破壊 |
| 杖 | `1/2` で 1 本破壊、他は無効果 | 必ず 1 本破壊 |

破損の内部処理（`fail_type`）は次のとおり。

- **ドレイン**: ロッドは `timeout = (timeout + 100) × 2`（`< 10000` のとき）、魔法棒は `pval = 0`（本体は残す）。
- **1 本破壊**: メッセージ後、ロッドは `timeout = (個数 - 1) × ベースpval`、魔法棒は `pval = 0` にしてからスタックから 1 本除去。
- **スタック全破壊**: スタックを丸ごと除去する。

## 補足

- ロッドは「充填回数」ではなく「充填待ち時間 `timeout`」を操作する点が魔法棒・杖と異なる。
- 魔法棒はまとめ持ちすると成功率・充填量ともに有利になるが、杖は逆に 1 本あたりが不利になる（原典コメント: "The more wands in a stack, the more easily and strongly they recharge. Staffs, however, each get fewer charges if stacked."）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/spell-kind/magic-item-recharger.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 03:12 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
