# 魔道具術師 / Magic-Eater

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

魔道具術師は杖、魔法棒、ロッドといった魔法のアイテムから魔力を取り込むことによって魔法を使います。魔法のアイテムを発見することが他の職業よりもはるかに重要になります。戦闘力は高くはないですが、そこそこの強さがあります。魔法に必要な能力は知能です。

## 固有システム・特殊能力

魔道具術師は、魔法道具を取り込んで魔力として扱う職業である。取り込んだ魔法道具は取り出せない。

| 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---:|---:|---|---:|---|
| 魔力の取り込み | 1 | 0 | INT | - | 魔法道具を取り込み魔力にする。取り出せない。 |
| 強力発動 | 10 | 10+(Lv-10)/2 | INT | - | 取り込んだ道具を威力を高めて発動する。 |

## 戦闘・装備上の特徴

このページでは能力値補正・技能補正・習熟度上限・称号・魔法種別は扱わない。

魔道具術師の戦闘上の特徴は、手持ちの魔法道具を消費物として使うだけでなく、「魔力の取り込み」によって職業固有のリソースへ変換し、「強力発動」で威力を高めて発動できる点にある。

取り込んだ魔法道具は取り出せないため、通常のアイテム運用とは別の判断が必要になる。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | -1 |
| 知能 / INT | +2 |
| 賢さ / WIS | +1 |
| 器用 / DEX | +2 |
| 耐久 / CON | -2 |
| 魅力 / CHR | +1 |
| HPダイス / Hit die | 3 |
| 経験値倍率 / Exp factor | 100% |
| ペット維持除数 / Pet upkeep divisor | 3 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +25 | +7 |
| 魔道具 / Device | +42 | +16 |
| 魔防 / Save | +36 | +10 |
| 隠密 / Stealth | +2 | +0 |
| 探索 / Search | +20 | +0 |
| 知覚 / Perception | +16 | +0 |
| 打撃 / Melee | +48 | +13 |
| 射撃 / Shooting | +35 | +11 |

## 習熟度の上限

各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.txt`）。武器全般は全武器種のうち最も高く到達できるランク。

| 技能 / Skill | 上限ランク / Cap |
| --- | --- |
| 武器全般 / Weapons | [達人] |
| 素手（マーシャルアーツ） / Martial arts | [入門者] |
| 二刀流 / Dual wielding | [入門者] |
| 乗馬 / Riding | [初心者] |
| 盾 / Shield | [初心者] |

## 魔法・特殊能力

- 魔法種別 / Magic type: 魔法なし/None
- 詠唱能力値 / Spellcasting stat: 知能/Intelligence
- 魔法領域は選択しません（固有の技術体系または魔法なし。詳細は上記「概要」を参照）。

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | 無知なる者 / Apprentice |
| Lv 6–10 | 入門者 / Beginner |
| Lv 11–15 | 奇術師 / Jagguler |
| Lv 16–20 | 秘術師 / Skilled |
| Lv 21–25 | 秘術師 / Conjurer |
| Lv 26–30 | 熟練者 / Magician |
| Lv 31–35 | 達人 / Master |
| Lv 36–40 | 達人 / Master |
| Lv 41–45 | 魔道師 / Wizard |
| Lv 46–50 | 全てを知る者 / Almighty |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 15:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
