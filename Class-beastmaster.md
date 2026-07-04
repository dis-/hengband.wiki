# 魔獣使い / BeastMaster

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

魔獣使いは変愚蛮怒世界のダンジョンに住む生物と心を通い合わせられます。彼らは最もうまくモンスターを乗りこなすことができ、召喚したり手なづけたりしたモンスターを自分の手足のように使います。魔法に必要な能力は魅力です。

## 固有システム・特殊能力

魔獣使いは、生物をペット化する固有能力を持つ。対象単体を扱う「生物支配」と、視界内を対象にする「真・生物支配」がある。

| 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---:|---:|---|---:|---|
| 生物支配 | 1 | (Lv+3)/4 | CHR | 10% | 1体をペット化する。POWER=Lv。 |
| 真・生物支配 | 30 | (Lv+20)/2 | CHR | 10% | 視界内をペット化する。 |

## 戦闘・装備上の特徴

このページでは能力値補正・技能補正・習熟度上限・称号・魔法種別は扱わない。

魔獣使いの固有性は、戦闘中または探索中にモンスターを支配してペット化できる点にある。「生物支配」はLv1から使える単体能力で、「真・生物支配」はLv30から使える視界内向けの能力である。

技能面の一般的な比較は [技能](Analysis-Skills) を参照。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | +1 |
| 知能 / INT | -1 |
| 賢さ / WIS | -1 |
| 器用 / DEX | +1 |
| 耐久 / CON | +0 |
| 魅力 / CHR | +2 |
| HPダイス / Hit die | 3 |
| 経験値倍率 / Exp factor | 70% |
| ペット維持除数 / Pet upkeep divisor | 3 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +20 | +7 |
| 魔道具 / Device | +25 | +10 |
| 魔防 / Save | +32 | +10 |
| 隠密 / Stealth | +2 | +0 |
| 探索 / Search | +18 | +0 |
| 知覚 / Perception | +16 | +0 |
| 打撃 / Melee | +52 | +14 |
| 射撃 / Shooting | +63 | +25 |

## 習熟度の上限

各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.txt`）。武器全般は全武器種のうち最も高く到達できるランク。

| 技能 / Skill | 上限ランク / Cap |
| --- | --- |
| 武器全般 / Weapons | [達人] |
| 素手（マーシャルアーツ） / Martial arts | [熟練者] |
| 二刀流 / Dual wielding | [熟練者] |
| 乗馬 / Riding | [達人] |
| 盾 / Shield | [入門者] |

## 魔法・特殊能力

- 魔法種別 / Magic type: 仙術/Sorcery
- 詠唱能力値 / Spellcasting stat: 魅力/Charisma
- 選択可能領域 / Realms: トランプ/Trump
- 習得可能な呪文の詳細は **[クラス別魔法: 魔獣使い](Class-Magic-beastmaster)** を参照。

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | イモリ使い / Newt Master |
| Lv 6–10 | ヘビ使い / Snake Master |
| Lv 11–15 | クモ使い / Spider Master |
| Lv 16–20 | 狼使い / Wolf Master |
| Lv 21–25 | トラ使い / Tiger Master |
| Lv 26–30 | 甲虫使い / Beetle Master |
| Lv 31–35 | ヒドラ使い / Hydra Master |
| Lv 36–40 | ハウンド使い / Hound Master |
| Lv 41–45 | ムーマク使い / Mumak Master |
| Lv 46–50 | ドラゴン使い / Dragon Master |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 15:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
