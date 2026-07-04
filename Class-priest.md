# プリースト / Priest

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

プリーストは高貴な力を使うことに専念したキャラクタです。彼らは自身の神のためにダンジョンを探索し、もし宝を手にいれたなら、それは彼が信仰する宗教の栄光となります。プリーストは新しい祈りを神からの贈り物という形で受け取るため、どれを学ぶのか自分で選ぶことはできません。プリーストは魔法の道具の使い方をよく知っていますが、メイジほどうまくは使えません。刃のついた武器より鈍器を好み、祝福されていない刃のついた武器を装備すると不愉快な感覚に襲われ、戦闘能力が落ちてしまいます。魔法に必要な能力値は賢さです。

## 固有システム・特殊能力

プリーストは新しい祈りを神からの贈り物として受け取るため、覚える祈りを自分で選ぶことはできない。呪文の詳細は [クラス別魔法: プリースト](Class-Magic-priest) を参照。

職業の `U` コマンド能力は第一領域の属性で分岐する。

| 条件 | 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---:|---:|---:|---|---:|---|
| 第一領域が生命または破邪 | 武器祝福 | 35 | 70 | 賢さ | 50% | 武器を祝福する。抵抗されることがある。 |
| 第一領域が生命・破邪以外 | 召魂 | 42 | 40 | 賢さ | 35% | 視界内の全てのモンスターに威力 レベル×4 の効果を与え、ダメージ、恐怖、テレポートを試みる。 |

## 戦闘・装備上の特徴

祝福されていない刃のついた武器を嫌う。剣または竿状武器が祝福されていない場合、攻撃の命中とダメージにそれぞれ -2 の職業ペナルティを受ける。

呪文失敗率にも同じ「ふさわしくない装備」の影響があり、該当する手ごとに失敗率が +25 される。防具重量によるMPペナルティは装備重量のうち武器重量の 2/3 も加味し、超過分に対して `最大MP * 超過重量 / 800` を差し引く。詳しくは [防具重量によるMPペナルティ](Analysis-ArmorManaPenalty) を参照。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | -1 |
| 知能 / INT | -3 |
| 賢さ / WIS | +3 |
| 器用 / DEX | -1 |
| 耐久 / CON | +0 |
| 魅力 / CHR | +2 |
| HPダイス / Hit die | 2 |
| 経験値倍率 / Exp factor | 100% |
| ペット維持除数 / Pet upkeep divisor | 3 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +25 | +7 |
| 魔道具 / Device | +35 | +11 |
| 魔防 / Save | +40 | +12 |
| 隠密 / Stealth | +2 | +0 |
| 探索 / Search | +16 | +0 |
| 知覚 / Perception | +8 | +0 |
| 打撃 / Melee | +48 | +13 |
| 射撃 / Shooting | +35 | +11 |

## 習熟度の上限

各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.txt`）。武器全般は全武器種のうち最も高く到達できるランク。

| 技能 / Skill | 上限ランク / Cap |
| --- | --- |
| 武器全般 / Weapons | [達人] |
| 素手（マーシャルアーツ） / Martial arts | [入門者] |
| 二刀流 / Dual wielding | [入門者] |
| 乗馬 / Riding | [入門者] |
| 盾 / Shield | [熟練者] |

## 魔法・特殊能力

- 魔法種別 / Magic type: 生命/Life
- 詠唱能力値 / Spellcasting stat: 賢さ/Wisdom
- 選択可能領域 / Realms: 生命/Life, 仙術/Sorcery, 自然/Nature, カオス/Chaos, 暗黒/Death, トランプ/Trump, 秘術/Arcane, 匠/Craft, 悪魔/Daemon, 破邪/Crusade
- 習得可能な呪文の詳細は **[クラス別魔法: プリースト](Class-Magic-priest)** を参照。

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | 信者 / Believer |
| Lv 6–10 | 侍僧 / Acolyte |
| Lv 11–15 | 熟練僧 / Adept |
| Lv 16–20 | 聖職者 / Curate |
| Lv 21–25 | 伝道師 / Canon |
| Lv 26–30 | 牧師 / Priest |
| Lv 31–35 | 聖人 / High Priest |
| Lv 36–40 | 祭司 / Cardinal |
| Lv 41–45 | 祭司長 / Inquisitor |
| Lv 46–50 | 教皇 / Pope |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 15:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
