# レンジャー / Ranger

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

レンジャーは戦士とメイジを合わせたような職業で、身の回りの自然と特別な関係を作り上げています。彼はより戦士であり、弓のような遠距離武器を巧く使える職業です。レンジャーはよい隠密行動、よい知覚、よい探索、よい魔法防御を持ち、魔法の道具の使用にも長けています。魔法に必要な能力値は知能です。

## 固有システム・特殊能力

レンジャーは自然界と特別な関係を持つ職業で、呪文の詳細は [クラス別魔法: レンジャー](Class-Magic-ranger) を参照。

```
Uコマンド: モンスター調査
最低Lv: 15
消費: 20
能力値: 知能
失敗率: 12%
効果: モンスターの属性、残り体力、最大体力、スピード、正体を知る。
```

## 戦闘・装備上の特徴

弓のような遠距離武器を巧く使える職業として扱われる。矢を射る場合、射撃回数計算に `レベル×4` のレンジャー専用加算が入る。

開始装備にもショート・ボウと通常の矢が追加される。

防具重量によるMPペナルティでは、武器重量の 1/3 を加味する。超過した場合のMP低下は `最大MP * 超過重量 / 1000`。詳しくは [防具重量によるMPペナルティ](Analysis-ArmorManaPenalty) を参照。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | +2 |
| 知能 / INT | +2 |
| 賢さ / WIS | +0 |
| 器用 / DEX | +1 |
| 耐久 / CON | +1 |
| 魅力 / CHR | +1 |
| HPダイス / Hit die | 4 |
| 経験値倍率 / Exp factor | 70% |
| ペット維持除数 / Pet upkeep divisor | 4 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +30 | +8 |
| 魔道具 / Device | +37 | +11 |
| 魔防 / Save | +36 | +10 |
| 隠密 / Stealth | +3 | +0 |
| 探索 / Search | +24 | +0 |
| 知覚 / Perception | +16 | +0 |
| 打撃 / Melee | +56 | +18 |
| 射撃 / Shooting | +72 | +28 |

## 習熟度の上限

各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.txt`）。武器全般は全武器種のうち最も高く到達できるランク。

| 技能 / Skill | 上限ランク / Cap |
| --- | --- |
| 武器全般 / Weapons | [達人] |
| 素手（マーシャルアーツ） / Martial arts | [熟練者] |
| 二刀流 / Dual wielding | [熟練者] |
| 乗馬 / Riding | [エキスパート] |
| 盾 / Shield | [初心者] |

## 魔法・特殊能力

- 魔法種別 / Magic type: 仙術/Sorcery
- 詠唱能力値 / Spellcasting stat: 知能/Intelligence
- 選択可能領域 / Realms: 仙術/Sorcery, 自然/Nature, カオス/Chaos, 暗黒/Death, トランプ/Trump, 秘術/Arcane, 悪魔/Daemon
- 習得可能な呪文の詳細は **[クラス別魔法: レンジャー](Class-Magic-ranger)** を参照。

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | 使い走り / Runner |
| Lv 6–10 | 馳夫 / Strider |
| Lv 11–15 | 斥候 / Scout |
| Lv 16–20 | 狩人 / Courser |
| Lv 21–25 | 追跡者 / Tracker |
| Lv 26–30 | 先導者 / Guide |
| Lv 31–35 | 探険者 / Pathfinder |
| Lv 36–40 | 野伏 / Low Ranger |
| Lv 41–45 | 野伏頭 / High Ranger |
| Lv 46–50 | 野伏の総領 / Ranger Lord |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 15:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
