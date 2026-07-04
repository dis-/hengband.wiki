# ものまね師 / Imitator

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

ものまね師は戦闘力はそこそこありますが、自分から特殊な能力を使うことは全くできません。しかし、自分の目の前にいる相手が特殊能力を使った場合、その能力と全く同じ能力をそっくりそのまま使うことができます。ものまねに必要な能力は基本的に器用さですが、まねる特殊能力に関係ある他の能力も必要です。

## 固有システム・特殊能力

ものまね師は、ものまねコマンドで扱う行動を主軸にする職業である。固有能力「倍返し」は、ものまねの威力を倍にする。

| 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---:|---:|---|---:|---|
| 倍返し | 30 | 100 | DEX | 30% | ものまねの威力を倍にする。 |

## 戦闘・装備上の特徴

このページでは能力値補正・技能補正・習熟度上限・称号・魔法種別は扱わない。

ものまね師の戦闘上の特徴は、職業固有のものまね処理と「倍返し」の組み合わせにある。「倍返し」は消費が大きく、最低Lv30から使えるため、通常のものまねとは別枠の強化手段として扱う。

命中・技能などの一般的な比較は [技能](Analysis-Skills) を参照。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | +0 |
| 知能 / INT | +1 |
| 賢さ / WIS | -1 |
| 器用 / DEX | +2 |
| 耐久 / CON | +0 |
| 魅力 / CHR | +1 |
| HPダイス / Hit die | 5 |
| 経験値倍率 / Exp factor | 70% |
| ペット維持除数 / Pet upkeep divisor | 4 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +25 | +7 |
| 魔道具 / Device | +30 | +10 |
| 魔防 / Save | +36 | +10 |
| 隠密 / Stealth | +2 | +0 |
| 探索 / Search | +18 | +0 |
| 知覚 / Perception | +16 | +0 |
| 打撃 / Melee | +60 | +18 |
| 射撃 / Shooting | +50 | +20 |

## 習熟度の上限

各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.txt`）。武器全般は全武器種のうち最も高く到達できるランク。

| 技能 / Skill | 上限ランク / Cap |
| --- | --- |
| 武器全般 / Weapons | [達人] |
| 素手（マーシャルアーツ） / Martial arts | [エキスパート] |
| 二刀流 / Dual wielding | [エキスパート] |
| 乗馬 / Riding | [熟練者] |
| 盾 / Shield | [入門者] |

## 魔法・特殊能力

- 魔法種別 / Magic type: 魔法なし/None
- 詠唱能力値 / Spellcasting stat: 腕力/Strength
- 魔法領域は選択しません（固有の技術体系または魔法なし。詳細は上記「概要」を参照）。

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | これから / Yet |
| Lv 6–10 | いまいち / Lacks |
| Lv 11–15 | まだまだ / Still more |
| Lv 16–20 | ぼちぼち / So so |
| Lv 21–25 | そこそこ / All right |
| Lv 26–30 | まあまあ / Not bad |
| Lv 31–35 | なかなか / Considerable |
| Lv 36–40 | いけいけ / Go go |
| Lv 41–45 | そうとう / Sizable |
| Lv 46–50 | えらい / Great man |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 15:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
