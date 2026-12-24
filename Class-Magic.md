# クラス別魔法 / Class Magic

このデータは各**職業(クラス)**の魔法能力を定義します。上位レベルでは、職業ごとに呪文書のタイプ(`spell_type`)、詠唱に使う能力値(`magic_status`)、籠手によるMPペナルティの有無、失敗率下限5%の有無、呪文の訓練可否、最初に呪文を使えるレベル、装備重量によるMP減少が始まる閾値を持ちます。下位レベルでは、その職業が扱える各**領域(realm)**ごとに、個々の呪文の習得可能レベル・消費MP・難易度(失敗率計算に使用)・初回詠唱成功時の経験値レートが並びます。戦士系など魔法を持たない職業は `spell_type` が `NONE` で `realms` が空です。習得可能な領域・呪文の実際のラインナップは職業選択時に決まる各領域の組み合わせに依存します。

This data defines the **magic capabilities of each player class**. At the class level, every class carries its spell-book type (`spell_type`), the ability score used for casting (`magic_status`), whether gloves impose an MP penalty, whether the spell fail rate is capped at a 5% floor, whether spells are trainable, the level at which the class can first cast, and the equipment-weight threshold above which MP is reduced. At the leaf level, each **realm** the class can use lists its individual spells with the level at which each becomes learnable, its mana cost, its difficulty (used in fail-rate calculation), and the experience rate awarded on the first successful cast. Non-casting classes (most warrior types) have `spell_type` = `NONE` and an empty `realms` array. The exact realms and spells available depend on the realm combination chosen at character creation.

## クラス概要 / Class Overview

詠唱職の職業名をクリックすると、その職業が扱える呪文の一覧ページへ移動します。 / Click a caster class name for its per-realm spell list.

| 職業 / Class | 詠唱型 / Type | 能力値 / Stat | 籠手penalty / Glove | 失率上限 / Fail cap | 習得可 / Trainable | 初呪文Lv / 1st Lv | 鎧重量上限 / Armor wt |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 戦士/Warrior | 魔法なし/None | 腕力/Strength | — | — | — | — | 0 |
| [メイジ/Mage](Class-Magic-mage) | 仙術/Sorcery | 知能/Intelligence | ○ | — | ○ | 1 | 430 |
| [プリースト/Priest](Class-Magic-priest) | 生命/Life | 賢さ/Wisdom | — | — | ○ | 1 | 430 |
| [盗賊/Rogue](Class-Magic-rogue) | 仙術/Sorcery | 知能/Intelligence | ○ | ○ | ○ | 5 | 400 |
| [レンジャー/Ranger](Class-Magic-ranger) | 仙術/Sorcery | 知能/Intelligence | ○ | ○ | ○ | 3 | 450 |
| [パラディン/Paladin](Class-Magic-paladin) | 生命/Life | 賢さ/Wisdom | — | ○ | ○ | 1 | 450 |
| [魔法戦士/Warrior-Mage](Class-Magic-warrior-mage) | 仙術/Sorcery | 知能/Intelligence | ○ | ○ | ○ | 1 | 430 |
| [混沌の戦士/Chaos-Warrior](Class-Magic-chaos-warrior) | 仙術/Sorcery | 知能/Intelligence | ○ | ○ | ○ | 2 | 450 |
| [修行僧/Monk](Class-Magic-monk) | 生命/Life | 賢さ/Wisdom | — | ○ | ○ | 1 | 350 |
| 超能力者/Mindcrafter | 魔法なし/None | 賢さ/Wisdom | — | — | — | 1 | 400 |
| [ハイ=メイジ/High-Mage](Class-Magic-high-mage) | 仙術/Sorcery | 知能/Intelligence | ○ | — | ○ | 1 | 430 |
| [観光客/Tourist](Class-Magic-tourist) | 仙術/Sorcery | 知能/Intelligence | ○ | ○ | ○ | 5 | 450 |
| ものまね師/Imitator | 魔法なし/None | 腕力/Strength | — | — | — | — | 0 |
| [魔獣使い/BeastMaster](Class-Magic-beastmaster) | 仙術/Sorcery | 魅力/Charisma | — | ○ | ○ | 3 | 430 |
| [スペルマスター/Sorcerer](Class-Magic-sorcerer) | 仙術/Sorcery | 知能/Intelligence | ○ | — | — | 1 | 40 |
| アーチャー/Archer | 魔法なし/None | 腕力/Strength | — | — | — | — | 0 |
| 魔道具術師/Magic-Eater | 魔法なし/None | 知能/Intelligence | — | — | — | — | 0 |
| 吟遊詩人/Bard | 歌/Music | 魅力/Charisma | — | — | ○ | 1 | 400 |
| [赤魔道師/Red-Mage](Class-Magic-red-mage) | 仙術/Sorcery | 知能/Intelligence | ○ | ○ | — | 1 | 430 |
| 剣術家/Samurai | 武芸(剣術)/Kendo | 賢さ/Wisdom | — | — | — | 0 | 0 |
| [練気術師/ForceTrainer](Class-Magic-forcetrainer) | 生命/Life | 賢さ/Wisdom | — | ○ | ○ | 1 | 350 |
| 青魔道師/Blue-Mage | 魔法なし/None | 知能/Intelligence | ○ | — | — | 1 | 430 |
| 騎兵/Cavalry | 魔法なし/None | 腕力/Strength | — | — | — | — | 0 |
| 狂戦士/Berserker | 魔法なし/None | 腕力/Strength | — | — | — | — | 0 |
| 鍛冶師/Weaponsmith | 魔法なし/None | 腕力/Strength | — | — | — | — | 0 |
| 鏡使い/Mirror-Master | 魔法なし/None | 知能/Intelligence | — | — | — | 1 | 400 |
| 忍者/Ninja | 魔法なし/None | 器用さ/Dexterity | — | — | — | — | 0 |
| スナイパー/Sniper | 魔法なし/None | 器用さ/Dexterity | — | — | — | — | 0 |
| 元素使い/Elementalist | 魔法なし/None | 賢さ/Wisdom | — | — | — | 1 | 430 |
| 踊り子/Dancer | 魔法なし/None | 魅力/Charisma | — | — | — | — | 0 |

---

### 凡例 / Legend

<details>
<summary>職業名 / Class name (30)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `WARRIOR` | 戦士 | Warrior |
| `MAGE` | メイジ | Mage |
| `PRIEST` | プリースト | Priest |
| `ROGUE` | 盗賊 | Rogue |
| `RANGER` | レンジャー | Ranger |
| `PALADIN` | パラディン | Paladin |
| `WARRIOR_MAGE` | 魔法戦士 | Warrior-Mage |
| `CHAOS_WARRIOR` | 混沌の戦士 | Chaos-Warrior |
| `MONK` | 修行僧 | Monk |
| `MINDCRAFTER` | 超能力者 | Mindcrafter |
| `HIGH_MAGE` | ハイ=メイジ | High-Mage |
| `TOURIST` | 観光客 | Tourist |
| `IMITATOR` | ものまね師 | Imitator |
| `BEASTMASTER` | 魔獣使い | BeastMaster |
| `SORCERER` | スペルマスター | Sorcerer |
| `ARCHER` | アーチャー | Archer |
| `MAGIC_EATER` | 魔道具術師 | Magic-Eater |
| `BARD` | 吟遊詩人 | Bard |
| `RED_MAGE` | 赤魔道師 | Red-Mage |
| `SAMURAI` | 剣術家 | Samurai |
| `FORCETRAINER` | 練気術師 | ForceTrainer |
| `BLUE_MAGE` | 青魔道師 | Blue-Mage |
| `CAVALRY` | 騎兵 | Cavalry |
| `BERSERKER` | 狂戦士 | Berserker |
| `SMITH` | 鍛冶師 | Weaponsmith |
| `MIRROR_MASTER` | 鏡使い | Mirror-Master |
| `NINJA` | 忍者 | Ninja |
| `SNIPER` | スナイパー | Sniper |
| `ELEMENTALIST` | 元素使い | Elementalist |
| `DANCER` | 踊り子 | Dancer |

</details>

<details>
<summary>魔法領域 / Magic realm (10)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `LIFE` | 生命 | Life |
| `SORCERY` | 仙術 | Sorcery |
| `NATURE` | 自然 | Nature |
| `CHAOS` | カオス | Chaos |
| `DEATH` | 暗黒 | Death |
| `TRUMP` | トランプ | Trump |
| `ARCANE` | 秘術 | Arcane |
| `CRAFT` | 匠 | Craft |
| `DEMON` | 悪魔 | Daemon |
| `CRUSADE` | 破邪 | Crusade |

</details>

<details>
<summary>呪文タイプ / Spell-book type (5)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `LIFE` | 生命 | Life |
| `SORCERY` | 仙術 | Sorcery |
| `MUSIC` | 歌 | Music |
| `HISSATSU` | 武芸(剣術) | Kendo |
| `NONE` | 魔法なし | None |

</details>

<details>
<summary>詠唱能力値 / Casting ability score (6)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `STR` | 腕力 | Strength |
| `INT` | 知能 | Intelligence |
| `WIS` | 賢さ | Wisdom |
| `DEX` | 器用さ | Dexterity |
| `CON` | 耐久力 | Constitution |
| `CHR` | 魅力 | Charisma |

</details>

<details>
<summary>真偽属性 / Boolean attributes (5)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `has_glove_mp_penalty` | 籠手装着でMP減少 | Gloves reduce MP |
| `has_magic_fail_rate_cap` | 失敗率下限5% | 5% fail-rate floor |
| `is_spell_trainable` | 呪文訓練可能 | Spells trainable |
| `true` | はい | Yes |
| `false` | いいえ | No |

</details>

---

> 🤖 このページは `lib/edit/ClassMagicDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/ClassMagicDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-12-24 04:21 UTC · hengband `6eb7c9624b` · `tools/generate-wiki.mjs`
