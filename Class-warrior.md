# 戦士 / Warrior

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

戦士は、直面する問題のほとんどを細切れに叩き切ることで解決するキャラクタです。が、時折退却して魔法の道具の世話になることもあります。不運にも、高レベルなアイテムの多くは彼らが扱える範囲を越えています。

## 固有システム・特殊能力

戦士は職業のレイシャル特殊能力として「剣の舞い」を得る。最低レベル40、消費75、判定能力値は器用さ、失敗率35%で、ランダムな方向に数回攻撃する。

| 能力 | 最低レベル | 消費 | 判定能力値 | 失敗率 | 効果 |
|---|---:|---:|---|---:|---|
| 剣の舞い | 40 | 75 | 器用さ | 35% | ランダムな方向に数回攻撃する。 |

## 戦闘・装備上の特徴

通常攻撃では、二刀流でない両手武器の扱いに戦士または狂戦士向けの追加補正が入る。さらに打撃回数計算では、戦士だけレベル40以上で追加の打撃回数を得る。

```
両手武器時の腕力側補正: レベル / 23 + 1
打撃回数への追加: レベル / 40
```

射撃、魔法、鍛冶、乗馬、狙撃のような職業固有サブシステムは持たない。戦闘技能の数値そのものは自動生成欄および[技能](Analysis-Skills)を参照。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | +4 |
| 知能 / INT | -2 |
| 賢さ / WIS | -2 |
| 器用 / DEX | +2 |
| 耐久 / CON | +2 |
| 魅力 / CHR | -1 |
| HPダイス / Hit die | 9 |
| 経験値倍率 / Exp factor | 70% |
| ペット維持除数 / Pet upkeep divisor | 5 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +25 | +12 |
| 魔道具 / Device | +18 | +7 |
| 魔防 / Save | +31 | +10 |
| 隠密 / Stealth | +1 | +0 |
| 探索 / Search | +14 | +0 |
| 知覚 / Perception | +2 | +0 |
| 打撃 / Melee | +70 | +30 |
| 射撃 / Shooting | +55 | +30 |

## 習熟度の上限

各技能で到達できる熟練度の最高ランク（`lib/edit/ClassSkillDefinitions.txt`）。武器全般は全武器種のうち最も高く到達できるランク。

| 技能 / Skill | 上限ランク / Cap |
| --- | --- |
| 武器全般 / Weapons | [達人] |
| 素手（マーシャルアーツ） / Martial arts | [達人] |
| 二刀流 / Dual wielding | [達人] |
| 乗馬 / Riding | [エキスパート] |
| 盾 / Shield | [達人] |

## 魔法・特殊能力

- 魔法種別 / Magic type: 魔法なし/None
- 詠唱能力値 / Spellcasting stat: 腕力/Strength
- 魔法領域は選択しません（固有の技術体系または魔法なし。詳細は上記「概要」を参照）。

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
| Lv 31–35 | 英雄 / Hero |
| Lv 36–40 | 男爵 / Baron |
| Lv 41–45 | 伯爵 / Duke |
| Lv 46–50 | 君主 / Lord |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 15:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
