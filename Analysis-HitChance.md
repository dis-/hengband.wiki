# 命中率計算

[← 解析 / Analysis](Analysis)

## 概要

命中率は、プレイヤーの「基本命中値」（種族・職業・性格・武器熟練度・能力値・状態異常などから合成）と、対象モンスターのACから、`hit_chance()`（`src/combat/attack-accuracy.cpp`）で百分率に変換される。実際に命中したかどうかは、この百分率と `1d100` の比較で決まる（`test_hit_norm()`）。

## 命中判定の大枠

```
test_hit_norm(chance, ac, visible):
  見えない相手には chance = (chance+1)/2 に半減
  hit_chance(chance, ac) >= 1d100 なら命中
```

`hit_chance()` の中身：

```
hit_chance(chance, ac):
  chance <= 0 なら 常に 5%
  chance_left = 90（ただし性格が「のんき」なら (90*19+9)/20 = 85）
  result = 5 + (100 - ac*75/chance) * chance_left / 100
  result の下限は 5%
```

- `100 - ac*75/chance` は「命中値がACに対してどれだけ優っているか」を百分率化した項で、AC が高いほど、あるいは `chance` が低いほど小さく（マイナスにもなり得る）なり、命中率を押し下げる。
- 下限 5% のみ式でクランプされる。上限（`randint1(100)` は 1〜100 なので `hit_chance` が 100 以上ならほぼ確実に命中）は式上クランプされていないため、命中値がACを大きく上回れば実質100%近くに張り付く。

## 基本命中値 (chance) の合成 — 通常の武器攻撃

`src/player-attack/player-attack.cpp` の直接攻撃処理は `calc_attack_quality()`（`src/mind/mind-samurai.cpp`、全職業共通で呼ばれる）で `chance` を作る：

```
bonus  = to_h[攻撃手] + 武器の to_h
chance = skill_thn + bonus * BTH_PLUS_ADJ(=3)
```

- **`skill_thn`**（`calc_to_hit_melee()`、`src/player/player-status.cpp`）: 種族・職業・性格それぞれの近接命中テーブル値 `r_thn`/`c_thn`/`a_thn` を合算し、レベルに応じた追加加算（`x_thn * Lv/10` と `a_thn * Lv/50`）を加える。武器を持たなくても種族・職業・レベルだけで決まるベース値。
- **`to_h[手]`**（`calc_to_hit()`、`src/player/player-status.cpp`）: 能力値ボーナス（`adj_dex_th`・`adj_str_th` テーブル、STR/DEXそれぞれ）、祝福/勇気/狂戦士の一時ボーナス（各+10〜+12）、朦朧のペナルティ、武器種別の熟練度（`weapon_exp`）、武器重量超過ペナルティ、呪いの低命中ペナルティ、騎乗時のボーナス／ペナルティなど多数の加減算を合成した最終値。
- **武器の `to_h`**: アイテム自体の命中修正値（強化値・アーティファクト固有値など）。

剣術家の型固有ボーナス（居合 +60、剛毅刃 +150）・捨て身（`chance = max(chance*3/2, chance+60)`）・徳「勇気」による加算も `calc_attack_quality()` 内で上乗せされる。

## 対象モンスターのAC

`decide_attack_hit()`（`src/combat/attack-accuracy.cpp`）が `test_hit_norm(chance, monrace.ac, 視認可否)` を呼ぶ。ACはそのモンスター種族の基本AC（`monrace.ac`）で、個体差はない。

## 例外的な必中・確率固定の攻撃

- **毒針の武器 (`SV_POISON_NEEDLE`) または必殺技「急所突き」**: 命中判定を飛ばし、`1/n` の確率で成功／失敗が決まる（`n` は両手持ちや三段の条件で倍加）。ACや命中値は一切関与しない。
- **忍者の奇襲・不意打ち**（対象が `RESIST_ALL` を持たない場合）: 無条件で命中。
- **必殺技「魔神斬り」**: 命中判定後に `1/2` で強制的にミス扱いへ上書き。

## 射撃・投擲の命中値

近接とは別の合成関数を使う（同じ `hit_chance()`/`test_hit_norm()` に渡す `chance` の作り方が異なるだけ）。

- **射撃**: `calc_to_hit_shoot()` — `r_thb`/`c_thb`/`a_thb` を合算し、レベル加算は近接と同じ形（`x_thb * Lv/10` と `a_thb * Lv/50`）。
- **投擲**: `calc_to_hit_throw()` — 射撃と同じテーブルを使うが、狂戦士化中は `-20` の固定ペナルティが入る。

## モンスターからプレイヤー／モンスターへの命中判定

プレイヤーへの命中判定とは全く別の式（`check_hit_from_monster_to_player()` / `check_hit_from_monster_to_monster()`、`src/combat/attack-accuracy.cpp`）。

```
1d100 の結果が 10 未満なら、5 未満で命中・5以上でミス（常に1/20で命中、1/20でミスが先に確定）
それ以外は:
  i = 攻撃属性ごとの基本命中値(power) + モンスターレベル×3
  1d(i) が (対象AC×3/4) を超えれば命中
```

朦朧状態の攻撃側は追加で `1/2` の確率で無条件ミスになる。対プレイヤーの場合、ACは装備由来の `player_ptr->ac + to_a`（双剣の構え「水月」なら `+Lv×2`）。この式は「対プレイヤー用命中値(chance)＋AC」を使うプレイヤー側の式とは異なり、"モンスターの攻撃力とレベル" 対 "ACの3/4" という別系統の乱数比較になっている。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/combat/attack-accuracy.cpp`, `src/player/player-status.cpp`, `src/mind/mind-samurai.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-14 04:02 UTC · hengband `559732b34f` · `tools/generate-wiki.mjs`
