# 魔術属性攻撃

[← 解析 / Analysis](Analysis)

## 魔術属性（TR_BRAND_MAGIC）攻撃

武器に付与される「魔術属性」（内部フラグ `TR_BRAND_MAGIC`）は、その武器で近接攻撃を行うたびに、ランダムで魔術効果を1つ発動させる特殊能力である。効果は追加ダメージダイス・朦朧・恐怖・魔力吸収・看破のいずれかで、攻撃1回ごとに抽選される。

### 発動判定の仕組み

近接攻撃時、武器が `TR_BRAND_MAGIC` を持つ場合、以下の順序で判定が行われ、最初に成立した効果に確定する（`select_magical_brand_effect`）。

1. 別途 1/10 で徳「機会」が +1 される（効果抽選とは独立、効果内容には影響しない）。
2. 1/5 で **朦朧（STUN）**。
3. 上記が外れた場合、1/5 で **恐怖（SCARE）**。
4. さらに外れた場合、1/10 で **魔力消去（DISPELL）**。
5. さらに外れた場合、1/16 で **看破（PROBE）**。
6. いずれも成立しなければ **追加ダイス（EXTRA）**。

この順次判定の結果、攻撃1回あたりの各効果の発生確率は次のようになる。

| 効果 | 内部名 | 判定条件（順次） | 実効確率 |
| --- | --- | --- | --- |
| 追加ダイス | EXTRA | 上記すべてに外れた場合 | 54% |
| 朦朧 | STUN | 1/5 | 20% |
| 恐怖 | SCARE | (外れ4/5)×1/5 | 16% |
| 魔力消去 | DISPELL | (外れ)×1/10 | 6.4% |
| 看破 | PROBE | (外れ)×1/16 | 3.6% |

いずれかの効果は必ず1つ発動する（「発動しない」状態は近接攻撃では選ばれない）。

### 各効果の内容

#### 追加ダイス（EXTRA）

その攻撃のダメージダイスの本数（num）に **+1** される（`magical_brand_extra_dice` が EXTRA で 1 を返す）。この追加ダイスは、通常の武器ダイス・ダメージダイスボーナスと合算されたうえで、スレイ・会心・切れ味などの計算前のダイスロールに組み込まれる。ダイスの面数（sides）は変化しない。

#### 朦朧・恐怖・魔力消去・看破が選ばれた場合のダイス加算

内部的には、EXTRA 以外（STUN・SCARE・DISPELL・PROBE）が選ばれた場合、`magical_brand_extra_dice` は **+2** を返す。すなわち追加ダイスが選ばれなかった場合でも、朦朧・恐怖・魔力消去・看破のいずれかが発動した攻撃ではダメージダイスの本数が **+2** される。追加ダイス（EXTRA）自体の +1 より大きい点に注意。

まとめると、魔術属性の攻撃1回あたりのダメージダイス本数への加算は次の通り。

| 選ばれた効果 | ダメージダイス本数への加算 |
| --- | --- |
| EXTRA（追加ダイス） | +1 |
| STUN（朦朧） | +2 |
| SCARE（恐怖） | +2 |
| DISPELL（魔力消去） | +2 |
| PROBE（看破） | +2 |

#### 朦朧（STUN）

ダメージダイス +2 に加え、対象モンスターを朦朧させる（`attack_stun`、`can_resist = false` で呼ばれる）。

- モンスターが朦朧無効（`NO_STUN`）を持つ場合は「効果がなかった」。
- 魔術属性経由では抵抗判定なし（`can_resist = false`）のため、レベルによる抵抗は行われない。
- 成立時、朦朧の残りターンに **10 + randint0(プレイヤーレベル)/5** を加算する。

#### 恐怖（SCARE）

ダメージダイス +2 に加え、対象モンスターを恐怖させる（`attack_scare`、`can_resist = false`）。

- モンスターが恐怖無効（`NO_FEAR`）を持つ場合は「効果がなかった」。
- 魔術属性経由では抵抗判定なし（`can_resist = false`）。
- 成立時、恐怖の残りターンに **10 + randint0(プレイヤーレベル)/5** を加算する。

#### 魔力消去（DISPELL）

ダメージダイス +2 に加え、対象モンスターの魔力を消去し、その分プレイヤーのMPを回復する（`attack_dispel`）。

- 対象が攻撃系・間接系の発動能力（`RF_ABILITY_ATTACK_MASK` / `RF_ABILITY_INDIRECT_MASK`）を一切持たない場合、この効果は何も起こさない。
- 発動時、モンスターの状態異常付与（加速・鈍化・無敵など）を解除する（`dispel_monster_status`）。
- MP回復量は d8 ダイスを **dd 本**振った合計（`Dice::roll(dd, 8)`）。dd の基準は **2** で、対象の状態に応じて増える。

| 対象モンスターの状態 | dd への加算 |
| --- | --- |
| 基準 | 2 |
| 減速（SLOW）中 | +1 |
| 加速（FAST）中 | +2 |
| 無敵（INVULNERABILITY）中 | +3 |

回復後のMPは最大MPを超えない。

#### 看破（PROBE）

ダメージダイス +2 に加え、対象モンスターを調査する（`attack_probe`）。

- 対象モンスターの情報（`probed_monster_info` の内容）を表示する。
- あわせて種族の記憶（lore）を確定させ、判明した内容を表示する（`probe_lore`）。

### 補足

- 効果の抽選は攻撃1回（1打撃）ごとに独立して行われる。多段攻撃では各打撃で別々に抽選される。
- STUN・SCARE の残りターン加算式の `randint0(プレイヤーレベル)/5` は整数除算であり、プレイヤーレベルに依存して増加する。

### 確認したソース

- `src/player-attack/player-attack.cpp`（`select_magical_brand_effect`、`magical_brand_extra_dice`、ダイス適用箇所 `process_weapon_attack`）
- `src/player-attack/player-attack.h`（`enum class MagicalBrandEffectType`）
- `src/player-attack/attack-chaos-effect.cpp`（`change_monster_stat`、`attack_stun`、`attack_scare`、`attack_dispel`、`attack_probe`）
- `src/term/z-rand.h`（`evaluate_percent`）

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-attack/player-attack.cpp`, `src/player-attack/attack-chaos-effect.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
