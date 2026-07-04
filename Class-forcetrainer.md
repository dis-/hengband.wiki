# 練気術師 / ForceTrainer

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

練気術師は「気」を使う達人です。修行僧と同様、武器や防具を持たずに戦うことを好み、武器・防具なしでより強力な存在となります。修行僧ほどの戦闘能力はありませんが、修行僧と同様の魔法が使え、さらに「気」の力を操ります。武器を持つことや、重すぎる防具を装備することは、「気」の力の使用を妨げます。魔法と練気術に必要な能力は賢さです。

## 固有システム・特殊能力

練気術師は練気系の能力と素手打撃を扱う職業で、MP回復用の固有能力として `明鏡止水` を持つ。

| 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---:|---:|---|---:|---|
| 明鏡止水 | 15 | 0 | WIS | 10% | 精神を集中してMPを少し回復する。回復量は `3 + Lv / 20`。 |

練気術師の能力一覧への導線は [クラス別魔法: 練気術師](Class-Magic-forcetrainer) を参照。

## 戦闘・装備上の特徴

練気術師は修行僧と同様に、素手打撃を前提にしたマーシャルアーツ系の処理を利用する。マーシャルアーツモードは主手が空いていて、サブ武器で攻撃できないことを条件にする。

素手打撃の打撃回数計算は練気術師用のしきい値を使う。重い防具を装備している場合、素手打撃の打撃回数は半減する。

練気術師は格闘ダメージに `(気) / 5` の修正を得る。装備や技能の一般的な解析は [技能](Analysis-Skills) を参照。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | +0 |
| 知能 / INT | -1 |
| 賢さ / WIS | +3 |
| 器用 / DEX | +2 |
| 耐久 / CON | +1 |
| 魅力 / CHR | +1 |
| HPダイス / Hit die | 2 |
| 経験値倍率 / Exp factor | 60% |
| ペット維持除数 / Pet upkeep divisor | 2 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +30 | +10 |
| 魔道具 / Device | +34 | +11 |
| 魔防 / Save | +38 | +11 |
| 隠密 / Stealth | +4 | +0 |
| 探索 / Search | +32 | +0 |
| 知覚 / Perception | +24 | +0 |
| 打撃 / Melee | +50 | +14 |
| 射撃 / Shooting | +40 | +15 |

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

- 魔法種別 / Magic type: 生命/Life
- 詠唱能力値 / Spellcasting stat: 賢さ/Wisdom
- 使用できる魔法領域: **1つ**
- 選択可能領域 / Realm: 生命/Life, 自然/Nature, 暗黒/Death, 匠/Craft, 破邪/Crusade（この中から1つを選択）
- 習得可能な呪文の詳細は **[クラス別魔法: 練気術師](Class-Magic-forcetrainer)** を参照。

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | 入門者 / Initiate |
| Lv 6–10 | 弟子 / Brother |
| Lv 11–15 | 直弟子 / Disciple |
| Lv 16–20 | 師範代 / Immaculate |
| Lv 21–25 | 師範 / Master |
| Lv 26–30 | 道場主 / Soft Master |
| Lv 31–35 | 名人 / Hard Master |
| Lv 36–40 | 大名人 / Flower Master |
| Lv 41–45 | 拳聖 / Dragon Master |
| Lv 46–50 | 拳神 / Grand Master |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 18:49 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
