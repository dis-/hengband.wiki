# ハイ=メイジ / High-Mage

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

ハイメイジは一つの領域に特化し、その領域を通常のメイジよりはるかに深く学んだメイジです。１つの領域に特化したおかげで、彼らは自らが選択した領域の呪文を唱える際の消費ＭＰ、最低レベル、失敗率で相当な恩恵を受けます。しかし、生命の領域ではプリーストほどうまくはなれないことには注意すべきです。魔法に必要な能力値は知能です。

## 固有システム・特殊能力

ハイ=メイジの呪文の詳細は [クラス別魔法: ハイ=メイジ](Class-Magic-high-mage) を参照する。レイシャル特殊能力は、選択している領域が呪術かどうかで変わる。

呪術以外の領域では、レベル25から「魔力食い」を使える。消費は1、判定能力値はINT、失敗率は25%。魔法道具から魔力を吸収してMPを回復し、POWERは `Lv * 2` で計算される。

呪術領域では、レベル1から「詠唱をやめる」を使える。消費は0、判定能力値はINT、失敗率は0%。呪術の詠唱を全てやめる。

| 条件 | 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---|---:|---:|---|---:|---|
| 呪術以外 | 魔力食い | 25 | 1 | INT | 25% | 魔法道具から魔力を吸収してMPを回復する。POWERは `Lv * 2`。 |
| 呪術 | 詠唱をやめる | 1 | 0 | INT | 0% | 呪術の詠唱を全てやめる。 |

## 戦闘・装備上の特徴

ハイ=メイジ固有の差分は、通常の打撃処理ではなく魔法運用とレイシャル特殊能力の分岐にある。呪術を選んだ場合は「詠唱をやめる」が継続中の呪術の停止手段になり、呪術以外では「魔力食い」によって魔法道具をMP回復資源として使える。

装備重量によるMPへの影響は職業別の固有能力ではないため、詳細は [鎧によるMPペナルティ](Analysis-ArmorManaPenalty) を参照する。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | -4 |
| 知能 / INT | +4 |
| 賢さ / WIS | +0 |
| 器用 / DEX | +0 |
| 耐久 / CON | -2 |
| 魅力 / CHR | +1 |
| HPダイス / Hit die | 0 |
| 経験値倍率 / Exp factor | 100% |
| ペット維持除数 / Pet upkeep divisor | 2 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +30 | +7 |
| 魔道具 / Device | +40 | +15 |
| 魔防 / Save | +38 | +11 |
| 隠密 / Stealth | +3 | +0 |
| 探索 / Search | +16 | +0 |
| 知覚 / Perception | +20 | +0 |
| 打撃 / Melee | +34 | +6 |
| 射撃 / Shooting | +20 | +7 |

## 習熟度の上限

各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.txt`）。武器全般は全武器種のうち最も高く到達できるランク。

| 技能 / Skill | 上限ランク / Cap |
| --- | --- |
| 武器全般 / Weapons | [達人] |
| 素手（マーシャルアーツ） / Martial arts | [入門者] |
| 二刀流 / Dual wielding | [初心者] |
| 乗馬 / Riding | [初心者] |
| 盾 / Shield | [初心者] |

## 魔法・特殊能力

- 魔法種別 / Magic type: 仙術/Sorcery
- 詠唱能力値 / Spellcasting stat: 知能/Intelligence
- 選択可能領域 / Realms: 生命/Life, 仙術/Sorcery, 自然/Nature, カオス/Chaos, 暗黒/Death, トランプ/Trump, 秘術/Arcane, 匠/Craft, 悪魔/Daemon, 破邪/Crusade
- 習得可能な呪文の詳細は **[クラス別魔法: ハイ=メイジ](Class-Magic-high-mage)** を参照。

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
> 生成 / Generated: 2026-07-04 15:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
