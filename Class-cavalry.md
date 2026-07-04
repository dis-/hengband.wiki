# 騎兵 / Cavalry

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

騎兵は馬に乗り戦場を駆け抜けるエリート戦士です。魔法は使えませんが、馬上からの圧倒的な攻撃力を誇る上に、高い機動力を生かした射撃をも得意としています。レベルが上がれば、野生のモンスターにまたがり無理矢理手なずけることができます。彼らは己の肉体と精神に誇りを持ち、魔法道具にはあまり頼ろうとはしません。

## 固有システム・特殊能力

騎兵は職業のレイシャル特殊能力として「荒馬ならし」を得る。最低レベル10、消費0、判定能力値は腕力、失敗率10%で、対象のモンスターに無理やり乗馬しペットにする。

| 能力 | 最低レベル | 消費 | 判定能力値 | 失敗率 | 効果 |
|---|---:|---:|---|---:|---|
| 荒馬ならし | 10 | 0 | 腕力 | 10% | 対象のモンスターに無理やり乗馬しペットにする。 |

「荒馬ならし」は、すでに乗馬中なら使用できない。乗馬に成功した対象がペットでない場合、乗馬技能、レベル、対象のレベルなどを用いた判定に成功すると「手なずけた」状態になり、失敗すると振り落とされて乗馬が解除される。

## 戦闘・装備上の特徴

騎兵は射撃回数計算で、矢を使う射撃武器にレベル依存の追加が入る。

```
矢の射撃回数倍率への追加: レベル * 3
```

乗馬中に「乗馬」フラグを持つ武器を使う場合、打撃回数計算の基礎値が騎兵専用の値に置き換わる。

```
乗馬中かつ乗馬武器: 打撃上限 = 5, 基準重量 = 70, 腕力倍率 = 4
```

乗馬技能の数値そのものは自動生成欄および[技能](Analysis-Skills)を参照。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | +2 |
| 知能 / INT | -2 |
| 賢さ / WIS | -2 |
| 器用 / DEX | +2 |
| 耐久 / CON | +2 |
| 魅力 / CHR | +0 |
| HPダイス / Hit die | 5 |
| 経験値倍率 / Exp factor | 100% |
| ペット維持除数 / Pet upkeep divisor | 3 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +20 | +10 |
| 魔道具 / Device | +18 | +7 |
| 魔防 / Save | +32 | +10 |
| 隠密 / Stealth | +1 | +0 |
| 探索 / Search | +16 | +0 |
| 知覚 / Perception | +10 | +0 |
| 打撃 / Melee | +60 | +22 |
| 射撃 / Shooting | +66 | +26 |

## 習熟度の上限

各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.txt`）。武器種ごとの内訳は次節「武器熟練度」を参照。

| 技能 / Skill | 上限ランク / Cap |
| --- | --- |
| 素手（マーシャルアーツ） / Martial arts | [初心者] |
| 二刀流 / Dual wielding | [初心者] |
| 乗馬 / Riding | [初心者] |
| 盾 / Shield | [初心者] |

## 武器熟練度

武器種ごとの初期ランクと到達できる上限ランク（`lib/edit/ClassSkillDefinitions.txt` の `W:` 定義）。ランクは [初心者] < [入門者] < [熟練者] < [エキスパート] < [達人]。

<details>
<summary>全 0 種の武器熟練度を表示</summary>

| 分類 / Category | 武器 / Weapon | 初期 / Initial | 上限 / Cap |
| --- | --- | --- | --- |

</details>

## 魔法・特殊能力

- 魔法種別 / Magic type: 魔法なし/None
- 詠唱能力値 / Spellcasting stat: 腕力/Strength
- 魔法領域は選択しません（固有の技術体系または魔法なし。詳細は上記「概要」を参照）。

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | 新参兵 / Rookie |
| Lv 6–10 | 兵士 / Soldier |
| Lv 11–15 | 傭兵 / Mercenary |
| Lv 16–20 | 古参兵 / Veteran |
| Lv 21–25 | 剣士 / Swordsman |
| Lv 26–30 | 闘士 / Champion |
| Lv 31–35 | 英雄 / Hero |
| Lv 36–40 | 男爵 / Baron |
| Lv 41–45 | 伯爵 / Duke |
| Lv 46–50 | 領主 / Lord |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 18:31 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
