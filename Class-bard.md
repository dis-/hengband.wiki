# 吟遊詩人 / Bard

[← 職業一覧 / Classes](Classes) ・ [🏠 ホーム / Home](Home)

## 概要

吟遊詩人は魔力を帯びた歌を歌うことができます。多くの歌は普通の魔法と異なり、歌を歌っている間継続して効果を発揮します。しかし、同時に2つの歌を歌うことができない、という欠点もあります。視界内全体に影響を及ぼす歌が多い、という特徴もあります。肉体的な能力は貧弱で、単純に切りまくることで道を開くことはできません。魔法に必要な能力は魅力です。

## 固有システム・特殊能力

吟遊詩人は歌（Music 領域）を扱う職業である。**各歌の習得レベル・消費MP・失敗率・効果の一覧は [歌 / Music](Spell-Music) にまとめてある**（歌の習得難度は `technic_info` に定義され、職業や領域選択に依存しない固定値）。多くの歌は詠唱している間だけ効果が継続し、同時に2つは歌えない。

`U`コマンドのレイシャル特殊能力として、歌の詠唱を中断する能力を持つ。

| 能力 | 最低Lv | 消費 | 能力値 | 失敗率 | 効果 |
|---|---:|---:|---|---:|---|
| 歌を止める | 1 | 0 | CHR | - | 詠唱中の歌をやめる。 |

## 戦闘・装備上の特徴

このページでは能力値補正・技能補正・習熟度上限・称号・魔法種別は扱わない。

吟遊詩人の固有性は、通常の攻撃手段とは別に歌を開始し、必要に応じて「歌を止める」で中断できる点にある。歌そのものの挙動は歌システム側で定義されるため、詳細は [歌 / Music](Spell-Music) へ導線を置く。

## 基礎スペック

| 項目 / Item | 値 / Value |
| --- | --- |
| 腕力 / STR | -2 |
| 知能 / INT | +1 |
| 賢さ / WIS | +2 |
| 器用 / DEX | -1 |
| 耐久 / CON | -2 |
| 魅力 / CHR | +4 |
| HPダイス / Hit die | 2 |
| 経験値倍率 / Exp factor | 70% |
| ペット維持除数 / Pet upkeep divisor | 2 |

## 技能補正

`基礎` は初期補正、`成長` はレベル成長係数（打撃・射撃は `成長 × レベル / 10` で加算）。

| 技能 / Skill | 基礎 / Base | 成長 / Growth |
| --- | --- | --- |
| 解除 / Disarm | +20 | +8 |
| 魔道具 / Device | +33 | +13 |
| 魔防 / Save | +34 | +11 |
| 隠密 / Stealth | -5 | +0 |
| 探索 / Search | +16 | +0 |
| 知覚 / Perception | +20 | +0 |
| 打撃 / Melee | +34 | +10 |
| 射撃 / Shooting | +20 | +8 |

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

- 魔法種別 / Magic type: 歌/Music
- 詠唱能力値 / Spellcasting stat: 魅力/Charisma
- 魔法領域は選択しません（固有の技術体系または魔法なし。詳細は上記「概要」を参照）。

## 職業固有の耐性・能力

レベルに応じて職業から**恒常的に**付与される耐性・能力（`src/player-base/player-class.cpp` の `tr_flags`）。装備や一時効果とは別に、条件を満たす限り常に有効。

- 常時: 轟音耐性

## 称号 / Titles

レベルに応じた称号（`(レベル−1)/5` で参照、約5レベルごとに変化）。

| レベル帯 / Level | 称号 / Title |
| --- | --- |
| Lv 1–5 | 見習い / Apprentice |
| Lv 6–10 | 作曲家 / Songsmith |
| Lv 11–15 | 吟遊詩人 / Bard |
| Lv 16–20 | コンパニオン / Companion |
| Lv 21–25 | 心の癒し手 / Minstrel |
| Lv 26–30 | 竪琴師 / Harper |
| Lv 31–35 | 伝承の紡ぎ手 / Loreweaver |
| Lv 36–40 | 詩神の申し子 / Muse |
| Lv 41–45 | 夢紡ぎ / Dreamweaver |
| Lv 46–50 | マスター / Master Harper |

## 関連ページ

- [職業一覧 / Classes](Classes)
- [技能 / Skills](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassSkillDefinitions.txt`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 19:44 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
