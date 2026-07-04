# 剣術家 / Samurai

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

剣術家は戦士に次ぐ戦闘力があり、様々な技を使うことができます。彼らのMPはレベルに依存せず、賢さだけで決まり、気合いをためることにより、最大値を越えてMPを増やすことができます。しかし、戦士と同様、高レベルの魔法のアイテムは彼らの扱える範囲を越えており、罠の解除や探索の能力も高いとはいえません。必殺技の使用に必要な能力は賢さです。

## 固有システム・特殊能力

剣術家はMPを剣術の資源として扱う職業で、`気合いため` によりMPを増やし、上限をある程度超えて蓄えることができる。

| 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---:|---:|---|---:|---|
| 気合いため | 1 | 0 | WIS | 0% | 気合を溜めてMPを増やす。上限値をある程度超えられる。 |
| 型 | 25 | 0 | DEX | 0% | 型に構えて特殊な能力を得る。 |

剣術は `mind-samurai.cpp`、型は `stances-table.cpp` に定義される。剣術の技一覧への導線は [剣術 / Kendo](Spell-Kendo-Hissatsu) を参照。

## 戦闘・装備上の特徴

剣術家の戦闘は、通常攻撃に加えて剣術と型を使い分ける構造になっている。

型は居合、風塵、降鬼、無想が定義される。風塵は打撃回数を1減らす。降鬼はACを50下げる。無想はACを100増やす。

剣術の一部は攻撃時の倍率計算に関わり、対象の種別や耐性に応じて効果が変わる。詳細な技一覧は [剣術 / Kendo](Spell-Kendo-Hissatsu) に譲る。

MP計算や装備重量による魔法使用上の扱いは [装備重量によるMPペナルティ](Analysis-ArmorManaPenalty) を参照。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | +3 |
| 知能 / INT | -2 |
| 賢さ / WIS | +1 |
| 器用 / DEX | +2 |
| 耐久 / CON | +1 |
| 魅力 / CHR | +0 |
| HPダイス / Hit die | 6 |
| 経験値倍率 / Exp factor | 70% |
| ペット維持除数 / Pet upkeep divisor | 4 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +25 | +12 |
| 魔道具 / Device | +18 | +7 |
| 魔防 / Save | +32 | +10 |
| 隠密 / Stealth | +2 | +0 |
| 探索 / Search | +16 | +0 |
| 知覚 / Perception | +6 | +0 |
| 打撃 / Melee | +70 | +23 |
| 射撃 / Shooting | +40 | +18 |

## 習熟度の上限

各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.txt`）。武器全般は全武器種のうち最も高く到達できるランク。

| 技能 / Skill | 上限ランク / Cap |
| --- | --- |
| 武器全般 / Weapons | [達人] |
| 素手（マーシャルアーツ） / Martial arts | [入門者] |
| 二刀流 / Dual wielding | [達人] |
| 乗馬 / Riding | [熟練者] |
| 盾 / Shield | [初心者] |

## 魔法・特殊能力

- 魔法種別 / Magic type: 武芸(剣術)/Kendo
- 詠唱能力値 / Spellcasting stat: 賢さ/Wisdom
- 魔法領域は選択しません（固有の技術体系または魔法なし。詳細は上記「概要」を参照）。

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | 入門者 / Initiate |
| Lv 6–10 | 弟子 / Brother |
| Lv 11–15 | 直弟子 / Disciple |
| Lv 16–20 | 師範代 / Immaculate |
| Lv 21–25 | 師範 / Master |
| Lv 26–30 | 道場主 / Soft Master |
| Lv 31–35 | 名人 / Hard Master |
| Lv 36–40 | 大名人 / Flower Master |
| Lv 41–45 | 剣聖 / Dragon Master |
| Lv 46–50 | 剣神 / Grand Master |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 15:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
