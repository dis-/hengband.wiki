# 超能力者 / Mindcrafter

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

超能力者は魔法のかわりにその精神の力を使う唯一の職業です。この力は超能力者独特のもので、単に超感覚的なものから他人の精神を支配するものまで様々です。彼らの力はある種の訓練によって開発されるものなので、超能力者は力を使うのに呪文書を必要としません。使える力は単純にキャラクタのレベルによって決まります。超能力に必要な能力値は賢さです。

## 固有システム・特殊能力

超能力者は超能力を使う職業で、固有能力としてMP回復用の `明鏡止水` を持つ。

| 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---:|---:|---|---:|---|
| 明鏡止水 | 15 | 0 | WIS | 10% | 精神を集中してMPを少し回復する。回復量は `3 + Lv / 20`。 |

超能力は呪文書を必要とせず、使える力はキャラクターのレベルで決まる（領域魔法ではないため専用の呪文一覧ページは持たない）。

## 戦闘・装備上の特徴

超能力者は武器や射撃だけでなく、超能力を主要な行動手段として使う。`明鏡止水` はMPを直接回復するため、長期戦で能力使用を継続するための職業固有手段になる。

MP計算では超能力者用にレベルを直接参照する扱いがある。装備重量によるMPへの影響は [装備重量によるMPペナルティ](Analysis-ArmorManaPenalty) を参照。

戦闘技能の一般的な解析は [技能](Analysis-Skills) を参照。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | -1 |
| 知能 / INT | +0 |
| 賢さ / WIS | +3 |
| 器用 / DEX | -1 |
| 耐久 / CON | -1 |
| 魅力 / CHR | +2 |
| HPダイス / Hit die | 2 |
| 経験値倍率 / Exp factor | 100% |
| ペット維持除数 / Pet upkeep divisor | 3 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +30 | +10 |
| 魔道具 / Device | +33 | +11 |
| 魔防 / Save | +38 | +10 |
| 隠密 / Stealth | +3 | +0 |
| 探索 / Search | +22 | +0 |
| 知覚 / Perception | +16 | +0 |
| 打撃 / Melee | +50 | +14 |
| 射撃 / Shooting | +40 | +18 |

## 習熟度の上限

各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.txt`）。武器全般は全武器種のうち最も高く到達できるランク。

| 技能 / Skill | 上限ランク / Cap |
| --- | --- |
| 武器全般 / Weapons | [達人] |
| 素手（マーシャルアーツ） / Martial arts | [入門者] |
| 二刀流 / Dual wielding | [入門者] |
| 乗馬 / Riding | [入門者] |
| 盾 / Shield | [入門者] |

## 魔法・特殊能力

- 魔法種別 / Magic type: 魔法なし/None
- 詠唱能力値 / Spellcasting stat: 賢さ/Wisdom
- 魔法領域は選択しません（固有の技術体系または魔法なし。詳細は上記「概要」を参照）。

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | 練習生 / Trainee |
| Lv 6–10 | 見習い / Acolyte |
| Lv 11–15 | 熟練士 / Adept |
| Lv 16–20 | 熟達士 / Immaculate |
| Lv 21–25 | 黙想士 / Contemplator |
| Lv 26–30 | 心術士 / Mentalist |
| Lv 31–35 | サイキック / Psychic |
| Lv 36–40 | サイオニック / Psionicist |
| Lv 41–45 | 超能力者 / Esper |
| Lv 46–50 | 精神の支配者 / Mindmaster |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 15:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
