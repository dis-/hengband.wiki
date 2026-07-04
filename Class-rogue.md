# 盗賊 / Rogue

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

盗賊はその狡猾さで生き抜くことを好むキャラクタですが、肝心なときには戦闘で道を切り開くことができます、盗賊は罠やドアを見つける能力に優れ、罠の解除や鍵開けに熟達しています。盗賊は高い隠密行動を持ち、たくさんのモンスターの群れのそばを起こすことなく通り抜けたり、忍び寄って先制攻撃することができます。魔法に必要な能力値は知能です。

## 固有システム・特殊能力

盗賊の呪文の詳細は [クラス別魔法: 盗賊](Class-Magic-rogue) を参照する。

レベル8からレイシャル特殊能力として「ヒット＆アウェイ」を使える。消費は12、判定能力値はDEX、失敗率は14%。対象のモンスターを攻撃したあと、距離30の短距離テレポートを行う。

| 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---:|---:|---|---:|---|
| ヒット＆アウェイ | 8 | 12 | DEX | 14% | 対象のモンスターを攻撃したあと短距離テレポートする。距離は30。 |

## 戦闘・装備上の特徴

盗賊の固有能力は、近接攻撃そのものの威力を増やすのではなく、攻撃後の位置取りを変える。「ヒット＆アウェイ」は攻撃と離脱を同じ能力で扱うため、隣接状態を維持したくない相手への戦闘手段になる。

技能や装備による一般的な判定は職業ページの自動生成項目と [技能](Analysis-Skills) を参照する。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | +2 |
| 知能 / INT | +1 |
| 賢さ / WIS | -2 |
| 器用 / DEX | +3 |
| 耐久 / CON | +1 |
| 魅力 / CHR | -1 |
| HPダイス / Hit die | 6 |
| 経験値倍率 / Exp factor | 40% |
| ペット維持除数 / Pet upkeep divisor | 3 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +45 | +15 |
| 魔道具 / Device | +37 | +12 |
| 魔防 / Save | +36 | +10 |
| 隠密 / Stealth | +5 | +0 |
| 探索 / Search | +32 | +0 |
| 知覚 / Perception | +24 | +0 |
| 打撃 / Melee | +60 | +21 |
| 射撃 / Shooting | +66 | +18 |

## 習熟度の上限

各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.txt`）。武器全般は全武器種のうち最も高く到達できるランク。

| 技能 / Skill | 上限ランク / Cap |
| --- | --- |
| 武器全般 / Weapons | [達人] |
| 素手（マーシャルアーツ） / Martial arts | [達人] |
| 二刀流 / Dual wielding | [達人] |
| 乗馬 / Riding | [熟練者] |
| 盾 / Shield | [熟練者] |

## 魔法・特殊能力

- 魔法種別 / Magic type: 仙術/Sorcery
- 詠唱能力値 / Spellcasting stat: 知能/Intelligence
- 選択可能領域 / Realms: 仙術/Sorcery, 暗黒/Death, トランプ/Trump, 秘術/Arcane, 匠/Craft
- 習得可能な呪文の詳細は **[クラス別魔法: 盗賊](Class-Magic-rogue)** を参照。

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | すり / Cutpurse |
| Lv 6–10 | 追いはぎ / Robber |
| Lv 11–15 | 夜盗 / Burglar |
| Lv 16–20 | こそ泥 / Filcher |
| Lv 21–25 | ペテン師 / Sharper |
| Lv 26–30 | ロウシーフ / Low Thief |
| Lv 31–35 | ハイシーフ / High Thief |
| Lv 36–40 | マスター / Master Thief |
| Lv 41–45 | アサシン / Assassin |
| Lv 46–50 | 頭領 / Guildmaster |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 15:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
