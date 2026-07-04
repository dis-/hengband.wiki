# 修行僧 / Monk

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

修行僧は他の職業とは著しく異なる職業です。彼らは他の職業同様武器と防具を使えますが、マーシャルアーツの訓練を積んでいるため、武器、防具なしでより強力な存在となります。高レベルでは、必要な耐性を身につけるためある種の防具を装備する必要がありますが、もしあまりに重すぎる防具を装備してしまうと、その体術に深刻な妨げとなります。レベルが上がると、彼らは新しい強力な攻撃法を学び、防御能力も上昇します。魔法に必要な能力値は賢さです。

## 固有システム・特殊能力

修行僧は素手打撃と型を中心に戦う職業で、通常の武器攻撃とは別にマーシャルアーツ系の処理を利用する。

| 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---:|---:|---|---:|---|
| 構える | 25 | 0 | DEX | 0% | 型に構えて特殊な能力を得る。 |
| 百裂拳 | 30 | 30 | STR | 20% | 対象に対して2回の打撃を行う。 |

修行僧の型は `stances-table.cpp` に定義される。使用できる型は玄武、白虎、青竜、朱雀で、`構える` から切り替える。

## 戦闘・装備上の特徴

素手打撃は `empty_hands` を条件にしたマーシャルアーツモードで処理される。マーシャルアーツは修行僧、練気術師、狂戦士が対象だが、修行僧は型と組み合わせて扱う点が固有の軸になる。

重い防具を装備している場合、素手打撃の打撃回数は半減する。重装備になると「装備が重くてバランスを取れない。」という状態通知も出る。

玄武はACを増やすかわりに素手打撃回数を減らす。白虎と青竜はACを下げる。朱雀は素手打撃回数を半減する。

関連する戦闘技能の一般的な見方は [技能](Analysis-Skills) を参照。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | +2 |
| 知能 / INT | -1 |
| 賢さ / WIS | +1 |
| 器用 / DEX | +3 |
| 耐久 / CON | +2 |
| 魅力 / CHR | +1 |
| HPダイス / Hit die | 6 |
| 経験値倍率 / Exp factor | 60% |
| ペット維持除数 / Pet upkeep divisor | 3 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +45 | +15 |
| 魔道具 / Device | +34 | +11 |
| 魔防 / Save | +36 | +10 |
| 隠密 / Stealth | +5 | +0 |
| 探索 / Search | +32 | +0 |
| 知覚 / Perception | +24 | +0 |
| 打撃 / Melee | +64 | +18 |
| 射撃 / Shooting | +60 | +18 |

## 習熟度の上限

各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.txt`）。武器全般は全武器種のうち最も高く到達できるランク。

| 技能 / Skill | 上限ランク / Cap |
| --- | --- |
| 武器全般 / Weapons | [達人] |
| 素手（マーシャルアーツ） / Martial arts | [達人] |
| 二刀流 / Dual wielding | [初心者] |
| 乗馬 / Riding | [初心者] |
| 盾 / Shield | [初心者] |

## 魔法・特殊能力

- 魔法種別 / Magic type: 生命/Life
- 詠唱能力値 / Spellcasting stat: 賢さ/Wisdom
- 選択可能領域 / Realms: 生命/Life, 自然/Nature, 暗黒/Death, 匠/Craft
- 習得可能な呪文の詳細は **[クラス別魔法: 修行僧](Class-Magic-monk)** を参照。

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
> 生成 / Generated: 2026-07-04 15:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
