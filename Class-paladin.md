# パラディン / Paladin

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

パラディンは戦士とプリーストを合わせた職業です。パラディンはとてもよい戦士ですが、遠距離武器を扱うのは得意ではありません。パラディンには多くの能力が欠けています。隠密行動, 知覚, 探索, そして魔法道具使用が苦手ですが、その神との提携によって魔法防御はそこそこです。魔法に必要な能力値は賢さです。

## 固有システム・特殊能力

パラディンの `U` コマンド能力は第一領域の属性で分岐する。呪文の詳細は [クラス別魔法: パラディン](Class-Magic-paladin) を参照。

| 条件 | 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---:|---:|---:|---|---:|---|
| 第一領域が生命または破邪 | ホーリー・ランス | 30 | 30 | 賢さ | 30% | ダメージ レベル×3 の聖なる炎のビームを放つ。 |
| 第一領域が生命・破邪以外 | ヘル・ランス | 30 | 30 | 賢さ | 30% | ダメージ レベル×3 の地獄の業火のビームを放つ。 |

レベル40以上では職業能力として恐怖耐性を得る。

## 戦闘・装備上の特徴

戦士とプリーストを合わせた職業で、近接戦闘を主軸にしつつ祈りを使う。遠距離武器は得意ではない。

防具重量によるMPペナルティでは、武器重量の 1/5 を加味する。超過した場合のMP低下は `最大MP * 超過重量 / 1200` で、同じ呪文職の中では重装備への影響が比較的緩い。詳しくは [防具重量によるMPペナルティ](Analysis-ArmorManaPenalty) を参照。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | +3 |
| 知能 / INT | -3 |
| 賢さ / WIS | +1 |
| 器用 / DEX | +0 |
| 耐久 / CON | +2 |
| 魅力 / CHR | +2 |
| HPダイス / Hit die | 6 |
| 経験値倍率 / Exp factor | 70% |
| ペット維持除数 / Pet upkeep divisor | 4 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +20 | +7 |
| 魔道具 / Device | +24 | +10 |
| 魔防 / Save | +34 | +11 |
| 隠密 / Stealth | +1 | +0 |
| 探索 / Search | +12 | +0 |
| 知覚 / Perception | +2 | +0 |
| 打撃 / Melee | +68 | +21 |
| 射撃 / Shooting | +40 | +18 |

## 習熟度の上限

各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.txt`）。武器全般は全武器種のうち最も高く到達できるランク。

| 技能 / Skill | 上限ランク / Cap |
| --- | --- |
| 武器全般 / Weapons | [達人] |
| 素手（マーシャルアーツ） / Martial arts | [入門者] |
| 二刀流 / Dual wielding | [エキスパート] |
| 乗馬 / Riding | [エキスパート] |
| 盾 / Shield | [達人] |

## 魔法・特殊能力

- 魔法種別 / Magic type: 生命/Life
- 詠唱能力値 / Spellcasting stat: 賢さ/Wisdom
- 選択可能領域 / Realms: 暗黒/Death, 破邪/Crusade
- 習得可能な呪文の詳細は **[クラス別魔法: パラディン](Class-Magic-paladin)** を参照。

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | 勇士 / Gallant |
| Lv 6–10 | 衛士 / Keeper |
| Lv 11–15 | 保護者 / Protector |
| Lv 16–20 | 防衛者 / Defender |
| Lv 21–25 | 護衛者 / Warder |
| Lv 26–30 | 騎士 / Knight |
| Lv 31–35 | 重騎士 / Guardian |
| Lv 36–40 | 聖騎士 / Low Paladin |
| Lv 41–45 | 上級聖騎士 / High Paladin |
| Lv 46–50 | 聖騎士団長 / Paladin Lord |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 15:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
