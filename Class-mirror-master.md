# 鏡使い / Mirror-Master

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

鏡使いは、魔力の込められた鏡を作り出して、それを触媒として攻撃を行なうことができる鏡魔法を使います。鏡使いは鏡の上で実力を発揮し、鏡の上では素早いテレポートが可能となります。魔法の鏡は、レベルによって一度に制御できる数が制限されます。鏡魔法に必要な能力は知能です。

## 固有システム・特殊能力

鏡使いは魔力の込められた鏡を作り出し、それを触媒として攻撃を行なう鏡魔法を使う（`mind-mirror-master.cpp`）。鏡の上では実力を発揮し、素早いテレポートが可能となる。魔法の鏡は、レベルによって一度に制御できる数が制限される。鏡魔法は領域魔法ではないため、専用の呪文一覧ページは持たない。

レベル1から「鏡割り」を使える。消費は0、判定能力値はINT、失敗率は0%。現在の階に設置した鏡を全て割り、割られた鏡はなくなり、破片属性のボールが発生する。

レベル30から「静水」を使える。消費は0、判定能力値はINT、失敗率は20%。MPを回復する能力で、回復量のMANAは `5 + Lv * Lv / 100` で計算される。

| 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---:|---:|---|---:|---|
| 鏡割り | 1 | 0 | INT | 0% | 現在の階に設置した鏡を全て割る。割られた鏡はなくなり、破片属性のボールが発生する。 |
| 静水 | 30 | 0 | INT | 20% | MPを回復する。MANAは `5 + Lv * Lv / 100`。 |

## 戦闘・装備上の特徴

鏡使いの戦闘は、通常の打撃補正ではなく鏡を介した専用システムに特徴がある。「鏡割り」は現在階に設置した鏡をまとめて処理するため、個別の対象指定ではなく階の鏡配置が効果に関わる。

反魔法バリア中は「鏡魔法」が邪魔される。装備重量によるMPへの影響は職業別の固有能力ではないため、詳細は [鎧によるMPペナルティ](Analysis-ArmorManaPenalty) を参照する。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | -2 |
| 知能 / INT | +3 |
| 賢さ / WIS | +1 |
| 器用 / DEX | -1 |
| 耐久 / CON | -2 |
| 魅力 / CHR | +1 |
| HPダイス / Hit die | 2 |
| 経験値倍率 / Exp factor | 100% |
| ペット維持除数 / Pet upkeep divisor | 3 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +30 | +10 |
| 魔道具 / Device | +33 | +11 |
| 魔防 / Save | +40 | +12 |
| 隠密 / Stealth | +3 | +0 |
| 探索 / Search | +14 | +0 |
| 知覚 / Perception | +16 | +0 |
| 打撃 / Melee | +34 | +6 |
| 射撃 / Shooting | +30 | +10 |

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
| Lv 1–5 | 鏡を見る人 / Mirrorstarer |
| Lv 6–10 | 鏡磨き / Mirrorcleaner |
| Lv 11–15 | 鏡職人 / Mirrormaker |
| Lv 16–20 | 鏡術師 / Mirrormagician |
| Lv 21–25 | 鏡導師 / Mirror Guru |
| Lv 26–30 | 鏡の賢者 / Mirror Mage |
| Lv 31–35 | 鏡の王 / Mirror King |
| Lv 36–40 | 鏡の皇帝 / Mirror Emperor |
| Lv 41–45 | 鏡の化身 / Mirror Avatar |
| Lv 46–50 | ラフノール王 / Ruffnor King |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 18:31 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
