# モンスターの行動決定

[← 解析 / Analysis](Analysis)

## 概要

モンスターの1ターンの行動は、`process_monster()`（`src/monster/monster-processor.cpp`）を頂点とする一連の判定によって決まる。全体の流れは次の3段構えになっている。

1. **ターン管理**（`process_monsters` → `sweep_monster_process`）：フロア上の全モンスターを走査し、行動権（エネルギー）が溜まったモンスターにだけ `process_monster()` を呼ぶ。遠すぎるモンスターは処理そのものを省略する。
2. **行動決定**（`process_monster`）：起床・特殊行動・魔法詠唱・移動の順に判定し、いずれかが成立した時点でそのターンを終える。
3. **具体行動**：魔法なら「どの魔法を撃つか」（`choose_attack_spell`）、移動なら「どこへ動くか」（`MonsterSweepGrid`）を別ルーチンで決める。

このページでは、上流のターン管理から、起床・魔法・移動・逃走の各判断ロジックまでを順に解説する。ダメージ計算そのものは[モンスターの攻撃魔法](Analysis-MonsterSpells)・[モンスターの近接攻撃](Analysis-MonsterMelee)を参照。

なお、以下で頻出する定数は次の通り（`src/system/gamevalue.h`, `src/pet/pet-util.h`, `src/system/monster-entity.h`）。

| 定数 | 値 | 意味 |
| --- | --- | --- |
| `MAX_PLAYER_SIGHT` | 20 | プレイヤーの最大視界グリッド数 |
| `MAX_MONSTER_SENSING` | 100 | モンスターの最大感知グリッド数 |
| `MAX_REPRODUCTION` | 100 | フロア上で分裂できる総数の上限 |
| `PET_SEEK_DIST` | 10 | ペットの索敵距離 |
| `MONSTER_MAXHP` | 30000 | モンスターHPの上限 |

---

## 1. 行動機会の獲得（エネルギーと距離による足切り）

`sweep_monster_process()` はフロアのモンスター配列を末尾から走査する。各モンスターについて、まず**処理対象にするか**を絞り込み、次に**エネルギー**が行動閾値に達しているかを見る。

処理対象の足切り（`decide_process_continue`）は次の順で判定される。

- `monster.cdis >= MAX_MONSTER_SENSING`（プレイヤーから100グリッド以上）なら**問答無用で処理しない**。
- プレイヤーとの距離 `cdis` が種族の感知範囲 `aaf` 以内なら処理する（ペットは `aaf` を `MAX_PLAYER_SIGHT` で頭打ち）。
- `cdis <= MAX_PLAYER_SIGHT` かつプレイヤーからそのマスに視線が通る（またはプレイヤーが忌避感を放っている）なら処理する。
- 上記に該当しなくても、モンスターがターゲット座標（`target_y`）を持っていれば処理する。

処理対象になったモンスターは、エネルギーを蓄積する。

```
速度 = 騎乗中なら player の速度 / それ以外は monster.get_temporary_speed()
energy_need -= speed_to_energy(速度)
energy_need > 0 なら今回は行動せずスキップ
```

`speed_to_energy()` は速度が速いほど大きな値を返す（[加速内部値](Analysis-Speed)を参照）。`energy_need` が 0 以下になった時点で `energy_need += ENERGY_NEED()`（基準100前後の乱数）を加え、`process_monster()` を呼ぶ。**速いモンスターほど1プレイヤーターンあたり多く行動できる**のはこの仕組みによる。

行動が終わると `monster.reset_target()` でターゲットをリセットする。また、召喚などでこのターン中に生成された新モンスターがすぐ動かないよう、走査開始時点で存在したモンスターのIDだけを先にリストアップしてから処理している。

---

## 2. 起床判定（睡眠モンスターがプレイヤーに気付く）

睡眠中のモンスターは行動しない。起床は2系統ある。

### 2.1 忌避（aggravate）による強制起床

`process_monster()` 冒頭の `awake_monster()` は、**プレイヤーが忌避効果（aggravate）を持つ場合のみ**、寝ているモンスターをその場で叩き起こす。忌避が無ければ寝たまま（`return` して何もしない）。

### 2.2 騒音の蓄積による自然な起床

通常の起床は時間経過処理 `process_monsters_mtimed_aux()`（`src/monster/monster-status.cpp`, `MonsterTimedEffect::SLEEP`）で、プレイヤーの立てる「騒音」に応じて判定される。

まず**気付ける位置にいるか**を判定する（`cdis < MAX_MONSTER_SENSING` が前提）。

- 感知範囲内：`cdis <= aaf`（ペットは `aaf` を `MAX_PLAYER_SIGHT` で頭打ち）。
- 視認：`cdis <= MAX_PLAYER_SIGHT` かつそのマスに視線が通る。

気付ける位置なら、次の確率判定を行う。

```
notice = 0〜1023 の一様乱数（悪夢モードでは半分に）
notice^3 > csleep_noise なら「気付かない」→ 起床せず
```

ここで騒音 `csleep_noise` はプレイヤーの隠密技能で決まる（`src/monster/monster-status.cpp`）。

```
csleep_noise = 1 << (30 - player_ptr->skill_stl)
```

つまり**隠密技能が1上がるごとに騒音は半減**し、モンスターに気付かれにくくなる。逆に技能が低いと `csleep_noise` が大きくなり、`notice^3` がそれを下回りやすくなって起こしやすい。

気付いた場合の覚醒量 `d` は次の通りで、近いほど・プレイヤーが速いほど大きく目を覚ます。

```
d = (cdis < MAX_MONSTER_SENSING/2) ? (MAX_MONSTER_SENSING / cdis) : 1
d = d × speed_to_energy(プレイヤー速度) / 10   （最低1）
睡眠カウンタ -= d
```

睡眠カウンタが 0 になった時点で起床する（視認していれば「◯◯が目を覚ました。」と表示）。悪夢モードは `notice` を半減させるため、モンスターがより敏感になる。

---

## 3. process_monster の行動決定順序

`process_monster()` は以下を上から順に評価する。**「打切り」列が「する」の判定は、成立するとその場で `return` し、そのモンスターのターンを終える**（＝それ以降の行動はしない）。

| 順 | 処理 | 内容 | 打切り |
| --- | --- | --- | --- |
| 1 | `decide_drop_from_monster` | 騎乗中の相手が乗馬不可へ変身していたら落馬 | しない |
| 2 | カメレオン変身 | `CHAMELEON` 持ちが起きていて `1/13` で別種族へ化ける | しない |
| 3 | `process_stealth` | 忍者の超隠密判定。結果を `aware`（気付き）に格納 | しない |
| 4 | `vanish_summoned_children` | 召喚主が消滅した召喚モンスターを消す | 消滅で終了 |
| 5 | `process_quantum_effect` | 量子生物の確率的消滅／テレポート | 消滅で終了 |
| 6 | `explode_grenade` | 手榴弾（GRENADE）は自爆 | 爆死で終了 |
| 7 | `runaway_monster` | ペット／友好ユニークがHP1/3未満で撤退 | 撤退で終了 |
| 8 | `awake_monster` | 睡眠中で忌避なしなら行動しない | 寝たままで終了 |
| 9 | 朦朧 | 朦朧状態で `1/2` の確率で行動を飛ばす | 飛ばしで終了 |
| 10 | `process_stalking` | STALKER持ちが確率でプレイヤー背後へテレポート | 実行で終了 |
| 11 | `process_angar` | 忌避された友好モンスター等が敵対化 | しない |
| 12 | `decide_monster_multiplication` | 分裂（MULTIPLY） | 分裂で終了 |
| 13 | `process_special` | オーム（OHMU）のカビ召喚など | しない |
| 14 | `process_sound` / `process_speak` | 効果音・セリフ | しない |
| 15 | `cast_spell` | 魔法詠唱を試みる（第6章） | 詠唱成功で終了 |
| 16 | `decide_monster_movement_direction` | 移動方向の決定（第7章）。移動先が無ければ終了 | 不動で終了 |
| 17 | `process_monster_movement` | 実際の移動・扉・攻撃（第10章） | 攻撃等で終了 |
| 18 | 匂い追跡フラグ調整 | 前進失敗＆LOS攻撃を受けたら匂い追跡を許可 | しない |
| 19 | 移動不可時の魔法 | 動けず攻撃もできず恐怖でないなら再度 `freq_spell` で攻撃魔法を試行 | 詠唱で終了 |
| 20 | `process_monster_fear` | 恐怖で動けなかったら恐怖を解いて「戦いを決意」 | 決意で終了 |

要点は、**魔法（15）→移動（16-17）→移動できなければもう一度魔法（19）** という優先順位である。魔法を持つモンスターは移動より先に魔法を試み、失敗（射線・距離・確率）した場合に移動へ回る。

---

## 4. 気付き（aware）と超隠密

`aware` は「モンスターがプレイヤーを認識して行動できるか」を表すフラグで、`process_stealth()` が返す。忍者の**超隠密**（`s_stealth`）を持つプレイヤーに対してのみ意味を持ち、それ以外は常に `aware = true`。

超隠密時、モンスターが気付く確率は次式による（気付けば `aware = true`）。

```
tmp = プレイヤーLv×6 + (隠密技能+10)×4
自分が光っている(monlite)なら tmp /= 3
忌避を持つなら tmp /= 2
モンスターLv > (プレイヤーLv^2/20 + 10) なら tmp /= 3   （格上は見破りやすい）
気付く条件: randint0(tmp) <= モンスターLv + 20
```

`aware = false`（気付いていない）の場合、後述の移動方向決定で**ランダム徘徊**になり、攻撃魔法も撃たない。

---

## 5. 特殊・確率的行動

第3章の表のうち、確率で発生する主な特殊行動を補足する。

- **カメレオン変身**：`CHAMELEON` 持ちが起床中に `1/13` でその場の地形に応じた別種族へ変身する。HPは変身後の最大HP比で再スケールされる。
- **量子効果**（`process_quantum_effect`）：`QUANTUM` 種族が `1/2` かつ `randint0((m_idx%100)+10)==0` で発動。非ユニーク・非クエスト対象なら**消滅**（撃破扱い）、ユニークなら「観測」時に `1/2` で自身がショートテレポート、もう `1/2` でプレイヤーを距離10テレポート・アウェイ（反テレポート無効）。
- **撤退**（`runaway_monster`）：ペットまたは友好状態の**ユニーク／ナズグル**がHP1/3未満になると、テレポート・レベルの巻物を読んでフロアから去る。騎乗中の相手は最初の2回は「痛みで逃れようとする」だけで踏み止まる（`riding_pinch < 2`）。
- **背後への忍び寄り**（`process_stalking`）：`STALKER` 持ちが、距離20以内・非恐怖のとき `1/32` でプレイヤーの隣へテレポートする。呪術の反テレポート結界で阻害される。
- **分裂**（`decide_monster_multiplication`）：`MULTIPLY` 持ちが、フロアの分裂総数が `MAX_REPRODUCTION`(100) 未満で発動。周囲8マスのモンスター数 `k` を数え、`k>=4` または `randint0(k×8)!=0` なら分裂中止（＝混み合っていると増えにくい）。呪術の反増殖結界がかかっていると `k=8` 扱いで実質増えない。
- **オームの特殊**（`process_special`）：OHMU が `freq_spell` 判定に通ると、能力値の数だけカビ（SUMMON_MOLD）を召喚する。

---

## 6. 魔法詠唱の判断

モンスターの魔法は、`process_monster()` からの `cast_spell()`（対モンスターも含む詠唱）と、移動できなかった場合の `make_attack_spell()`（対プレイヤー攻撃魔法）から呼ばれる。中核は `make_attack_spell()`（`src/mspell/mspell-attack.cpp`）である。

### 6.1 詠唱可否の前提

`cast_spell()` はまず頻度で足切りする。

```
freq_spell == 0 なら詠唱しない
randint1(100) > freq_spell なら今回は詠唱しない
```

`freq_spell` は種族データの詠唱頻度（%）。この判定を通ったうえで、`make_attack_spell()` が次の前提を確認する。

- 混乱していると詠唱しない（ターゲットを解除して終了）。
- `PREVENT_MAGIC` フラグ（プレイヤーに先手を与えるための1手抑止）が立っていると詠唱しない。
- 敵対状態（hostile）でないと詠唱しない。
- プレイヤーが射程外（`cdis > 最大射程`）かつターゲット未設定なら詠唱しない。

`cast_spell()` では、**別モンスターをターゲットにできる状況**（`target_y` があり、その相手が敵で射線が通る）を「反撃」と見なし、対モンスター詠唱（`monst_spell_monst`）を対プレイヤー詠唱より優先する。そうでなければ対プレイヤー詠唱を優先する。

### 6.2 使用可能な魔法の絞り込み

詠唱すると決めたら、種族の全習得魔法から**この状況で使えない／使うべきでない魔法**を落としていく。

- **`STUPID`（愚鈍）モンスターは以下の賢い絞り込みをすべて飛ばし**、候補からランダムに選ぶ（`choose_attack_spell` 冒頭で `rand_choice`）。反魔法ダンジョンでも詠唱失敗率0で撃つ。
- **反魔法ダンジョン**（NO_MAGIC）では、非STUPIDは内在能力（NOMAGICマスク＝ブレスや発射など）以外の呪文を落とす。
- **`SMART`（賢い）** モンスター（`check_mspell_smart`）：HPが最大の1/10未満だと `1/2` で「知性的な呪文（INTマスク）」だけに絞る（＝窮地で回復・脱出・召喚など有効手に集中）。テレポート・レベルが使えない階では候補から外す。
- **非STUPID共通**（`check_mspell_non_stupid`）：プレイヤーのMPが0なら魔力吸収を外す／プレイヤーへの明確な射線が無ければボルト系（BOLTマスク）を外す／召喚不能な地形なら召喚系を外す／死者復活が不能なら外す、など。
- **闘技場・幻影闘技（phase out）**：召喚とテレポート・レベルを一律に外す。

### 6.3 SMART_LEARN によるプレイヤー耐性回避

`smart_learn`／`smart_cheat` オプション有効時、モンスターは**プレイヤーの耐性を学習**し、無駄な属性攻撃を避ける（`remove_bad_spells`, `src/mspell/improper-mspell-remover.cpp`）。STUPIDは対象外。`smart_learn` では稀（`1/100`）に学習内容を忘れる。

避ける確率は `int_outof()` による。**SMARTフラグ持ちは表の確率そのまま、非SMARTは確率が半分**になる（学習していても賢くないと活かしきれない）。

属性ブレス／ボール／ボルトの回避確率は次の通り（`src/mspell/element-resistance-checker.cpp`）。

| プレイヤーの状態 | 回避確率（各呪文ごとに判定） |
| --- | --- |
| 免疫（IMM） | 100%（該当属性のブレス・ボール・ボルトを確実に外す） |
| 一時耐性＋恒久耐性の両方 | 80%（毒のNUKE系は60%、冷気の極寒の矢は80%） |
| 一時耐性または恒久耐性のどちらか | 30%（冷気の極寒の矢のみ20%） |

同様に、高位耐性・状態異常耐性（`src/mspell/high-resistance-checker.cpp`）についても、プレイヤーが対応する耐性を持てば対応する呪文（混乱・盲目・恐怖・地獄・カオス等）を確率で外す。

### 6.4 魔法カテゴリの選択優先順位（choose_attack_spell）

絞り込み後の候補から実際に撃つ1つを選ぶのが `choose_attack_spell()`（`src/mspell/mspell-selector.cpp`）。候補を用途別（攻撃・脱出・召喚・戦術・妨害・回復・加速など）に分類し、**上から順に確率判定**して最初に当たったカテゴリからランダムに1つ選ぶ。STUPIDはこの分類を行わず即ランダムに選ぶ。

| 順 | カテゴリ | 発動条件（要点） |
| --- | --- | --- |
| 1 | 時間停止（WORLD） | 15%、かつ時間停止中でない |
| 2 | 特殊（SPECIAL） | 分離ユニークが分離可能なHP状況 |
| 3 | 回復（HEAL） | HP<1/3 かつ `1/2` |
| 4 | 脱出（BLINK/TPORT/TELE_AWAY/TELE_LEVEL） | (HP<1/3 または 恐怖) かつ `1/2` |
| 5 | 特殊（SPECIAL） | 合体ユニークは70%、ロレント40%、オーム不可、その他 `1/2` |
| 6 | 戦術（BLINK） | プレイヤーとの距離<4 かつ攻撃手段あり かつ75% |
| 7 | 召喚（SUMMON） | 40% |
| 8 | 魔力消去（DISPEL） | `1/2` かつ消去対象あり |
| 9 | 死者復活（RAISE_DEAD） | 40% |
| 10 | 攻撃（ATTACK） | プレイヤー無敵時は光の剣`1/2`／攻撃40%、通常時は攻撃85% |
| 11 | 戦術（BLINK） | `1/2`、時間停止中でない |
| 12 | 無敵化（INVULNER） | `1/2`、無敵状態でない |
| 13 | 回復（HEAL） | HP<3/4 かつ `1/4` |
| 14 | 加速（HASTE） | `1/5`、加速状態でない |
| 15 | 妨害（ANNOY／盲目・混乱・減速等） | 80% |

どれにも当たらなければ何も詠唱しない（`MAX` を返す）。要点は、**追い詰められると回復・脱出を優先**し、余裕があれば攻撃（通常85%）を主軸に、召喚・妨害を織り交ぜるという設計である。

---

## 7. 移動方向の決定

魔法を撃たなかった（または撃てなかった）モンスターは、`decide_monster_movement_direction()`（`src/monster-floor/monster-direction.cpp`）で移動方向を決める。上から順に判定し、最初に決まった方向を採用する。

1. **混乱中、または `aware = false`（気付いていない）** → ランダム徘徊。
2. **不規則移動フラグ**（`random_walk`）：`RAND_MOVE_50` と `RAND_MOVE_25` の両持ちは75%、`RAND_MOVE_50` 単独は `1/2`、`RAND_MOVE_25` 単独は `1/4` でランダム徘徊。
3. **`NEVER_MOVE`（移動しない）かつ距離>1** → その場から動かない（ランダム＝実質不動）。
4. **ペット** → ペット専用の方向決定（下記）。
5. **非敵対（友好など）** → 最寄りの敵の方向を探し、なければランダム徘徊。
6. **敵対** → `MonsterSweepGrid` による本格的な移動先探索（第9章）。

ペット（`decide_pet_movement_direction`）は、まず敵を探して接近を試み、敵がいなければプレイヤーとの追従距離（`pet_follow_distance`）に応じて「離れる／近寄る／その場でうろつく」を決める。索敵は `PET_SEEK_DIST`(10) で頭打ちにする。

---

## 8. 逃走するかの判断（mon_will_run）

移動先探索の前提として、モンスターが**逃げようとしているか**を `mon_will_run()`（`src/monster-floor/monster-sweep-grid.cpp`）で判定する。

- **ペット**：追従距離が負（＝離れて追従）で、その距離以内にプレイヤーがいれば逃げる。
- 距離が `MAX_PLAYER_SIGHT + 5`(25) を超える → 逃げない（遠すぎて無関係）。
- **恐怖状態** → 逃げる。
- 距離が5以下 → 逃げない（近すぎてもう逃げられない）。
- それ以外は**強さ比較**で決める。

強さ比較では、モンスターの実効レベルを次のように水増しして評価する。

```
m_lev = 種族レベル + (m_idx & 0x08) + 25
```

`(m_idx & 0x08)` は個体IDのビット3で 0 か 8 を足す擬似ランダムなばらつき。この `m_lev` とプレイヤーレベル `p_lev` を比べ、

- `m_lev > p_lev + 4`（十分格上）→ 逃げない。
- `m_lev + 4 <= p_lev`（十分格下）→ 逃げる。
- 中間帯は、HPとレベルを掛け合わせた総合力で比較する。

```
p_val = p_lev × 最大HP + (現在HP << 2)
m_val = m_lev × 最大HP + (現在HP << 2)
p_val × モンスター最大HP > m_val × プレイヤー最大HP  なら逃げる
```

すなわち**プレイヤーの総合力が自分を上回ると判断したら逃走**する。格上と互角以上の相手には向かってくる。

---

## 9. 移動先グリッドの決定

敵対モンスター（および逃走判定を経たペット）は `MonsterSweepGrid::get_movable_grid()` で具体的な移動先マスを決める。これは複数の「決定器（decider）」を**優先順位付きで試す**方式で、`MonsterMoveGridDecidersFactory` が状況に応じて必要な決定器を並べる。逃走中（`will_run`）はこれらを飛ばして反対方向へ逃げる。

決定器は次の順で評価され、最初に移動先を返したものを採用する。

| 決定器 | 使われる条件 | 挙動 |
| --- | --- | --- |
| `SpecificTargetMoveGridDecider` | 逃走せず、明示ターゲットあり | ターゲットが敵かつ視線・射線が通れば、そのマスへ向かう |
| `HidingMoveGridDecider` | 逃走せず、敵対で仲間持ち（HAS_FRIENDS）、動物系で壁抜け・壁破壊不可 | 物陰に隠れて待ち伏せる（プレイヤー周囲の開けた度合いと自分のHP/MP比で発動） |
| `SurroundingMoveGridDecider` | 逃走せず、仲間持ちで近距離（`dist_to_player < 3`） | プレイヤーを取り囲む位置へ回り込む |
| `RangedAttackMoveGridDecider` | 逃走せず、射程内で攻撃能力（RF_ABILITY_ATTACK_MASK）あり、かつプレイヤーへ射線が通らない | 射線が通るマスへ回り込む |
| `NoiseTrackingMoveGridDecider` | 直進不可の状況で、コスト場（flow）を持つ | 足音（flow cost）を辿ってプレイヤーへ近づく |
| `ScentTrackingMoveGridDecider` | flow が無く匂い（scent）を持つ | 匂い（`grid.when`）の新しい方へ辿る |

どの決定器も移動先を返さなければ、既定でプレイヤー位置へ向かう。

**隠れる（HidingMoveGridDecider）** の発動判定は、プレイヤー周囲8マスの通行可能数を数え、部屋の中なら-2、能力（呪文等）を持たないなら-2し、それが `8 × (現在HP+現在MP) / (最大HP+最大MP)` 以上なら「隠れる必要なし」と判断する（＝プレイヤーが手負いだと物陰に隠れて待つ傾向）。隠れ先は `find_hiding()`（`src/monster-floor/monster-safety-hiding.cpp`）が、プレイヤーから射線が通らず一撃も撃たれないマスを探す。

**逃走時の逃げ先**（`run_away`）は、ペットや `NOFLOW` 状態なら単純に反対側へ、そうでなければ `find_safety()` で「プレイヤーの射線が通らない安全マス」を探し、そこへ近づく方向を8方向からスコアリングして選ぶ。

```
スコア = 5000 / (安全地点までの距離 + 3) − 500 / (flow距離 + 1)
```

---

## 10. 移動の実行（扉・壁・攻撃）

移動先が決まると `process_monster_movement()`（`src/monster-floor/monster-move.cpp`）が実際の1マス移動を試みる。ここで扉・壁・戦闘が処理される。

- **壁**：`PASS_WALL`（壁抜け）はそのまま通過。`KILL_WALL`（壁破壊）は壁を掘る。ただしガラス地形は、STUPIDでなく `HP >= max(最大HP/3, 200)` を満たさないと壊せない（自傷を嫌う）。
- **扉**：`OPEN_DOOR`（扉開け）／`BASH_DOOR`（扉破壊）を持てば開閉・破壊を試みる。鍵付きは技能判定。
- **プレイヤー／敵への隣接**：移動先にプレイヤー（または敵モンスター）がいれば、移動でなく**打撃**（`MonsterAttackPlayer` 等）に切り替わる。近接攻撃の詳細は[モンスターの近接攻撃](Analysis-MonsterMelee)を参照。

前進が塞がれ、かつLOS越しに攻撃を受けた場合は匂い追跡（`NOFLOW` 解除）に切り替えて回り込みを図る。

---

## 恐怖・混乱・朦朧の影響（まとめ）

行動決定に横断的に効く状態異常を整理する。

- **恐怖**：移動方向決定で逃走側に倒れ（`mon_will_run` が真）、魔法選択では脱出・回復が優先される。移動も攻撃もできずに終わると、`process_monster_fear()` が恐怖を解除して「戦いを決意」する（次ターン以降は再び戦う）。
- **混乱**：魔法は撃てず、移動はランダム徘徊になる。
- **朦朧**：`process_monster` 序盤で `1/2` の確率でそのターンの行動自体を失う。詠唱時も追加で失敗しやすくなる（`check_mspell_unexploded`）。
- **気付いていない（aware=false）／超隠密**：ランダム徘徊のみで、攻撃魔法を撃たない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/monster/monster-processor.cpp`, `src/monster-floor/monster-direction.cpp`, `src/monster-floor/monster-sweep-grid.cpp`, `src/monster-floor/monster-safety-hiding.cpp`, `src/monster-floor/monster-runaway.cpp`, `src/mspell/mspell-attack.cpp`, `src/mspell/mspell-selector.cpp`, `src/mspell/improper-mspell-remover.cpp`, `src/monster/monster-status.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 16:58 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
