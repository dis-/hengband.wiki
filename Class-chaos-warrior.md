# 混沌の戦士 / Chaos-Warrior

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

混沌の戦士は恐るべきカオスの魔王の使いとして恐れられる存在です。混沌の戦士はパトロンとなる悪魔を持ち、レベルが上がる度に報酬を得ることがあります。彼は治療してくれたり、こちらを変化させたり、能力値を上げてくれるかもしれませんし、回りに怪物達を出現させたり、能力値や装備を奪うかも知れません。もしくは単にこちらを無視するだけかもしれません。カオスの魔王は無秩序で予測のつかない存在です。報酬の種類はパトロンとなる悪魔と偶然に依存します（違う悪魔は異なる報酬を与えます）。魔法に必要な能力値は知能です。

## 固有システム・特殊能力

混沌の戦士はパトロンとなる悪魔を持ち、レベルが上がる度に報酬を得ることがある。報酬は治療、変化、能力値上昇、怪物の出現、能力値や装備への被害、無視などを含み、種類はパトロンと偶然に依存する。詳細は [カオスパトロンからの報酬](Analysis-ChaosPatron) を参照。

```
Uコマンド: 幻惑の光
最低Lv: 40
消費: 50
能力値: 知能
失敗率: 25%
効果: 周辺のモンスターを威力 レベル×4 で減速・朦朧・混乱・恐怖・睡眠させようとする。抵抗されると無効。
```

レベル30以上でカオス耐性、レベル40以上で恐怖耐性を得る。

## 戦闘・装備上の特徴

戦闘能力を持つ魔法職で、呪文の詳細は [クラス別魔法: 混沌の戦士](Class-Magic-chaos-warrior) を参照。

防具重量によるMPペナルティでは、武器重量の 1/5 を加味する。超過した場合のMP低下は `最大MP * 超過重量 / 1200`。詳しくは [防具重量によるMPペナルティ](Analysis-ArmorManaPenalty) を参照。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | +2 |
| 知能 / INT | +1 |
| 賢さ / WIS | -1 |
| 器用 / DEX | +0 |
| 耐久 / CON | +2 |
| 魅力 / CHR | -2 |
| HPダイス / Hit die | 6 |
| 経験値倍率 / Exp factor | 70% |
| ペット維持除数 / Pet upkeep divisor | 4 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +20 | +7 |
| 魔道具 / Device | +25 | +11 |
| 魔防 / Save | +34 | +10 |
| 隠密 / Stealth | +1 | +0 |
| 探索 / Search | +14 | +0 |
| 知覚 / Perception | +12 | +0 |
| 打撃 / Melee | +65 | +20 |
| 射撃 / Shooting | +40 | +17 |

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

- 魔法種別 / Magic type: 仙術/Sorcery
- 詠唱能力値 / Spellcasting stat: 知能/Intelligence
- 選択可能領域 / Realms: カオス/Chaos, 悪魔/Daemon
- 習得可能な呪文の詳細は **[クラス別魔法: 混沌の戦士](Class-Magic-chaos-warrior)** を参照。

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | 新参兵 / Rookie |
| Lv 6–10 | 兵士 / Soldier |
| Lv 11–15 | 傭兵 / Mercenary |
| Lv 16–20 | 古参兵 / Veteran |
| Lv 21–25 | 剣士 / Swordsman |
| Lv 26–30 | 闘士 / Champion |
| Lv 31–35 | 混沌の英雄 / Chaos Hero |
| Lv 36–40 | 混沌の男爵 / Chaos Baron |
| Lv 41–45 | 混沌の公爵 / Chaos Duke |
| Lv 46–50 | 混沌の王者 / Chaos Lord |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 15:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
