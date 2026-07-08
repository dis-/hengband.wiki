# モンスターの攻撃魔法

[← 解析 / Analysis](Analysis)

## 概要

モンスターの攻撃魔法（ブレス・ボルト・ボール・呪殺など）のダメージは、`src/mspell/mspell-damage-calculator.cpp` の `monspell_damage_base()` で一元的に算出される。この関数は呪文ごとに「固定値 `dam`」「ダイス `dice`」「倍率 `mult`」「除数 `div`」を設定し、最後に `monspell_damage_roll()` でダメージ値を確定する。

ダメージの確定式は次の通り（`TYPE` により最大/最小/実ロールを切り替える）。

```
最大値(DAM_MAX): dam + dice.maxroll() * mult / div
最小値(DAM_MIN): dam + dice.num * 1 * mult / div
実ロール(DAM_ROLL): dam + dice.roll() * mult / div
```

- `dice.maxroll()` は `num * sides`（NdM の最大出目）。
- `dice.roll()` は M面ダイスを N 個振った合計。
- 最小値はダイス各1として `num`（ダイス個数）を用いる。
- 最終結果が 1 未満なら 1 に切り上げられる。

呪文の性質により、大きく2系統に分かれる。

- **ブレス系**：術者の現在HPの割合をダメージとし、属性ごとの上限値でクリップする。レベル・ダイスは使わない。
- **ボルト/ボール/呪殺系**：術者レベル `rlev` と固定値・ダイスから算出する。HPには依存しない。

---

## ブレス系ダメージ（HP割合ベース・上限あり）

ブレスのダメージは「術者HP ÷ 除数」で、属性ごとに定めた上限を超えないようクリップされる。ダイスは用いない。

一般式は次の通り。

```
ダメージ = min( HP / 除数, 上限 )
```

実ゲーム中のブレス発動（`spell_RF4_BREATH`）では `DAM_ROLL` が渡され、術者の**現在HP**（`monster.hp`）が `HP` として使われる。したがってブレスは術者が傷ついていると威力が下がる。

属性別の除数と上限は以下の通り。

| 属性（呪文） | 除数 | 上限 |
| --- | --- | --- |
| 酸 / 電撃 / 火炎 / 冷気 (BR_ACID/ELEC/FIRE/COLD) | HP/3 | 1600 |
| 毒 (BR_POIS) | HP/3 | 800 |
| 放射性廃棄物 (BR_NUKE) | HP/3 | 800 |
| 地獄 (BR_NETH) | HP/6 | 550 |
| 閃光 / 暗黒 (BR_LITE/DARK) | HP/6 | 400 |
| 混乱 / 轟音 (BR_CONF/SOUN) | HP/6 | 450 |
| カオス (BR_CHAO) | HP/6 | 600 |
| 劣化 (BR_DISE) | HP/6 | 500 |
| 破片 (BR_SHAR) | HP/6 | 500 |
| 因果混乱 (BR_NEXU) | HP/3 | 250 |
| 時間逆転 (BR_TIME) | HP/3 | 150 |
| 遅鈍 / 重力 (BR_INER/GRAV) | HP/6 | 200 |
| プラズマ (BR_PLAS) | HP/6 | 150 |
| フォース (BR_FORC) | HP/6 | 200 |
| 魔力 (BR_MANA) | HP/3 | 250 |
| 分解 (BR_DISI) | HP/6 | 150 |

### ロケットと特殊ブレスの注意点

- **ロケット (ROCKET)**：`min(HP/4, 800)`。属性ブレスとは別枠だが同じくHP割合ベース。
- **虚無 (BR_VOID)・深淵 (BR_ABYSS)**：ソース上の式は `dam = ((hp / 3) > 250 ? 250 : (hp / 6));` となっている。すなわち「HP/3 が 250 を超えるなら 250、そうでなければ HP/6」という判定で、上限は 250、非クリップ時の除数は 6 である（判定に使う `hp/3` とダメージに使う `hp/6` が異なる点に注意）。

---

## ボルト/ボール/呪殺系ダメージ（レベル・ダイスベース）

これらは術者レベル `rlev`（`monspell_damage()` では floor 上の実効レベル）から算出される。多くは `powerful`（POWERFULフラグ持ちモンスター）で威力が上がる。

`mult`/`div` は整数除算であり、多くの魔法で `mult = powerful ? 2 : 1`、`div = 1` として `固定値 * (mult / div)`（= 1倍または2倍）を作る形で使われる。

### 代表的な呪文の式

以下は「基本固定値 `dam`」と「ダイス」を分けて記載する。実ダメージは前述の確定式（`dam + ダイス出目 * mult / div`）で決まる。

| 呪文 | 基本固定値 dam | ダイス | 備考 |
| --- | --- | --- | --- |
| マジック・ミサイル (MISSILE) | rlev / 3 | 2d6 | |
| 因果混乱ボルト系は存在せず、因果混乱はブレス(BR_NEXU)のみ | — | — | 上表参照 |
| 地獄の矢 (BO_NETH) | 30 + (rlev\*4) / (powerful?2:3) | 5d5 | powerfulでレベル寄与が増加 |
| アシッド・ボルト (BO_ACID) | (rlev/3) \* (mult/div) | 7d8 | mult=powerful?2:1 |
| サンダー・ボルト (BO_ELEC) | (rlev/3) \* (mult/div) | 4d8 | 同上 |
| ファイア・ボルト (BO_FIRE) | (rlev/3) \* (mult/div) | 9d8 | 同上 |
| アイス・ボルト (BO_COLD) | (rlev/3) \* (mult/div) | 6d8 | 同上 |
| ウォーター・ボルト (BO_WATE) | rlev\*3 / (powerful?2:3) | 10d10 | |
| 魔力の矢 (BO_MANA) | 50 | 1d(rlev\*7/2) | |
| プラズマ・ボルト (BO_PLAS) | 10 + rlev\*3/(powerful?2:3) | 8d7 | |
| 極寒の矢 (BO_ICEE) | rlev\*3/(powerful?2:3) | 6d6 | |
| ヴォイド・ボルト / アビス・ボルト (BO_VOID/ABYSS) | 10 + rlev\*3/(powerful?2:3) | 13d14 | |
| メテオストライク (BO_METEOR) | 30 + rlev\*2 | 1d(rlev) | |
| スターライトアロー (BO_LITE) | powerful?60:40 | 1d(powerful? rlev\*4 : rlev\*2) | |
| 光の剣 (PSY_SPEAR) | powerful?150:100 | 1d(powerful? rlev\*2 : rlev\*3/2) | ビーム |

### ボール系

| 呪文 | 基本固定値 dam | ダイス | 備考 |
| --- | --- | --- | --- |
| 放射能球 (BA_NUKE) | rlev \* (mult/div) | 10d6 | mult=powerful?2:1 |
| 純ログルス (BA_CHAO) | powerful? rlev\*3 : rlev\*2 | 10d10 | |
| アシッド・ボール / サンダー・ボール / ファイア・ボール / アイス・ボール (BA_ACID/ELEC/FIRE/COLD) | powerful時: rlev\*4+50 / 非powerful時は下記 | powerful時 10d10 | 非powerful時は固定値+1dNの形（属性別、下記） |
| 悪臭雲 (BA_POIS) | 0 | 12d2、mult=powerful?2:1 | |
| 地獄球 (BA_NETH) | 50 + rlev\*(powerful?2:1) | 10d10 | |
| ウォーター・ボール (BA_WATE) | 50 | 1d(powerful? rlev\*3 : rlev\*2) | |
| 魔力の嵐 / 暗黒の嵐 (BA_MANA/DARK) | rlev\*4 + 50 | 10d10 | |
| スター・バースト (BA_LITE) | rlev\*4 + 50 | 10d10 | |
| 虚無の嵐 / 深淵の嵐 (BA_VOID/ABYSS) | powerful? rlev\*3 : rlev\*2 | 10d10 | |
| メテオスウォーム (BA_METEOR) | 50 + rlev\*5/2 | 3d(rlev) | |

非powerful時の属性球（BA_ACID/ELEC/FIRE/COLD）の内訳：

```
BA_ACID (非powerful): dam = 15, dice = 1d(rlev*3)
BA_ELEC (非powerful): dam = 8,  dice = 1d(rlev*3/2)
BA_FIRE (非powerful): dam = 10, dice = 1d(rlev*7/2)
BA_COLD (非powerful): dam = 10, dice = 1d(rlev*3/2)
```

### 呪殺・精神攻撃系

呪殺（CAUSE_\*）や精神攻撃はレベル非依存の純ダイス。`spell_RF5_CAUSE` から `DAM_ROLL` で呼ばれる。

| 呪文 | ダイス |
| --- | --- |
| 軽傷 (CAUSE_1) | 3d8 |
| 重傷 (CAUSE_2) | 8d8 |
| 致命傷 (CAUSE_3) | 10d15 |
| 秘孔を突く (CAUSE_4) | 15d15 |
| 精神攻撃 (MIND_BLAST) | 7d7 |
| 脳攻撃 (BRAIN_SMASH) | 12d12 |
| 魔力吸収 (DRAIN_MANA) | dam=rlev、1d(rlev) |

### 破滅の手 (HAND_DOOM)

対プレイヤー時のみ、プレイヤーの現在HPに比例する特殊式（`monspell_damage()` に `player_ptr->chp` が渡される）。

```
mult = プレイヤー現在HP
div  = 100
dam  = 40 * (mult / div)   ダイス = 1d20
```

つまり基本部分はおおよそプレイヤー現在HPの40%、加えて 1d20 相当（`* mult / div` を経由）が乗る。対モンスター時は式を用いずダミー値20が使われる。

---

## 悪夢モード（ironman_nightmare）での倍化

悪夢モードでのダメージ倍化は「術者HPの倍化」を通じて**ブレス系にのみ**効く。ボルト/ボール系はレベルベースのため直接の倍化はない。

倍化が入るのは以下の2経路。

- **実ゲームのモンスター生成時**（`src/monster-floor/one-monster-placer.cpp`）：悪夢モードなら生成時に `max_maxhp *= 2`（ただし `MONSTER_MAXHP = 30000` で上限クリップ）。ブレスは現在HPの割合なので、この倍化HPを通じてダメージも実質2倍になる（上限値には別途クリップされる）。

```
if (ironman_nightmare) {
    hp = max_maxhp * 2;
    max_maxhp = min(MONSTER_MAXHP, hp);
}
```

- **種族基準のダメージ参照時**（`monspell_race_damage()`、モンスター図鑑等の表示用）：術者HPを `hit_dice.maxroll() * (ironman_nightmare ? 2 : 1)` とし、`min(MONSTER_MAXHP, hp)` でクリップしてから計算に渡す。

いずれも「HPを2倍にしてからブレス割合式に通す」形であり、ブレスの上限値（1600, 800 等）を超えることはない。ボルト/ボール/呪殺系はHPに依存しないため、この倍化の影響を受けない。

---

## HP・レベルの取得元（呼び出し口の違い）

同じ `monspell_damage_base()` を呼ぶが、`HP`・`レベル` の供給元が3系統ある。

| 呼び出し関数 | HP | レベル | 用途 |
| --- | --- | --- | --- |
| `monspell_damage()` | `DAM_ROLL`なら現在HP(`monster.hp`)、他は`max_maxhp` | floor上の実効レベル | 実ゲームの発動 |
| `monspell_race_damage()` | `hit_dice.maxroll() * (悪夢?2:1)`（`MONSTER_MAXHP`でクリップ） | 種族レベル(最低1) | 図鑑等の参照値 |
| `monspell_bluemage_damage()` | プレイヤー現在HP(`chp`) | プレイヤーレベル×2、powerful=false | 青魔法 |

このため、実ゲームのブレスは `DAM_ROLL` 経由で**現在HP**依存となり、術者が傷つくほど弱くなる点が重要である。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/mspell/mspell-damage-calculator.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
