# 青魔道師 / Blue-Mage

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

青魔道師は優れた魔法使いであり、その機知によって生き延びなければなりません。メイジ等の他の魔法使いとの違いは魔法の覚え方で、青魔道師はモンスターの魔法の効果を受けることでその魔法を覚えます。覚えるためには「ラーニング」の状態になっていないといけません。魔法に必要な能力は知能です。

## 固有システム・特殊能力

青魔道師は、青魔法を学習して扱う職業である。青魔法はモンスターが使う魔法に対応しており、各呪文の威力の考え方は [モンスターの攻撃魔法](Analysis-MonsterSpells) が参考になる。

`U`コマンドのレイシャル特殊能力として、青魔法の学習状態を切り替える「ラーニング」を持つ。

| 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---:|---:|---|---:|---|
| ラーニング | 1 | 0 | INT | - | 青魔法の学習開始/終了。学習中はMPを消費する。 |

## 戦闘・装備上の特徴

このページでは能力値補正・技能補正・習熟度上限・称号・魔法種別は扱わない。

青魔道師の固有性は、「ラーニング」で学習状態に入り、青魔法を覚える点にある。学習中はMPを消費するため、魔法の習得とMP管理が同じサブシステムに結び付いている。習得できる青魔法はモンスターの攻撃魔法に対応する（→ [モンスターの攻撃魔法](Analysis-MonsterSpells)）。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | -4 |
| 知能 / INT | +4 |
| 賢さ / WIS | -1 |
| 器用 / DEX | +1 |
| 耐久 / CON | -2 |
| 魅力 / CHR | -1 |
| HPダイス / Hit die | 2 |
| 経験値倍率 / Exp factor | 100% |
| ペット維持除数 / Pet upkeep divisor | 2 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +30 | +7 |
| 魔道具 / Device | +40 | +16 |
| 魔防 / Save | +36 | +11 |
| 隠密 / Stealth | +3 | +0 |
| 探索 / Search | +20 | +0 |
| 知覚 / Perception | +16 | +0 |
| 打撃 / Melee | +40 | +6 |
| 射撃 / Shooting | +25 | +7 |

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
- 詠唱能力値 / Spellcasting stat: 知能/Intelligence
- 魔法領域は選択しません（固有の技術体系または魔法なし。詳細は上記「概要」を参照）。

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | 練習生 / Apprentice |
| Lv 6–10 | 奇術師 / Trickster |
| Lv 11–15 | 幻術師 / Illusionist |
| Lv 16–20 | 呪術師 / Spellbinder |
| Lv 21–25 | 召霊師 / Evoker |
| Lv 26–30 | 召魔師 / Conjurer |
| Lv 31–35 | 魔術師 / Warlock |
| Lv 36–40 | 魔道師 / Sorcerer |
| Lv 41–45 | イプシシマス / Ipsissimus |
| Lv 46–50 | 大魔道師 / Archmage |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 18:31 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
