# 魔法戦士 / Warrior-Mage

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

魔法戦士はその名称が意味する通りの職業であり、戦士とメイジの資質をあわせ持ちます。彼らの同業者であるレンジャーが自然の魔法と生き抜くためのスキルに特化している一方、本当の魔法剣士はどちらの世界でも一番になろうとしています。戦士としては普通のメイジとは比べ物にならないほど優れています。しかし、実際には魔法でも戦闘でも専門の職業には及ばず、戦士とメイジの中間に位置するような職業です。魔法に必要な能力値は知能です。

## 固有システム・特殊能力

魔法戦士は戦士とメイジの資質をあわせ持つ職業。呪文の詳細は [クラス別魔法: 魔法戦士](Class-Magic-warrior-mage) を参照。

| 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---:|---:|---|---:|---|
| 変換: ＨＰ→ＭＰ | 25 | 0 | 知能 | 10% | レベル分のHPを失い、その実際の損失量の 1/5 だけMPを回復する。MPは最大MPを超えない。 |
| 変換: ＭＰ→ＨＰ | 25 | 0 | 知能 | 10% | MPが `レベル/5` 以上あればそれを消費し、HPをレベル分回復する。 |

## 戦闘・装備上の特徴

通常のメイジより戦闘に優れるが、戦闘でも魔法でも専門職には及ばない中間型の職業として定義されている。

防具重量によるMPペナルティでは、武器重量の 1/3 を加味する。超過した場合のMP低下は `最大MP * 超過重量 / 1200`。詳しくは [防具重量によるMPペナルティ](Analysis-ArmorManaPenalty) を参照。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | +2 |
| 知能 / INT | +2 |
| 賢さ / WIS | +0 |
| 器用 / DEX | +1 |
| 耐久 / CON | +0 |
| 魅力 / CHR | +1 |
| HPダイス / Hit die | 4 |
| 経験値倍率 / Exp factor | 70% |
| ペット維持除数 / Pet upkeep divisor | 3 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +30 | +7 |
| 魔道具 / Device | +35 | +10 |
| 魔防 / Save | +36 | +10 |
| 隠密 / Stealth | +2 | +0 |
| 探索 / Search | +18 | +0 |
| 知覚 / Perception | +16 | +0 |
| 打撃 / Melee | +50 | +15 |
| 射撃 / Shooting | +25 | +11 |

## 習熟度の上限

各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.txt`）。武器全般は全武器種のうち最も高く到達できるランク。

| 技能 / Skill | 上限ランク / Cap |
| --- | --- |
| 武器全般 / Weapons | [達人] |
| 素手（マーシャルアーツ） / Martial arts | [入門者] |
| 二刀流 / Dual wielding | [熟練者] |
| 乗馬 / Riding | [熟練者] |
| 盾 / Shield | [エキスパート] |

## 魔法・特殊能力

- 魔法種別 / Magic type: 仙術/Sorcery
- 詠唱能力値 / Spellcasting stat: 知能/Intelligence
- 選択可能領域 / Realms: 生命/Life, 仙術/Sorcery, 自然/Nature, カオス/Chaos, 暗黒/Death, トランプ/Trump, 秘術/Arcane, 匠/Craft, 悪魔/Daemon, 破邪/Crusade
- 習得可能な呪文の詳細は **[クラス別魔法: 魔法戦士](Class-Magic-warrior-mage)** を参照。

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | 見習い / Novice |
| Lv 6–10 | 徒弟 / Apprentice |
| Lv 11–15 | 一人前 / Journeyman |
| Lv 16–20 | 古参兵 / Veteran |
| Lv 21–25 | 魔術兵士 / Enchanter |
| Lv 26–30 | 魔術闘士 / Champion |
| Lv 31–35 | 魔術の英雄 / Mage-Hero |
| Lv 36–40 | 魔男爵 / Baron Mage |
| Lv 41–45 | 戦闘魔術士 / Battlemage |
| Lv 46–50 | 知識の守護者 / Wizard Lord |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 15:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
