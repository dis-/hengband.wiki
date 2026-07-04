# 観光客 / Tourist

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

観光客は観光のためにこの世界にやってきました。戦闘力が低く、強力な呪文を使うこともできないため、最も生きぬいていくのが厳しい職業と言えます。魔法に必要な能力値は知能です。

## 固有システム・特殊能力

観光客は、写真撮影と真・鑑定を固有能力として持つ。

| 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---:|---:|---|---:|---|
| 写真撮影 | 1 | 0 | DEX | - | モンスターの写真を撮る。 |
| 真・鑑定 | 25 | 20 | INT | 20% | ＊鑑定＊を行う。 |

## 戦闘・装備上の特徴

このページでは能力値補正・技能補正・習熟度上限・称号・魔法種別は扱わない。

観光客の固有性は、Lv1から使える「写真撮影」と、Lv25から使える「真・鑑定」にある。「写真撮影」はモンスターを対象にした職業固有行動で、「真・鑑定」は通常の鑑定より深い識別を行う。

技能面の一般的な比較は [技能](Analysis-Skills) を参照。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | -1 |
| 知能 / INT | -1 |
| 賢さ / WIS | -1 |
| 器用 / DEX | -1 |
| 耐久 / CON | -1 |
| 魅力 / CHR | -1 |
| HPダイス / Hit die | 0 |
| 経験値倍率 / Exp factor | 100% |
| ペット維持除数 / Pet upkeep divisor | 3 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +15 | +5 |
| 魔道具 / Device | +18 | +7 |
| 魔防 / Save | +28 | +9 |
| 隠密 / Stealth | +1 | +0 |
| 探索 / Search | +12 | +0 |
| 知覚 / Perception | +2 | +0 |
| 打撃 / Melee | +40 | +11 |
| 射撃 / Shooting | +20 | +11 |

## 習熟度の上限

各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.txt`）。武器全般は全武器種のうち最も高く到達できるランク。

| 技能 / Skill | 上限ランク / Cap |
| --- | --- |
| 武器全般 / Weapons | [達人] |
| 素手（マーシャルアーツ） / Martial arts | [達人] |
| 二刀流 / Dual wielding | [達人] |
| 乗馬 / Riding | [エキスパート] |
| 盾 / Shield | [達人] |

## 魔法・特殊能力

- 魔法種別 / Magic type: 仙術/Sorcery
- 詠唱能力値 / Spellcasting stat: 知能/Intelligence
- 選択可能領域 / Realms: 秘術/Arcane
- 習得可能な呪文の詳細は **[クラス別魔法: 観光客](Class-Magic-tourist)** を参照。

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | プー太郎 / Rambler |
| Lv 6–10 | 観光客 / Sightseer |
| Lv 11–15 | 周遊旅行者 / Excursionist |
| Lv 16–20 | 遍歴者 / Peregrinator |
| Lv 21–25 | 旅行者 / Traveler |
| Lv 26–30 | 放浪者 / Journeyer |
| Lv 31–35 | 航海者 / Voyager |
| Lv 36–40 | 探検家 / Explorer |
| Lv 41–45 | 冒険家 / Adventurer |
| Lv 46–50 | スペランカー / Spelunker |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 15:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
