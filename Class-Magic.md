# クラス別魔法 / Class Magic

このデータは各**職業(クラス)**の魔法能力を定義します。上位レベルでは、職業ごとに呪文書のタイプ(`spell_type`)、詠唱に使う能力値(`magic_status`)、籠手によるMPペナルティの有無、失敗率下限5%の有無、呪文の訓練可否、最初に呪文を使えるレベル、装備重量によるMP減少が始まる閾値を持ちます。下位レベルでは、その職業が扱える各**領域(realm)**ごとに、個々の呪文の習得可能レベル・消費MP・難易度(失敗率計算に使用)・初回詠唱成功時の経験値レートが並びます。戦士系など魔法を持たない職業は `spell_type` が `NONE` で `realms` が空です。習得可能な領域・呪文の実際のラインナップは職業選択時に決まる各領域の組み合わせに依存します。

This data defines the **magic capabilities of each player class**. At the class level, every class carries its spell-book type (`spell_type`), the ability score used for casting (`magic_status`), whether gloves impose an MP penalty, whether the spell fail rate is capped at a 5% floor, whether spells are trainable, the level at which the class can first cast, and the equipment-weight threshold above which MP is reduced. At the leaf level, each **realm** the class can use lists its individual spells with the level at which each becomes learnable, its mana cost, its difficulty (used in fail-rate calculation), and the experience rate awarded on the first successful cast. Non-casting classes (most warrior types) have `spell_type` = `NONE` and an empty `realms` array. The exact realms and spells available depend on the realm combination chosen at character creation.

## クラス概要 / Class Overview

| 職業 / Class | 詠唱型 / Type | 能力値 / Stat | 籠手penalty / Glove | 失率上限 / Fail cap | 習得可 / Trainable | 初呪文Lv / 1st Lv | 鎧重量上限 / Armor wt |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 戦士/Warrior | 魔法なし/None | 腕力/Strength | — | — | — | 99 | 0 |
| メイジ/Mage | 仙術/Sorcery | 知能/Intelligence | ○ | — | ○ | 1 | 430 |
| プリースト/Priest | 生命/Life | 賢さ/Wisdom | — | — | ○ | 1 | 430 |
| 盗賊/Rogue | 仙術/Sorcery | 知能/Intelligence | ○ | ○ | ○ | 5 | 400 |
| レンジャー/Ranger | 仙術/Sorcery | 知能/Intelligence | ○ | ○ | ○ | 3 | 450 |
| パラディン/Paladin | 生命/Life | 賢さ/Wisdom | — | ○ | ○ | 1 | 450 |
| 魔法戦士/Warrior-Mage | 仙術/Sorcery | 知能/Intelligence | ○ | ○ | ○ | 1 | 430 |
| 混沌の戦士/Chaos-Warrior | 仙術/Sorcery | 知能/Intelligence | ○ | ○ | ○ | 2 | 450 |
| 修行僧/Monk | 生命/Life | 賢さ/Wisdom | — | ○ | ○ | 1 | 350 |
| 超能力者/Mindcrafter | 魔法なし/None | 賢さ/Wisdom | — | — | — | 1 | 400 |
| ハイ=メイジ/High-Mage | 仙術/Sorcery | 知能/Intelligence | ○ | — | ○ | 1 | 430 |
| 観光客/Tourist | 仙術/Sorcery | 知能/Intelligence | ○ | ○ | ○ | 5 | 450 |
| ものまね師/Imitator | 魔法なし/None | 腕力/Strength | — | — | — | 99 | 0 |
| 魔獣使い/BeastMaster | 仙術/Sorcery | 魅力/Charisma | — | ○ | ○ | 3 | 430 |
| スペルマスター/Sorcerer | 仙術/Sorcery | 知能/Intelligence | ○ | — | — | 1 | 40 |
| アーチャー/Archer | 魔法なし/None | 腕力/Strength | — | — | — | 99 | 0 |
| 魔道具術師/Magic-Eater | 魔法なし/None | 知能/Intelligence | — | — | — | 99 | 0 |
| 吟遊詩人/Bard | 歌/Music | 魅力/Charisma | — | — | ○ | 1 | 400 |
| 赤魔道師/Red-Mage | 仙術/Sorcery | 知能/Intelligence | ○ | ○ | — | 1 | 430 |
| 剣術家/Samurai | 武芸(剣術)/Kendo | 賢さ/Wisdom | — | — | — | 0 | 0 |
| 練気術師/ForceTrainer | 生命/Life | 賢さ/Wisdom | — | ○ | ○ | 1 | 350 |
| 青魔道師/Blue-Mage | 魔法なし/None | 知能/Intelligence | ○ | — | — | 1 | 430 |
| 騎兵/Cavalry | 魔法なし/None | 腕力/Strength | — | — | — | 99 | 0 |
| 狂戦士/Berserker | 魔法なし/None | 腕力/Strength | — | — | — | 99 | 0 |
| 鍛冶師/Weaponsmith | 魔法なし/None | 腕力/Strength | — | — | — | 99 | 0 |
| 鏡使い/Mirror-Master | 魔法なし/None | 知能/Intelligence | — | — | — | 1 | 400 |
| 忍者/Ninja | 魔法なし/None | 器用さ/Dexterity | — | — | — | 99 | 0 |
| スナイパー/Sniper | 魔法なし/None | 器用さ/Dexterity | — | — | — | 99 | 0 |
| 元素使い/Elementalist | 魔法なし/None | 賢さ/Wisdom | — | — | — | 1 | 430 |

## メイジ/Mage

### 生命/Life

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 軽傷の治癒<br>Cure Light Wounds | 1 | 1 | 30 | 4 |
| 祝福<br>Bless | 3 | 2 | 35 | 4 |
| 軽傷<br>Cause Light Wounds | 4 | 3 | 35 | 4 |
| 光の召喚<br>Call Light | 5 | 5 | 35 | 4 |
| 罠 & 隠し扉感知<br>Detect Doors & Traps | 7 | 7 | 35 | 4 |
| 重傷の治癒<br>Cure Medium Wounds | 9 | 8 | 40 | 4 |
| 解毒<br>Cure Poison | 12 | 12 | 40 | 3 |
| 空腹充足<br>Satisfy Hunger | 15 | 14 | 45 | 3 |
| 解呪<br>Remove Curse | 16 | 16 | 45 | 4 |
| 重傷<br>Cause Medium Wounds | 17 | 17 | 50 | 4 |
| 致命傷の治癒<br>Cure Critical Wounds | 18 | 18 | 50 | 4 |
| 耐熱耐寒<br>Resist Heat and Cold | 19 | 19 | 50 | 4 |
| 周辺感知<br>Sense Surroundings | 20 | 20 | 50 | 4 |
| パニック・アンデッド<br>Turn Undead | 23 | 23 | 50 | 4 |
| 体力回復<br>Healing | 30 | 30 | 55 | 5 |
| 結界の紋章<br>Rune of Protection | 35 | 70 | 75 | 5 |
| *解呪*<br>Dispel Curse | 26 | 30 | 50 | 75 |
| 鑑識<br>Perception | 28 | 25 | 70 | 150 |
| アンデッド退散<br>Dispel Undead | 33 | 33 | 60 | 75 |
| 凪の刻<br>Day of the Dove | 35 | 35 | 60 | 75 |
| 致命傷<br>Cause Critical Wounds | 35 | 35 | 70 | 75 |
| 帰還の詔<br>Word of Recall | 35 | 55 | 80 | 115 |
| 真実の祭壇<br>Alter Reality | 39 | 40 | 80 | 125 |
| 真・結界<br>Warding True | 46 | 70 | 80 | 150 |
| 不毛化<br>Sterilization | 9 | 15 | 50 | 40 |
| 全感知<br>Detection | 25 | 25 | 50 | 50 |
| アンデッド消滅<br>Annihilate Undead | 35 | 55 | 80 | 115 |
| 千里眼<br>Clairvoyance | 42 | 100 | 80 | 225 |
| 全復活<br>Restoration | 45 | 90 | 80 | 115 |
| *体力回復*<br>Healing True | 48 | 50 | 80 | 100 |
| 聖なるビジョン<br>Holy Vision | 49 | 100 | 80 | 250 |
| 究極の耐性<br>Ultimate Resistance | 50 | 100 | 80 | 250 |

### 仙術/Sorcery

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Monsters | 1 | 1 | 23 | 4 |
| ショート・テレポート<br>Phase Door | 1 | 2 | 24 | 4 |
| 罠と扉感知<br>Detect Doors and Traps | 3 | 3 | 25 | 1 |
| ライト・エリア<br>Light Area | 3 | 3 | 30 | 1 |
| パニック・モンスター<br>Confuse Monster | 4 | 4 | 30 | 1 |
| テレポート<br>Teleport | 5 | 5 | 35 | 5 |
| スリープ・モンスター<br>Sleep Monster | 6 | 5 | 30 | 4 |
| 魔力充填<br>Recharging | 7 | 7 | 75 | 9 |
| 魔法の地図<br>Magic Mapping | 9 | 7 | 75 | 8 |
| 鑑定<br>Identify | 10 | 7 | 75 | 8 |
| スロウ・モンスター<br>Slow Monster | 11 | 7 | 75 | 7 |
| 周辺スリープ<br>Mass Sleep | 13 | 7 | 50 | 6 |
| テレポート・モンスター<br>Teleport Away | 18 | 12 | 60 | 8 |
| スピード<br>Haste Self | 22 | 12 | 60 | 8 |
| 真・感知<br>Detection True | 28 | 20 | 70 | 15 |
| 真・鑑定<br>Identify True | 33 | 30 | 75 | 20 |
| 物体と財宝感知<br>Detect items and Treasure | 3 | 3 | 25 | 15 |
| チャーム・モンスター<br>Charm Monster | 10 | 10 | 80 | 40 |
| 精神感知<br>Sense Minds | 14 | 10 | 60 | 25 |
| 街移動<br>Teleport to town | 18 | 30 | 70 | 40 |
| 自己分析<br>Self Knowledge | 20 | 18 | 85 | 50 |
| テレポート・レベル<br>Teleport Level | 20 | 18 | 60 | 25 |
| 帰還の呪文<br>Word of Recall | 25 | 25 | 75 | 19 |
| 次元の扉<br>Dimension Door | 40 | 40 | 80 | 100 |
| 調査<br>Probing | 10 | 10 | 40 | 20 |
| 爆発のルーン<br>Explosive Rune | 20 | 20 | 80 | 100 |
| 念動力<br>Telekinesis | 25 | 25 | 75 | 70 |
| 千里眼<br>Clairvoyance | 30 | 40 | 80 | 120 |
| 魅了の視線<br>Charm monsters | 33 | 35 | 60 | 100 |
| 錬金術<br>Alchemy | 42 | 50 | 90 | 175 |
| 怪物追放<br>Banishment | 43 | 40 | 55 | 200 |
| 無傷の球<br>Globe of Invulnerability | 45 | 70 | 85 | 250 |

### 自然/Nature

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Creatures | 1 | 1 | 23 | 4 |
| 稲妻<br>Lightning | 3 | 3 | 25 | 3 |
| 罠と扉感知<br>Detect Doors and Traps | 3 | 3 | 25 | 1 |
| 食糧生成<br>Produce Food | 4 | 4 | 35 | 4 |
| 日の光<br>Daylight | 4 | 4 | 50 | 5 |
| 動物習し<br>Animal Taming | 4 | 5 | 50 | 5 |
| 環境への耐性<br>Resist Environment | 5 | 5 | 50 | 5 |
| 傷と毒治療<br>Cure Wounds & Poison | 5 | 5 | 35 | 4 |
| 岩石溶解<br>Stone to Mud | 5 | 5 | 40 | 6 |
| アイス・ボルト<br>Frost Bolt | 5 | 5 | 30 | 6 |
| 自然の覚醒<br>Nature Awareness | 7 | 6 | 45 | 6 |
| ファイア・ボルト<br>Fire Bolt | 7 | 6 | 40 | 6 |
| 太陽光線<br>Ray of Sunlight | 9 | 6 | 30 | 5 |
| 足かせ<br>Entangle | 19 | 12 | 55 | 8 |
| 動物召喚<br>Summon Animal | 25 | 25 | 90 | 50 |
| 薬草治療<br>Herbal Healing | 40 | 60 | 90 | 50 |
| 階段生成<br>Stair Building | 9 | 12 | 40 | 44 |
| 肌石化<br>Stone Skin | 10 | 12 | 75 | 120 |
| 真・耐性<br>Resistance True | 15 | 20 | 85 | 60 |
| 森林創造<br>Forest Creation | 20 | 22 | 80 | 40 |
| 動物友和<br>Animal Friendship | 30 | 30 | 90 | 100 |
| 試金石<br>Stone Tell | 37 | 40 | 90 | 200 |
| 石の壁<br>Wall of Stone | 38 | 45 | 75 | 200 |
| 腐食防止<br>Protect from Corrosion | 40 | 90 | 90 | 250 |
| 地震<br>Earthquake | 20 | 18 | 60 | 25 |
| カマイタチ<br>Whirlwind | 23 | 23 | 80 | 50 |
| ブリザード<br>Blizzard | 25 | 25 | 75 | 29 |
| 稲妻嵐<br>Lightning Storm | 30 | 27 | 75 | 35 |
| 渦潮<br>Whirlpool | 35 | 30 | 85 | 65 |
| 陽光召喚<br>Call Sunlight | 37 | 35 | 90 | 100 |
| 精霊の刃<br>Elemental Branding | 40 | 90 | 95 | 250 |
| 自然の脅威<br>Nature's Wrath | 40 | 75 | 65 | 150 |

### カオス/Chaos

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 1 | 1 | 20 | 4 |
| トラップ/ドア破壊<br>Trap / Door Destruction | 1 | 2 | 22 | 4 |
| 閃光<br>Flash of Light | 2 | 2 | 25 | 4 |
| 混乱の手<br>Touch of Confusion | 5 | 5 | 30 | 1 |
| 魔力炸裂<br>Mana Burst | 9 | 6 | 50 | 1 |
| ファイア・ボルト<br>Fire Bolt | 13 | 9 | 45 | 6 |
| 力の拳<br>Fist of Force | 14 | 9 | 45 | 6 |
| テレポート<br>Teleport Self | 15 | 9 | 35 | 5 |
| ワンダー<br>Wonder | 17 | 10 | 25 | 5 |
| カオス・ボルト<br>Chaos Bolt | 19 | 12 | 45 | 9 |
| ソニック・ブーム<br>Sonic Boom | 21 | 13 | 45 | 10 |
| 破滅の矢<br>Doom Bolt | 23 | 15 | 50 | 11 |
| ファイア・ボール<br>Fire Ball | 25 | 16 | 50 | 12 |
| テレポート・アウェイ<br>Teleport Other | 25 | 18 | 60 | 8 |
| 破壊の言葉<br>Word of Destruction | 30 | 20 | 80 | 15 |
| ログルス発動<br>Invoke Logrus | 35 | 40 | 85 | 40 |
| 他者変容<br>Polymorph Other | 11 | 7 | 45 | 9 |
| 連鎖稲妻<br>Chain Lightning | 15 | 15 | 80 | 35 |
| 魔力封入<br>Arcane Binding | 16 | 14 | 80 | 35 |
| 原子分解<br>Disintegrate | 25 | 25 | 85 | 100 |
| 現実変容<br>Alter Reality | 30 | 25 | 85 | 150 |
| マジック・ロケット<br>Magic Rocket | 40 | 41 | 80 | 150 |
| 混沌の刃<br>Chaos Branding | 45 | 90 | 80 | 250 |
| 悪魔召喚<br>Summon Demon | 47 | 100 | 90 | 250 |
| 重力光線<br>Beam of Gravity | 20 | 20 | 66 | 8 |
| 流星群<br>Meteor Swarm | 35 | 32 | 85 | 35 |
| 焔の一撃<br>Flame Strike | 37 | 34 | 75 | 40 |
| 混沌召来<br>Call Chaos | 39 | 42 | 85 | 100 |
| 自己変容<br>Polymorph Self | 42 | 50 | 85 | 250 |
| 魔力の嵐<br>Mana Storm | 45 | 58 | 85 | 200 |
| ログルスのブレス<br>Breathe Logrus | 47 | 75 | 80 | 200 |
| 虚無召来<br>Call the Void | 49 | 100 | 85 | 250 |

### 暗黒/Death

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 無生命感知<br>Detect Unlife | 1 | 1 | 25 | 4 |
| 呪殺弾<br>Malediction | 2 | 2 | 25 | 4 |
| 邪悪感知<br>Detect Evil | 2 | 2 | 25 | 4 |
| 悪臭雲<br>Stinking Cloud | 3 | 3 | 27 | 3 |
| 黒い眠り<br>Black Sleep | 5 | 5 | 30 | 4 |
| 耐毒<br>Resist Poison | 7 | 10 | 75 | 6 |
| 恐慌<br>Horrify | 9 | 9 | 30 | 4 |
| アンデッド従属<br>Enslave Undead | 10 | 10 | 30 | 4 |
| エントロピーの球<br>Orb of Entropy | 12 | 12 | 40 | 5 |
| 地獄の矢<br>Nether Bolt | 13 | 12 | 30 | 4 |
| 殺戮雲<br>Cloud kill | 18 | 15 | 50 | 10 |
| モンスター消滅<br>Genocide One | 24 | 21 | 60 | 30 |
| 毒の刃<br>Poison Branding | 30 | 75 | 80 | 30 |
| 吸血の矢<br>Vampiric Bolt | 32 | 30 | 60 | 16 |
| 反魂の術<br>Animate dead | 36 | 35 | 80 | 70 |
| 抹殺<br>Genocide | 39 | 30 | 95 | 25 |
| 狂戦士化<br>Berserk | 10 | 20 | 80 | 180 |
| 悪霊召喚<br>Invoke Spirits | 10 | 15 | 80 | 30 |
| 暗黒の矢<br>Dark Bolt | 11 | 11 | 30 | 15 |
| 狂乱戦士<br>Battle Frenzy | 30 | 25 | 75 | 50 |
| 吸血の刃<br>Vampiric Branding | 34 | 90 | 70 | 90 |
| 吸血の連矢<br>Vampiric Bolts | 36 | 35 | 60 | 125 |
| 死の言魂<br>Nether Wave | 38 | 35 | 70 | 40 |
| 暗黒の嵐<br>Darkness Storm | 40 | 40 | 70 | 200 |
| 死の光線<br>Death Ray | 20 | 20 | 75 | 50 |
| 死者召喚<br>Raise the Dead | 25 | 66 | 95 | 250 |
| 死者の秘伝<br>Secrets of the Dead | 30 | 40 | 95 | 250 |
| 吸血鬼変化<br>Polymorph Vampire | 35 | 40 | 80 | 100 |
| 経験値復活<br>Restore Life | 42 | 50 | 75 | 150 |
| 周辺抹殺<br>Mass Genocide | 43 | 75 | 80 | 100 |
| 地獄の劫火<br>Hellfire | 45 | 95 | 90 | 250 |
| 幽体化<br>Wraithform | 47 | 100 | 90 | 250 |

### トランプ/Trump

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| ショート・テレポート<br>Phase Door | 1 | 1 | 25 | 3 |
| 蜘蛛のカード<br>Trump Spiders | 3 | 3 | 25 | 4 |
| シャッフル<br>Shuffle | 5 | 5 | 37 | 8 |
| フロア・リセット<br>Reset Recall | 6 | 6 | 40 | 8 |
| テレポート<br>Teleport | 7 | 7 | 20 | 4 |
| 感知のカード<br>Trump Spying | 11 | 12 | 30 | 6 |
| テレポート・モンスター<br>Teleport Away | 14 | 15 | 30 | 5 |
| 動物のカード<br>Trump Animals | 18 | 20 | 30 | 8 |
| 移動のカード<br>Trump Reach | 20 | 20 | 40 | 8 |
| カミカゼのカード<br>Trump Kamikaze | 23 | 20 | 35 | 9 |
| 幻霊召喚<br>Phantasmal Servant | 25 | 24 | 30 | 8 |
| スピード・モンスター<br>Haste Monster | 30 | 28 | 40 | 12 |
| テレポート・レベル<br>Teleport Level | 33 | 30 | 35 | 10 |
| 次元の扉<br>Dimension Door | 35 | 33 | 45 | 12 |
| 帰還の呪文<br>Word of Recall | 40 | 35 | 40 | 15 |
| 怪物追放<br>Banish | 42 | 40 | 35 | 12 |
| 位置交換のカード<br>Swap Position | 22 | 35 | 70 | 40 |
| アンデッドのカード<br>Trump Undead | 24 | 24 | 35 | 25 |
| 爬虫類のカード<br>Trump Reptile | 26 | 26 | 35 | 30 |
| モンスターのカード<br>Trump Monsters | 30 | 25 | 35 | 9 |
| ハウンドのカード<br>Trump Hounds | 30 | 30 | 35 | 35 |
| トランプの刃<br>Trump Branding | 35 | 70 | 40 | 100 |
| 人間トランプ<br>Living Trump | 40 | 100 | 45 | 250 |
| サイバーデーモンのカード<br>Trump Cyberdemon | 45 | 100 | 45 | 200 |
| 予見のカード<br>Trump Divination | 30 | 30 | 30 | 50 |
| 知識のカード<br>Trump Lore | 35 | 50 | 45 | 100 |
| 回復モンスター<br>Heal Monster | 36 | 55 | 40 | 150 |
| ドラゴンのカード<br>Trump Dragon | 39 | 80 | 40 | 150 |
| 隕石のカード<br>Trump Meteor | 41 | 45 | 70 | 100 |
| デーモンのカード<br>Trump Demon | 47 | 100 | 40 | 150 |
| 地獄のカード<br>Trump Greater Undead | 48 | 100 | 40 | 200 |
| 古代ドラゴンのカード<br>Trump Ancient Dragon | 49 | 100 | 40 | 220 |

### 秘術/Arcane

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 電撃<br>Zap | 1 | 1 | 20 | 4 |
| 魔法の施錠<br>Wizard Lock | 1 | 1 | 33 | 5 |
| 透明体感知<br>Detect Invisibility | 1 | 1 | 33 | 4 |
| モンスター感知<br>Detect Monsters | 2 | 1 | 33 | 5 |
| ショート・テレポート<br>Blink | 2 | 2 | 33 | 5 |
| ライト・エリア<br>Light Area | 4 | 4 | 40 | 6 |
| 罠と扉 破壊<br>Trap & Door Destruction | 5 | 5 | 33 | 7 |
| 軽傷の治癒<br>Cure Light Wounds | 6 | 5 | 44 | 5 |
| 罠と扉 感知<br>Detect Doors & Traps | 7 | 6 | 40 | 7 |
| 燃素<br>Phlogiston | 8 | 8 | 60 | 7 |
| 財宝感知<br>Detect Treasure | 9 | 8 | 50 | 6 |
| 魔法 感知<br>Detect Enchantment | 9 | 9 | 50 | 6 |
| アイテム感知<br>Detect Objects | 9 | 9 | 50 | 6 |
| 解毒<br>Cure Poison | 11 | 10 | 50 | 6 |
| 耐冷<br>Resist Cold | 12 | 12 | 50 | 5 |
| 耐火<br>Resist Fire | 13 | 12 | 50 | 5 |
| 耐電<br>Resist Lightning | 14 | 12 | 50 | 5 |
| 耐酸<br>Resist Acid | 15 | 12 | 50 | 5 |
| 重傷の治癒<br>Cure Medium Wounds | 16 | 14 | 33 | 6 |
| テレポート<br>Teleport | 18 | 15 | 50 | 8 |
| 鑑定<br>Identify | 20 | 20 | 60 | 25 |
| 岩石溶解<br>Stone to Mud | 22 | 16 | 60 | 9 |
| 閃光<br>Ray of Light | 25 | 18 | 60 | 9 |
| 空腹充足<br>Satisfy Hunger | 28 | 20 | 70 | 12 |
| 透明視認<br>See Invisible | 28 | 20 | 60 | 13 |
| エレメンタル召喚<br>Conjure Elemental | 31 | 25 | 70 | 30 |
| テレポート・レベル<br>Teleport Level | 35 | 35 | 80 | 25 |
| テレポート・モンスター<br>Teleport Away | 40 | 30 | 70 | 25 |
| 元素の球<br>Elemental Ball | 41 | 30 | 66 | 30 |
| 全感知<br>Detection | 42 | 30 | 80 | 40 |
| 帰還の呪文<br>Word of Recall | 45 | 50 | 70 | 50 |
| 千里眼<br>Clairvoyance | 49 | 100 | 80 | 200 |

### 匠/Craft

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 赤外線視力<br>Infravision | 1 | 1 | 20 | 4 |
| 回復力強化<br>Regeneration | 2 | 2 | 20 | 4 |
| 空腹充足<br>Satisfy Hunger | 3 | 3 | 30 | 3 |
| 耐冷気<br>Resist Cold | 5 | 5 | 35 | 5 |
| 耐火炎<br>Resist Fire | 6 | 5 | 35 | 5 |
| 士気高揚<br>Heroism | 8 | 6 | 45 | 6 |
| 耐電撃<br>Resist Lightning | 9 | 5 | 35 | 5 |
| 耐酸<br>Resist Acid | 10 | 5 | 35 | 5 |
| 透明視認<br>See Invisibility | 12 | 12 | 45 | 4 |
| 解呪<br>Remove Curse | 15 | 14 | 40 | 4 |
| 耐毒<br>Resist Poison | 17 | 15 | 60 | 6 |
| 狂戦士化<br>Berserk | 20 | 17 | 75 | 80 |
| 自己分析<br>Self Knowledge | 23 | 18 | 85 | 50 |
| 対邪悪結界<br>Protection from Evil | 26 | 22 | 50 | 4 |
| 癒し<br>Cure | 29 | 30 | 60 | 5 |
| 魔法剣<br>Mana Branding | 38 | 65 | 95 | 50 |
| テレパシー<br>Telepathy | 12 | 12 | 45 | 12 |
| 肌石化<br>Stone Skin | 14 | 10 | 75 | 120 |
| 全耐性<br>Resistance | 20 | 20 | 85 | 60 |
| スピード<br>Haste Self | 24 | 12 | 60 | 10 |
| 壁抜け<br>Walk through Wall | 30 | 55 | 80 | 50 |
| 盾磨き<br>Polish Shield | 34 | 70 | 80 | 150 |
| ゴーレム製造<br>Create Golem | 41 | 80 | 90 | 200 |
| 魔法の鎧<br>Magical armor | 45 | 55 | 70 | 200 |
| 装備無力化<br>Remove Enchantment | 14 | 14 | 65 | 50 |
| 呪い粉砕<br>Remove All Curse | 30 | 32 | 75 | 150 |
| 完全なる知識<br>Knowledge True | 36 | 45 | 90 | 200 |
| 武器強化<br>Enchant Weapon | 38 | 80 | 95 | 200 |
| 防具強化<br>Enchant Armor | 38 | 100 | 95 | 200 |
| 武器属性付与<br>Brand Weapon | 40 | 100 | 90 | 250 |
| 人間トランプ<br>Living Trump | 43 | 100 | 70 | 250 |
| 属性への免疫<br>Immunity | 47 | 70 | 80 | 250 |

### 悪魔/Daemon

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 1 | 1 | 20 | 4 |
| 無生命感知<br>Detect Unlife | 2 | 1 | 22 | 1 |
| 邪なる祝福<br>Evil Bless | 3 | 2 | 25 | 4 |
| 耐火炎<br>Resist Fire | 4 | 5 | 30 | 4 |
| ファイア・ボルト<br>Fire Bolt | 7 | 6 | 40 | 6 |
| 古代の死霊召喚<br>Summon Manes | 9 | 9 | 35 | 5 |
| 地獄球<br>Nether Ball | 11 | 13 | 40 | 10 |
| 士気高揚<br>Raise the Morale | 14 | 9 | 50 | 4 |
| ビジョン<br>Vision | 17 | 15 | 60 | 10 |
| 耐地獄<br>Resist Nether | 20 | 18 | 50 | 11 |
| プラズマ・ボルト<br>Plasma bolt | 23 | 15 | 50 | 12 |
| ファイア・ボール<br>Fire Ball | 25 | 13 | 45 | 12 |
| 炎の刃<br>Fire Branding | 27 | 75 | 80 | 30 |
| 地獄の波動<br>Nether Wave | 28 | 18 | 80 | 100 |
| 堕落<br>Corrupt | 30 | 30 | 70 | 15 |
| デーモン召喚<br>Summon Demon | 33 | 70 | 85 | 40 |
| 悪魔の目<br>Devilish Eye | 12 | 12 | 45 | 9 |
| 悪魔のクローク<br>Devil Cloak | 15 | 20 | 60 | 20 |
| 溶岩流<br>Lava Flow | 25 | 22 | 65 | 35 |
| プラズマ球<br>Plasma Ball | 34 | 30 | 80 | 100 |
| 悪魔変化<br>Polymorph Demon | 35 | 40 | 80 | 100 |
| 火炎破<br>Fireblast | 36 | 35 | 60 | 100 |
| サキュバスの接吻<br>Succubus's Kiss | 40 | 40 | 70 | 40 |
| 破滅の手<br>Doom Hand | 46 | 80 | 80 | 250 |
| 不滅の肉体<br>Immortal Body | 26 | 25 | 85 | 35 |
| 狂気の円環<br>Insanity Circle | 36 | 35 | 80 | 200 |
| ペット爆破<br>Explode Pets | 41 | 50 | 85 | 100 |
| グレーターデーモン召喚<br>Summon Greater Demon | 43 | 100 | 90 | 250 |
| 炎の嵐<br>Fire Storm | 44 | 58 | 85 | 200 |
| 地獄嵐<br>Nether Storm | 45 | 58 | 85 | 200 |
| 深淵招来<br>Call the Abyss | 47 | 90 | 80 | 200 |
| 魔王変化<br>Polymorph Demonlord | 49 | 80 | 85 | 250 |

### 破邪/Crusade

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 光のしずく<br>Drip of Light | 1 | 1 | 20 | 4 |
| 邪悪存在感知<br>Detect Evil | 2 | 1 | 15 | 4 |
| 開かれた道<br>Unbarring Ways | 6 | 5 | 33 | 4 |
| 耐光耐暗<br>Resist Lite and Dark | 7 | 10 | 75 | 4 |
| 懲罰<br>Punishment | 8 | 6 | 40 | 6 |
| 入口<br>Portal | 9 | 7 | 30 | 2 |
| 身体浄化<br>Purify | 15 | 11 | 55 | 4 |
| 解呪<br>Remove Curse | 23 | 20 | 70 | 5 |
| 士気高揚<br>Heroism | 9 | 9 | 50 | 8 |
| 邪悪飛ばし<br>Scatter Evil | 16 | 15 | 55 | 8 |
| 聖なる光球<br>Holy Orb | 17 | 14 | 50 | 4 |
| 啓明<br>Revelation | 18 | 15 | 60 | 8 |
| 対邪悪結界<br>Protection from Evil | 29 | 23 | 60 | 10 |
| 呪い退散<br>Dispel Curse | 30 | 35 | 80 | 10 |
| 太陽の槍<br>Sunlance | 31 | 30 | 70 | 15 |
| 聖なる御言葉<br>Holy Word | 40 | 35 | 85 | 20 |
| 聖なるオーラ<br>Holy Aura | 21 | 16 | 60 | 70 |
| 悪魔祓い<br>Exorcism | 30 | 55 | 80 | 50 |
| 聖なる刃<br>Holy Blade | 34 | 75 | 95 | 100 |
| 熾天使の抱擁<br>Seraph's Embrace | 35 | 40 | 80 | 70 |
| 裁きの雷<br>Judgment Thunder | 36 | 35 | 60 | 50 |
| 太陽降下<br>Sunfall | 40 | 45 | 70 | 200 |
| 魔力消去<br>Dispel Magic | 40 | 40 | 70 | 250 |
| 天使召喚<br>Summon Angel | 44 | 100 | 90 | 250 |
| 邪悪追放<br>Banish Evil | 32 | 32 | 75 | 100 |
| ハルマゲドン<br>Armageddon | 36 | 22 | 80 | 150 |
| 目には目を<br>An Eye for an Eye | 40 | 40 | 80 | 150 |
| 黒の防御円<br>Circle of Protection Black | 41 | 50 | 85 | 200 |
| 神の怒り<br>Wrath of the God | 43 | 65 | 90 | 200 |
| 神雷<br>Divine Thunder | 44 | 58 | 85 | 250 |
| 神威<br>Divine Intervention | 46 | 90 | 90 | 200 |
| 神性変異<br>Divine Transformation | 49 | 80 | 85 | 250 |

## プリースト/Priest

### 生命/Life

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 軽傷の治癒<br>Cure Light Wounds | 1 | 1 | 10 | 4 |
| 祝福<br>Bless | 1 | 2 | 15 | 4 |
| 軽傷<br>Cause Light Wounds | 1 | 2 | 20 | 4 |
| 光の召喚<br>Call Light | 3 | 2 | 25 | 1 |
| 罠 & 隠し扉感知<br>Detect Doors & Traps | 3 | 3 | 27 | 2 |
| 重傷の治癒<br>Cure Medium Wounds | 4 | 4 | 28 | 2 |
| 解毒<br>Cure Poison | 5 | 4 | 32 | 4 |
| 空腹充足<br>Satisfy Hunger | 7 | 5 | 38 | 4 |
| 解呪<br>Remove Curse | 7 | 6 | 38 | 5 |
| 重傷<br>Cause Medium Wounds | 9 | 6 | 38 | 4 |
| 致命傷の治癒<br>Cure Critical Wounds | 9 | 7 | 40 | 4 |
| 耐熱耐寒<br>Resist Heat and Cold | 10 | 8 | 38 | 4 |
| 周辺感知<br>Sense Surroundings | 10 | 8 | 40 | 4 |
| パニック・アンデッド<br>Turn Undead | 11 | 8 | 42 | 4 |
| 体力回復<br>Healing | 20 | 16 | 60 | 7 |
| 結界の紋章<br>Rune of Protection | 33 | 55 | 90 | 15 |
| *解呪*<br>Dispel Curse | 15 | 14 | 50 | 50 |
| 鑑識<br>Perception | 16 | 14 | 80 | 60 |
| アンデッド退散<br>Dispel Undead | 17 | 14 | 55 | 70 |
| 凪の刻<br>Day of the Dove | 24 | 20 | 55 | 70 |
| 致命傷<br>Cause Critical Wounds | 25 | 20 | 70 | 120 |
| 帰還の詔<br>Word of Recall | 25 | 25 | 80 | 250 |
| 真実の祭壇<br>Alter Reality | 39 | 32 | 95 | 200 |
| 真・結界<br>Warding True | 44 | 44 | 80 | 250 |
| 不毛化<br>Sterilization | 5 | 9 | 50 | 80 |
| 全感知<br>Detection | 15 | 14 | 50 | 100 |
| アンデッド消滅<br>Annihilate Undead | 30 | 30 | 80 | 130 |
| 千里眼<br>Clairvoyance | 35 | 70 | 90 | 250 |
| 全復活<br>Restoration | 40 | 50 | 80 | 130 |
| *体力回復*<br>Healing True | 40 | 40 | 80 | 200 |
| 聖なるビジョン<br>Holy Vision | 42 | 90 | 85 | 200 |
| 究極の耐性<br>Ultimate Resistance | 45 | 90 | 85 | 250 |

### 仙術/Sorcery

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Monsters | 2 | 1 | 18 | 4 |
| ショート・テレポート<br>Phase Door | 3 | 2 | 19 | 4 |
| 罠と扉感知<br>Detect Doors and Traps | 4 | 3 | 20 | 1 |
| ライト・エリア<br>Light Area | 5 | 4 | 25 | 1 |
| パニック・モンスター<br>Confuse Monster | 6 | 5 | 25 | 1 |
| テレポート<br>Teleport | 7 | 6 | 30 | 5 |
| スリープ・モンスター<br>Sleep Monster | 9 | 7 | 25 | 4 |
| 魔力充填<br>Recharging | 11 | 10 | 70 | 9 |
| 魔法の地図<br>Magic Mapping | 13 | 11 | 70 | 8 |
| 鑑定<br>Identify | 14 | 12 | 70 | 6 |
| スロウ・モンスター<br>Slow Monster | 15 | 13 | 70 | 7 |
| 周辺スリープ<br>Mass Sleep | 16 | 14 | 45 | 6 |
| テレポート・モンスター<br>Teleport Away | 22 | 15 | 55 | 8 |
| スピード<br>Haste Self | 27 | 17 | 60 | 10 |
| 真・感知<br>Detection True | 30 | 22 | 65 | 15 |
| 真・鑑定<br>Identify True | 36 | 33 | 70 | 20 |
| 物体と財宝感知<br>Detect items and Treasure | 7 | 7 | 20 | 15 |
| チャーム・モンスター<br>Charm Monster | 14 | 14 | 75 | 40 |
| 精神感知<br>Sense Minds | 18 | 18 | 55 | 25 |
| 街移動<br>Teleport to town | 20 | 33 | 65 | 40 |
| 自己分析<br>Self Knowledge | 20 | 20 | 80 | 50 |
| テレポート・レベル<br>Teleport Level | 22 | 22 | 55 | 25 |
| 帰還の呪文<br>Word of Recall | 27 | 27 | 70 | 19 |
| 次元の扉<br>Dimension Door | 42 | 45 | 75 | 100 |
| 調査<br>Probing | 13 | 13 | 35 | 20 |
| 爆発のルーン<br>Explosive Rune | 21 | 25 | 75 | 100 |
| 念動力<br>Telekinesis | 24 | 24 | 70 | 70 |
| 千里眼<br>Clairvoyance | 33 | 40 | 75 | 120 |
| 魅了の視線<br>Charm monsters | 35 | 40 | 60 | 100 |
| 錬金術<br>Alchemy | 45 | 50 | 85 | 175 |
| 怪物追放<br>Banishment | 46 | 45 | 55 | 200 |
| 無傷の球<br>Globe of Invulnerability | 48 | 70 | 80 | 250 |

### 自然/Nature

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Creatures | 2 | 1 | 20 | 4 |
| 稲妻<br>Lightning | 5 | 3 | 20 | 4 |
| 罠と扉感知<br>Detect Doors and Traps | 5 | 4 | 20 | 1 |
| 食糧生成<br>Produce Food | 6 | 5 | 30 | 4 |
| 日の光<br>Daylight | 6 | 5 | 45 | 5 |
| 動物習し<br>Animal Taming | 6 | 6 | 45 | 5 |
| 環境への耐性<br>Resist Environment | 7 | 7 | 45 | 5 |
| 傷と毒治療<br>Cure Wounds & Poison | 7 | 7 | 30 | 4 |
| 岩石溶解<br>Stone to Mud | 7 | 7 | 35 | 6 |
| アイス・ボルト<br>Frost Bolt | 8 | 7 | 25 | 6 |
| 自然の覚醒<br>Nature Awareness | 9 | 10 | 35 | 6 |
| ファイア・ボルト<br>Fire Bolt | 10 | 10 | 35 | 6 |
| 太陽光線<br>Ray of Sunlight | 11 | 11 | 25 | 5 |
| 足かせ<br>Entangle | 20 | 20 | 60 | 7 |
| 動物召喚<br>Summon Animal | 30 | 30 | 50 | 8 |
| 薬草治療<br>Herbal Healing | 42 | 60 | 85 | 50 |
| 階段生成<br>Stair Building | 11 | 12 | 35 | 44 |
| 肌石化<br>Stone Skin | 12 | 13 | 70 | 120 |
| 真・耐性<br>Resistance True | 18 | 20 | 80 | 60 |
| 森林創造<br>Forest Creation | 23 | 25 | 75 | 40 |
| 動物友和<br>Animal Friendship | 35 | 35 | 75 | 50 |
| 試金石<br>Stone Tell | 39 | 40 | 85 | 200 |
| 石の壁<br>Wall of Stone | 40 | 50 | 80 | 250 |
| 腐食防止<br>Protect from Corrosion | 42 | 90 | 85 | 250 |
| 地震<br>Earthquake | 22 | 22 | 55 | 24 |
| カマイタチ<br>Whirlwind | 25 | 25 | 55 | 25 |
| ブリザード<br>Blizzard | 27 | 27 | 70 | 29 |
| 稲妻嵐<br>Lightning Storm | 32 | 30 | 70 | 29 |
| 渦潮<br>Whirlpool | 37 | 32 | 80 | 65 |
| 陽光召喚<br>Call Sunlight | 39 | 37 | 85 | 100 |
| 精霊の刃<br>Elemental Branding | 42 | 90 | 90 | 250 |
| 自然の脅威<br>Nature's Wrath | 44 | 80 | 60 | 150 |

### カオス/Chaos

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 2 | 1 | 17 | 4 |
| トラップ/ドア破壊<br>Trap / Door Destruction | 3 | 2 | 19 | 4 |
| 閃光<br>Flash of Light | 4 | 3 | 21 | 4 |
| 混乱の手<br>Touch of Confusion | 5 | 4 | 25 | 6 |
| 魔力炸裂<br>Mana Burst | 10 | 6 | 25 | 5 |
| ファイア・ボルト<br>Fire Bolt | 11 | 6 | 45 | 5 |
| 力の拳<br>Fist of Force | 16 | 11 | 45 | 6 |
| テレポート<br>Teleport Self | 17 | 11 | 30 | 5 |
| ワンダー<br>Wonder | 19 | 15 | 45 | 7 |
| カオス・ボルト<br>Chaos Bolt | 21 | 16 | 45 | 9 |
| ソニック・ブーム<br>Sonic Boom | 23 | 18 | 75 | 20 |
| 破滅の矢<br>Doom Bolt | 25 | 18 | 45 | 11 |
| ファイア・ボール<br>Fire Ball | 27 | 20 | 60 | 12 |
| テレポート・アウェイ<br>Teleport Other | 29 | 22 | 55 | 8 |
| 破壊の言葉<br>Word of Destruction | 33 | 23 | 75 | 15 |
| ログルス発動<br>Invoke Logrus | 37 | 42 | 80 | 40 |
| 他者変容<br>Polymorph Other | 14 | 11 | 40 | 9 |
| 連鎖稲妻<br>Chain Lightning | 17 | 17 | 65 | 20 |
| 魔力封入<br>Arcane Binding | 20 | 18 | 75 | 35 |
| 原子分解<br>Disintegrate | 27 | 27 | 65 | 35 |
| 現実変容<br>Alter Reality | 35 | 30 | 80 | 150 |
| マジック・ロケット<br>Magic Rocket | 44 | 45 | 85 | 150 |
| 混沌の刃<br>Chaos Branding | 47 | 90 | 85 | 250 |
| 悪魔召喚<br>Summon Demon | 49 | 100 | 85 | 250 |
| 重力光線<br>Beam of Gravity | 25 | 25 | 61 | 8 |
| 流星群<br>Meteor Swarm | 37 | 37 | 80 | 35 |
| 焔の一撃<br>Flame Strike | 39 | 37 | 70 | 50 |
| 混沌召来<br>Call Chaos | 41 | 45 | 80 | 100 |
| 自己変容<br>Polymorph Self | 45 | 55 | 90 | 250 |
| 魔力の嵐<br>Mana Storm | 47 | 60 | 90 | 200 |
| ログルスのブレス<br>Breathe Logrus | 49 | 95 | 75 | 200 |
| 虚無召来<br>Call the Void | 50 | 100 | 90 | 250 |

### 暗黒/Death

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 無生命感知<br>Detect Unlife | 1 | 1 | 25 | 4 |
| 呪殺弾<br>Malediction | 2 | 2 | 25 | 4 |
| 邪悪感知<br>Detect Evil | 3 | 3 | 25 | 4 |
| 悪臭雲<br>Stinking Cloud | 5 | 4 | 27 | 4 |
| 黒い眠り<br>Black Sleep | 7 | 7 | 30 | 4 |
| 耐毒<br>Resist Poison | 9 | 11 | 75 | 6 |
| 恐慌<br>Horrify | 11 | 11 | 30 | 4 |
| アンデッド従属<br>Enslave Undead | 12 | 12 | 40 | 5 |
| エントロピーの球<br>Orb of Entropy | 14 | 14 | 40 | 5 |
| 地獄の矢<br>Nether Bolt | 16 | 16 | 30 | 4 |
| 殺戮雲<br>Cloud kill | 21 | 20 | 50 | 10 |
| モンスター消滅<br>Genocide One | 26 | 25 | 60 | 30 |
| 毒の刃<br>Poison Branding | 33 | 75 | 90 | 30 |
| 吸血の矢<br>Vampiric Bolt | 35 | 32 | 60 | 16 |
| 反魂の術<br>Animate dead | 41 | 40 | 80 | 70 |
| 抹殺<br>Genocide | 43 | 35 | 95 | 100 |
| 狂戦士化<br>Berserk | 13 | 20 | 80 | 180 |
| 悪霊召喚<br>Invoke Spirits | 13 | 15 | 80 | 30 |
| 暗黒の矢<br>Dark Bolt | 14 | 15 | 30 | 15 |
| 狂乱戦士<br>Battle Frenzy | 33 | 33 | 70 | 33 |
| 吸血の刃<br>Vampiric Branding | 36 | 95 | 70 | 90 |
| 吸血の連矢<br>Vampiric Bolts | 38 | 35 | 60 | 125 |
| 死の言魂<br>Nether Wave | 40 | 40 | 70 | 40 |
| 暗黒の嵐<br>Darkness Storm | 44 | 44 | 80 | 200 |
| 死の光線<br>Death Ray | 25 | 25 | 75 | 50 |
| 死者召喚<br>Raise the Dead | 30 | 75 | 95 | 250 |
| 死者の秘伝<br>Secrets of the Dead | 35 | 45 | 95 | 250 |
| 吸血鬼変化<br>Polymorph Vampire | 37 | 50 | 85 | 150 |
| 経験値復活<br>Restore Life | 44 | 52 | 75 | 150 |
| 周辺抹殺<br>Mass Genocide | 47 | 75 | 80 | 100 |
| 地獄の劫火<br>Hellfire | 48 | 100 | 90 | 250 |
| 幽体化<br>Wraithform | 50 | 111 | 90 | 250 |

### トランプ/Trump

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| ショート・テレポート<br>Phase Door | 1 | 1 | 20 | 3 |
| 蜘蛛のカード<br>Trump Spiders | 4 | 4 | 20 | 4 |
| シャッフル<br>Shuffle | 6 | 5 | 32 | 8 |
| フロア・リセット<br>Reset Recall | 7 | 7 | 35 | 8 |
| テレポート<br>Teleport | 9 | 9 | 15 | 4 |
| 感知のカード<br>Trump Spying | 13 | 14 | 25 | 6 |
| テレポート・モンスター<br>Teleport Away | 17 | 17 | 25 | 5 |
| 動物のカード<br>Trump Animals | 29 | 22 | 25 | 8 |
| 移動のカード<br>Trump Reach | 22 | 22 | 35 | 8 |
| カミカゼのカード<br>Trump Kamikaze | 26 | 22 | 30 | 9 |
| 幻霊召喚<br>Phantasmal Servant | 28 | 25 | 25 | 8 |
| スピード・モンスター<br>Haste Monster | 32 | 30 | 35 | 12 |
| テレポート・レベル<br>Teleport Level | 35 | 35 | 30 | 10 |
| 次元の扉<br>Dimension Door | 38 | 37 | 25 | 6 |
| 帰還の呪文<br>Word of Recall | 42 | 40 | 35 | 15 |
| 怪物追放<br>Banish | 45 | 45 | 30 | 12 |
| 位置交換のカード<br>Swap Position | 24 | 38 | 65 | 40 |
| アンデッドのカード<br>Trump Undead | 27 | 25 | 30 | 25 |
| 爬虫類のカード<br>Trump Reptile | 29 | 27 | 30 | 30 |
| モンスターのカード<br>Trump Monsters | 32 | 30 | 30 | 9 |
| ハウンドのカード<br>Trump Hounds | 33 | 30 | 30 | 35 |
| トランプの刃<br>Trump Branding | 38 | 75 | 35 | 100 |
| 人間トランプ<br>Living Trump | 41 | 110 | 40 | 250 |
| サイバーデーモンのカード<br>Trump Cyberdemon | 49 | 125 | 40 | 200 |
| 予見のカード<br>Trump Divination | 32 | 30 | 25 | 50 |
| 知識のカード<br>Trump Lore | 38 | 55 | 40 | 100 |
| 回復モンスター<br>Heal Monster | 40 | 60 | 35 | 150 |
| ドラゴンのカード<br>Trump Dragon | 43 | 85 | 35 | 150 |
| 隕石のカード<br>Trump Meteor | 43 | 50 | 65 | 100 |
| デーモンのカード<br>Trump Demon | 48 | 115 | 35 | 150 |
| 地獄のカード<br>Trump Greater Undead | 49 | 120 | 35 | 200 |
| 古代ドラゴンのカード<br>Trump Ancient Dragon | 50 | 125 | 35 | 220 |

### 秘術/Arcane

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 電撃<br>Zap | 1 | 1 | 15 | 4 |
| 魔法の施錠<br>Wizard Lock | 1 | 1 | 28 | 5 |
| 透明体感知<br>Detect Invisibility | 2 | 1 | 28 | 4 |
| モンスター感知<br>Detect Monsters | 2 | 2 | 28 | 5 |
| ショート・テレポート<br>Blink | 3 | 3 | 28 | 5 |
| ライト・エリア<br>Light Area | 5 | 5 | 35 | 6 |
| 罠と扉 破壊<br>Trap & Door Destruction | 6 | 6 | 28 | 7 |
| 軽傷の治癒<br>Cure Light Wounds | 7 | 6 | 39 | 5 |
| 罠と扉 感知<br>Detect Doors & Traps | 8 | 7 | 35 | 7 |
| 燃素<br>Phlogiston | 9 | 8 | 55 | 7 |
| 財宝感知<br>Detect Treasure | 10 | 9 | 45 | 6 |
| 魔法 感知<br>Detect Enchantment | 11 | 10 | 45 | 6 |
| アイテム感知<br>Detect Objects | 12 | 11 | 45 | 6 |
| 解毒<br>Cure Poison | 13 | 12 | 45 | 6 |
| 耐冷<br>Resist Cold | 14 | 13 | 45 | 5 |
| 耐火<br>Resist Fire | 15 | 14 | 45 | 5 |
| 耐電<br>Resist Lightning | 16 | 15 | 45 | 5 |
| 耐酸<br>Resist Acid | 17 | 16 | 45 | 5 |
| 重傷の治癒<br>Cure Medium Wounds | 18 | 17 | 28 | 6 |
| テレポート<br>Teleport | 19 | 18 | 45 | 8 |
| 鑑定<br>Identify | 22 | 25 | 55 | 25 |
| 岩石溶解<br>Stone to Mud | 24 | 22 | 55 | 9 |
| 閃光<br>Ray of Light | 27 | 24 | 55 | 9 |
| 空腹充足<br>Satisfy Hunger | 29 | 26 | 65 | 12 |
| 透明視認<br>See Invisible | 33 | 30 | 55 | 13 |
| エレメンタル召喚<br>Conjure Elemental | 37 | 32 | 75 | 50 |
| テレポート・レベル<br>Teleport Level | 40 | 36 | 75 | 25 |
| テレポート・モンスター<br>Teleport Away | 42 | 38 | 65 | 25 |
| 元素の球<br>Elemental Ball | 44 | 39 | 61 | 30 |
| 全感知<br>Detection | 46 | 40 | 75 | 40 |
| 帰還の呪文<br>Word of Recall | 47 | 55 | 65 | 50 |
| 千里眼<br>Clairvoyance | 50 | 120 | 75 | 200 |

### 匠/Craft

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 赤外線視力<br>Infravision | 1 | 1 | 20 | 4 |
| 回復力強化<br>Regeneration | 3 | 3 | 20 | 4 |
| 空腹充足<br>Satisfy Hunger | 4 | 4 | 30 | 3 |
| 耐冷気<br>Resist Cold | 6 | 6 | 35 | 5 |
| 耐火炎<br>Resist Fire | 7 | 6 | 35 | 5 |
| 士気高揚<br>Heroism | 9 | 7 | 45 | 6 |
| 耐電撃<br>Resist Lightning | 10 | 6 | 35 | 5 |
| 耐酸<br>Resist Acid | 11 | 6 | 35 | 5 |
| 透明視認<br>See Invisibility | 13 | 15 | 45 | 4 |
| 解呪<br>Remove Curse | 15 | 13 | 30 | 4 |
| 耐毒<br>Resist Poison | 18 | 17 | 60 | 6 |
| 狂戦士化<br>Berserk | 22 | 20 | 75 | 80 |
| 自己分析<br>Self Knowledge | 23 | 21 | 85 | 50 |
| 対邪悪結界<br>Protection from Evil | 26 | 24 | 50 | 4 |
| 癒し<br>Cure | 29 | 28 | 60 | 5 |
| 魔法剣<br>Mana Branding | 42 | 70 | 85 | 50 |
| テレパシー<br>Telepathy | 14 | 14 | 45 | 12 |
| 肌石化<br>Stone Skin | 16 | 12 | 70 | 120 |
| 全耐性<br>Resistance | 22 | 23 | 85 | 60 |
| スピード<br>Haste Self | 27 | 17 | 60 | 10 |
| 壁抜け<br>Walk through Wall | 33 | 58 | 75 | 50 |
| 盾磨き<br>Polish Shield | 36 | 80 | 85 | 150 |
| ゴーレム製造<br>Create Golem | 43 | 90 | 90 | 200 |
| 魔法の鎧<br>Magical armor | 46 | 60 | 70 | 200 |
| 装備無力化<br>Remove Enchantment | 15 | 15 | 65 | 50 |
| 呪い粉砕<br>Remove All Curse | 30 | 28 | 60 | 150 |
| 完全なる知識<br>Knowledge True | 38 | 50 | 85 | 200 |
| 武器強化<br>Enchant Weapon | 40 | 80 | 90 | 200 |
| 防具強化<br>Enchant Armor | 40 | 100 | 90 | 200 |
| 武器属性付与<br>Brand Weapon | 42 | 100 | 90 | 250 |
| 人間トランプ<br>Living Trump | 45 | 110 | 75 | 250 |
| 属性への免疫<br>Immunity | 48 | 70 | 75 | 250 |

### 悪魔/Daemon

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 2 | 1 | 22 | 4 |
| 無生命感知<br>Detect Unlife | 3 | 2 | 24 | 4 |
| 邪なる祝福<br>Evil Bless | 4 | 3 | 26 | 4 |
| 耐火炎<br>Resist Fire | 5 | 6 | 30 | 6 |
| ファイア・ボルト<br>Fire Bolt | 8 | 8 | 50 | 6 |
| 古代の死霊召喚<br>Summon Manes | 11 | 12 | 35 | 5 |
| 地獄球<br>Nether Ball | 13 | 15 | 50 | 7 |
| 士気高揚<br>Raise the Morale | 15 | 9 | 66 | 5 |
| ビジョン<br>Vision | 20 | 19 | 65 | 20 |
| 耐地獄<br>Resist Nether | 23 | 23 | 60 | 11 |
| プラズマ・ボルト<br>Plasma bolt | 25 | 18 | 65 | 12 |
| ファイア・ボール<br>Fire Ball | 27 | 17 | 60 | 12 |
| 炎の刃<br>Fire Branding | 30 | 75 | 90 | 30 |
| 地獄の波動<br>Nether Wave | 32 | 20 | 80 | 100 |
| 堕落<br>Corrupt | 34 | 38 | 70 | 30 |
| デーモン召喚<br>Summon Demon | 37 | 85 | 85 | 40 |
| 悪魔の目<br>Devilish Eye | 14 | 14 | 45 | 9 |
| 悪魔のクローク<br>Devil Cloak | 18 | 20 | 70 | 20 |
| 溶岩流<br>Lava Flow | 27 | 25 | 75 | 35 |
| プラズマ球<br>Plasma Ball | 36 | 34 | 80 | 100 |
| 悪魔変化<br>Polymorph Demon | 37 | 50 | 85 | 150 |
| 火炎破<br>Fireblast | 38 | 35 | 60 | 100 |
| サキュバスの接吻<br>Succubus's Kiss | 44 | 44 | 70 | 50 |
| 破滅の手<br>Doom Hand | 47 | 95 | 90 | 250 |
| 不滅の肉体<br>Immortal Body | 28 | 28 | 85 | 35 |
| 狂気の円環<br>Insanity Circle | 38 | 40 | 80 | 200 |
| ペット爆破<br>Explode Pets | 43 | 58 | 85 | 100 |
| グレーターデーモン召喚<br>Summon Greater Demon | 45 | 100 | 90 | 250 |
| 炎の嵐<br>Fire Storm | 46 | 60 | 90 | 150 |
| 地獄嵐<br>Nether Storm | 47 | 60 | 90 | 150 |
| 深淵招来<br>Call the Abyss | 49 | 95 | 85 | 200 |
| 魔王変化<br>Polymorph Demonlord | 50 | 80 | 85 | 250 |

### 破邪/Crusade

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 光のしずく<br>Drip of Light | 1 | 1 | 20 | 4 |
| 邪悪存在感知<br>Detect Evil | 1 | 1 | 10 | 4 |
| 開かれた道<br>Unbarring Ways | 5 | 5 | 33 | 4 |
| 耐光耐暗<br>Resist Lite and Dark | 8 | 11 | 75 | 4 |
| 懲罰<br>Punishment | 8 | 8 | 50 | 6 |
| 入口<br>Portal | 10 | 7 | 35 | 2 |
| 身体浄化<br>Purify | 14 | 10 | 50 | 4 |
| 解呪<br>Remove Curse | 21 | 19 | 70 | 5 |
| 士気高揚<br>Heroism | 9 | 9 | 66 | 8 |
| 邪悪飛ばし<br>Scatter Evil | 15 | 13 | 50 | 8 |
| 聖なる光球<br>Holy Orb | 16 | 14 | 50 | 4 |
| 啓明<br>Revelation | 20 | 19 | 65 | 8 |
| 対邪悪結界<br>Protection from Evil | 29 | 23 | 60 | 10 |
| 呪い退散<br>Dispel Curse | 28 | 30 | 80 | 10 |
| 太陽の槍<br>Sunlance | 34 | 38 | 70 | 15 |
| 聖なる御言葉<br>Holy Word | 40 | 35 | 85 | 20 |
| 聖なるオーラ<br>Holy Aura | 20 | 15 | 55 | 70 |
| 悪魔祓い<br>Exorcism | 33 | 58 | 75 | 50 |
| 聖なる刃<br>Holy Blade | 34 | 75 | 95 | 100 |
| 熾天使の抱擁<br>Seraph's Embrace | 37 | 50 | 85 | 70 |
| 裁きの雷<br>Judgment Thunder | 38 | 35 | 60 | 50 |
| 太陽降下<br>Sunfall | 41 | 45 | 70 | 200 |
| 魔力消去<br>Dispel Magic | 44 | 44 | 70 | 250 |
| 天使召喚<br>Summon Angel | 43 | 100 | 90 | 250 |
| 邪悪追放<br>Banish Evil | 30 | 28 | 65 | 100 |
| ハルマゲドン<br>Armageddon | 38 | 22 | 80 | 150 |
| 目には目を<br>An Eye for an Eye | 40 | 40 | 80 | 150 |
| 黒の防御円<br>Circle of Protection Black | 43 | 58 | 85 | 200 |
| 神の怒り<br>Wrath of the God | 43 | 65 | 90 | 200 |
| 神雷<br>Divine Thunder | 45 | 60 | 90 | 250 |
| 神威<br>Divine Intervention | 45 | 90 | 90 | 200 |
| 神性変異<br>Divine Transformation | 50 | 80 | 85 | 250 |

## 盗賊/Rogue

### 仙術/Sorcery

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Monsters | 5 | 1 | 50 | 1 |
| ショート・テレポート<br>Phase Door | 7 | 2 | 55 | 1 |
| 罠と扉感知<br>Detect Doors and Traps | 8 | 3 | 65 | 1 |
| ライト・エリア<br>Light Area | 9 | 3 | 65 | 1 |
| パニック・モンスター<br>Confuse Monster | 13 | 6 | 75 | 1 |
| テレポート<br>Teleport | 15 | 7 | 75 | 1 |
| スリープ・モンスター<br>Sleep Monster | 17 | 9 | 75 | 1 |
| 魔力充填<br>Recharging | 21 | 12 | 80 | 1 |
| 魔法の地図<br>Magic Mapping | 25 | 14 | 80 | 1 |
| 鑑定<br>Identify | 27 | 15 | 80 | 1 |
| スロウ・モンスター<br>Slow Monster | 29 | 17 | 75 | 2 |
| 周辺スリープ<br>Mass Sleep | 30 | 20 | 80 | 4 |
| テレポート・モンスター<br>Teleport Away | 31 | 23 | 80 | 5 |
| スピード<br>Haste Self | 32 | 25 | 70 | 6 |
| 真・感知<br>Detection True | 35 | 30 | 80 | 12 |
| 真・鑑定<br>Identify True | 40 | 35 | 75 | 20 |
| 物体と財宝感知<br>Detect items and Treasure | 9 | 3 | 65 | 5 |
| チャーム・モンスター<br>Charm Monster | 14 | 10 | 80 | 8 |
| 精神感知<br>Sense Minds | 16 | 10 | 60 | 10 |
| 街移動<br>Teleport to town | 22 | 40 | 80 | 20 |
| 自己分析<br>Self Knowledge | 17 | 20 | 80 | 20 |
| テレポート・レベル<br>Teleport Level | 18 | 17 | 60 | 30 |
| 帰還の呪文<br>Word of Recall | 30 | 35 | 75 | 15 |
| 次元の扉<br>Dimension Door | 44 | 45 | 70 | 100 |
| 調査<br>Probing | 15 | 15 | 40 | 10 |
| 爆発のルーン<br>Explosive Rune | 28 | 33 | 80 | 60 |
| 念動力<br>Telekinesis | 20 | 20 | 70 | 50 |
| 千里眼<br>Clairvoyance | 37 | 40 | 80 | 100 |
| 魅了の視線<br>Charm monsters | 44 | 45 | 80 | 80 |
| 錬金術<br>Alchemy | 45 | 50 | 70 | 100 |
| 怪物追放<br>Banishment | 49 | 50 | 70 | 100 |
| 無傷の球<br>Globe of Invulnerability | 99 | 0 | 0 | 0 |

### 暗黒/Death

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 無生命感知<br>Detect Unlife | 5 | 3 | 40 | 1 |
| 呪殺弾<br>Malediction | 7 | 4 | 40 | 1 |
| 邪悪感知<br>Detect Evil | 9 | 5 | 50 | 1 |
| 悪臭雲<br>Stinking Cloud | 13 | 7 | 60 | 1 |
| 黒い眠り<br>Black Sleep | 15 | 7 | 80 | 1 |
| 耐毒<br>Resist Poison | 17 | 15 | 80 | 1 |
| 恐慌<br>Horrify | 19 | 17 | 30 | 1 |
| アンデッド従属<br>Enslave Undead | 19 | 19 | 30 | 1 |
| エントロピーの球<br>Orb of Entropy | 21 | 21 | 60 | 3 |
| 地獄の矢<br>Nether Bolt | 23 | 23 | 75 | 4 |
| 殺戮雲<br>Cloud kill | 27 | 25 | 75 | 4 |
| モンスター消滅<br>Genocide One | 31 | 30 | 85 | 5 |
| 毒の刃<br>Poison Branding | 35 | 80 | 75 | 5 |
| 吸血の矢<br>Vampiric Bolt | 40 | 40 | 75 | 4 |
| 反魂の術<br>Animate dead | 99 | 0 | 0 | 0 |
| 抹殺<br>Genocide | 99 | 0 | 0 | 0 |
| 狂戦士化<br>Berserk | 20 | 25 | 80 | 100 |
| 悪霊召喚<br>Invoke Spirits | 23 | 20 | 40 | 20 |
| 暗黒の矢<br>Dark Bolt | 28 | 28 | 75 | 25 |
| 狂乱戦士<br>Battle Frenzy | 32 | 32 | 80 | 50 |
| 吸血の刃<br>Vampiric Branding | 46 | 100 | 90 | 100 |
| 吸血の連矢<br>Vampiric Bolts | 48 | 45 | 75 | 40 |
| 死の言魂<br>Nether Wave | 99 | 0 | 0 | 0 |
| 暗黒の嵐<br>Darkness Storm | 50 | 50 | 75 | 50 |
| 死の光線<br>Death Ray | 30 | 30 | 80 | 50 |
| 死者召喚<br>Raise the Dead | 31 | 80 | 80 | 250 |
| 死者の秘伝<br>Secrets of the Dead | 32 | 40 | 90 | 150 |
| 吸血鬼変化<br>Polymorph Vampire | 41 | 55 | 80 | 200 |
| 経験値復活<br>Restore Life | 99 | 0 | 0 | 0 |
| 周辺抹殺<br>Mass Genocide | 99 | 0 | 0 | 0 |
| 地獄の劫火<br>Hellfire | 99 | 0 | 0 | 0 |
| 幽体化<br>Wraithform | 50 | 125 | 90 | 250 |

### トランプ/Trump

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| ショート・テレポート<br>Phase Door | 5 | 2 | 25 | 3 |
| 蜘蛛のカード<br>Trump Spiders | 7 | 5 | 25 | 4 |
| シャッフル<br>Shuffle | 9 | 7 | 37 | 8 |
| フロア・リセット<br>Reset Recall | 11 | 9 | 40 | 8 |
| テレポート<br>Teleport | 13 | 11 | 20 | 4 |
| 感知のカード<br>Trump Spying | 15 | 15 | 30 | 6 |
| テレポート・モンスター<br>Teleport Away | 19 | 20 | 30 | 5 |
| 動物のカード<br>Trump Animals | 22 | 21 | 30 | 8 |
| 移動のカード<br>Trump Reach | 25 | 22 | 40 | 8 |
| カミカゼのカード<br>Trump Kamikaze | 28 | 23 | 35 | 9 |
| 幻霊召喚<br>Phantasmal Servant | 30 | 26 | 30 | 8 |
| スピード・モンスター<br>Haste Monster | 35 | 35 | 40 | 12 |
| テレポート・レベル<br>Teleport Level | 39 | 38 | 35 | 10 |
| 次元の扉<br>Dimension Door | 41 | 40 | 45 | 12 |
| 帰還の呪文<br>Word of Recall | 46 | 44 | 40 | 15 |
| 怪物追放<br>Banish | 49 | 50 | 35 | 12 |
| 位置交換のカード<br>Swap Position | 26 | 40 | 80 | 40 |
| アンデッドのカード<br>Trump Undead | 30 | 30 | 35 | 25 |
| 爬虫類のカード<br>Trump Reptile | 33 | 30 | 35 | 30 |
| モンスターのカード<br>Trump Monsters | 35 | 32 | 35 | 9 |
| ハウンドのカード<br>Trump Hounds | 38 | 33 | 35 | 35 |
| トランプの刃<br>Trump Branding | 42 | 90 | 40 | 100 |
| 人間トランプ<br>Living Trump | 45 | 150 | 45 | 250 |
| サイバーデーモンのカード<br>Trump Cyberdemon | 99 | 0 | 0 | 0 |
| 予見のカード<br>Trump Divination | 35 | 30 | 30 | 50 |
| 知識のカード<br>Trump Lore | 42 | 65 | 45 | 100 |
| 回復モンスター<br>Heal Monster | 44 | 70 | 40 | 150 |
| ドラゴンのカード<br>Trump Dragon | 46 | 100 | 40 | 150 |
| 隕石のカード<br>Trump Meteor | 46 | 60 | 70 | 75 |
| デーモンのカード<br>Trump Demon | 49 | 125 | 40 | 150 |
| 地獄のカード<br>Trump Greater Undead | 99 | 0 | 0 | 0 |
| 古代ドラゴンのカード<br>Trump Ancient Dragon | 99 | 0 | 0 | 0 |

### 秘術/Arcane

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 電撃<br>Zap | 1 | 1 | 20 | 4 |
| 魔法の施錠<br>Wizard Lock | 1 | 1 | 33 | 5 |
| 透明体感知<br>Detect Invisibility | 1 | 1 | 33 | 4 |
| モンスター感知<br>Detect Monsters | 2 | 1 | 33 | 5 |
| ショート・テレポート<br>Blink | 2 | 2 | 33 | 5 |
| ライト・エリア<br>Light Area | 4 | 4 | 40 | 6 |
| 罠と扉 破壊<br>Trap & Door Destruction | 5 | 5 | 33 | 7 |
| 軽傷の治癒<br>Cure Light Wounds | 6 | 7 | 44 | 5 |
| 罠と扉 感知<br>Detect Doors & Traps | 7 | 6 | 40 | 7 |
| 燃素<br>Phlogiston | 8 | 8 | 60 | 7 |
| 財宝感知<br>Detect Treasure | 9 | 8 | 50 | 6 |
| 魔法 感知<br>Detect Enchantment | 9 | 9 | 50 | 6 |
| アイテム感知<br>Detect Objects | 9 | 9 | 50 | 6 |
| 解毒<br>Cure Poison | 11 | 10 | 50 | 6 |
| 耐冷<br>Resist Cold | 12 | 12 | 50 | 5 |
| 耐火<br>Resist Fire | 13 | 12 | 50 | 5 |
| 耐電<br>Resist Lightning | 14 | 13 | 50 | 5 |
| 耐酸<br>Resist Acid | 15 | 13 | 50 | 5 |
| 重傷の治癒<br>Cure Medium Wounds | 16 | 15 | 45 | 6 |
| テレポート<br>Teleport | 18 | 15 | 45 | 8 |
| 鑑定<br>Identify | 21 | 20 | 50 | 25 |
| 岩石溶解<br>Stone to Mud | 23 | 15 | 60 | 9 |
| 閃光<br>Ray of Light | 27 | 20 | 60 | 9 |
| 空腹充足<br>Satisfy Hunger | 30 | 25 | 70 | 12 |
| 透明視認<br>See Invisible | 30 | 20 | 60 | 13 |
| エレメンタル召喚<br>Conjure Elemental | 33 | 50 | 90 | 30 |
| テレポート・レベル<br>Teleport Level | 36 | 35 | 70 | 25 |
| テレポート・モンスター<br>Teleport Away | 41 | 30 | 70 | 25 |
| 元素の球<br>Elemental Ball | 42 | 50 | 80 | 30 |
| 全感知<br>Detection | 43 | 30 | 65 | 40 |
| 帰還の呪文<br>Word of Recall | 46 | 50 | 70 | 50 |
| 千里眼<br>Clairvoyance | 49 | 100 | 80 | 200 |

### 匠/Craft

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 赤外線視力<br>Infravision | 5 | 2 | 40 | 2 |
| 回復力強化<br>Regeneration | 7 | 3 | 40 | 2 |
| 空腹充足<br>Satisfy Hunger | 8 | 5 | 45 | 1 |
| 耐冷気<br>Resist Cold | 11 | 10 | 50 | 2 |
| 耐火炎<br>Resist Fire | 13 | 10 | 50 | 2 |
| 士気高揚<br>Heroism | 15 | 12 | 55 | 3 |
| 耐電撃<br>Resist Lightning | 18 | 10 | 50 | 2 |
| 耐酸<br>Resist Acid | 20 | 10 | 50 | 2 |
| 透明視認<br>See Invisibility | 23 | 18 | 55 | 2 |
| 解呪<br>Remove Curse | 27 | 20 | 60 | 2 |
| 耐毒<br>Resist Poison | 28 | 24 | 65 | 3 |
| 狂戦士化<br>Berserk | 30 | 27 | 75 | 40 |
| 自己分析<br>Self Knowledge | 25 | 22 | 70 | 25 |
| 対邪悪結界<br>Protection from Evil | 35 | 35 | 70 | 2 |
| 癒し<br>Cure | 99 | 0 | 0 | 0 |
| 魔法剣<br>Mana Branding | 50 | 90 | 85 | 25 |
| テレパシー<br>Telepathy | 23 | 23 | 60 | 6 |
| 肌石化<br>Stone Skin | 24 | 18 | 80 | 60 |
| 全耐性<br>Resistance | 28 | 30 | 90 | 30 |
| スピード<br>Haste Self | 32 | 25 | 70 | 5 |
| 壁抜け<br>Walk through Wall | 37 | 65 | 80 | 25 |
| 盾磨き<br>Polish Shield | 41 | 90 | 90 | 75 |
| ゴーレム製造<br>Create Golem | 48 | 120 | 95 | 100 |
| 魔法の鎧<br>Magical armor | 99 | 0 | 0 | 0 |
| 装備無力化<br>Remove Enchantment | 24 | 24 | 75 | 25 |
| 呪い粉砕<br>Remove All Curse | 37 | 40 | 80 | 75 |
| 完全なる知識<br>Knowledge True | 42 | 60 | 90 | 100 |
| 武器強化<br>Enchant Weapon | 42 | 80 | 80 | 100 |
| 防具強化<br>Enchant Armor | 43 | 100 | 80 | 100 |
| 武器属性付与<br>Brand Weapon | 46 | 120 | 80 | 125 |
| 人間トランプ<br>Living Trump | 49 | 150 | 90 | 125 |
| 属性への免疫<br>Immunity | 99 | 0 | 0 | 0 |

## レンジャー/Ranger

### 仙術/Sorcery

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Monsters | 3 | 2 | 35 | 2 |
| ショート・テレポート<br>Phase Door | 3 | 3 | 35 | 2 |
| 罠と扉感知<br>Detect Doors and Traps | 5 | 4 | 40 | 2 |
| ライト・エリア<br>Light Area | 7 | 4 | 40 | 2 |
| パニック・モンスター<br>Confuse Monster | 9 | 6 | 40 | 2 |
| テレポート<br>Teleport | 11 | 8 | 45 | 2 |
| スリープ・モンスター<br>Sleep Monster | 13 | 8 | 40 | 3 |
| 魔力充填<br>Recharging | 17 | 17 | 90 | 4 |
| 魔法の地図<br>Magic Mapping | 20 | 19 | 85 | 4 |
| 鑑定<br>Identify | 23 | 25 | 90 | 3 |
| スロウ・モンスター<br>Slow Monster | 25 | 25 | 60 | 3 |
| 周辺スリープ<br>Mass Sleep | 27 | 25 | 85 | 3 |
| テレポート・モンスター<br>Teleport Away | 31 | 27 | 70 | 3 |
| スピード<br>Haste Self | 34 | 35 | 70 | 4 |
| 真・感知<br>Detection True | 38 | 37 | 70 | 8 |
| 真・鑑定<br>Identify True | 42 | 40 | 90 | 10 |
| 物体と財宝感知<br>Detect items and Treasure | 15 | 7 | 75 | 20 |
| チャーム・モンスター<br>Charm Monster | 17 | 17 | 70 | 25 |
| 精神感知<br>Sense Minds | 19 | 25 | 65 | 20 |
| 街移動<br>Teleport to town | 22 | 40 | 70 | 40 |
| 自己分析<br>Self Knowledge | 23 | 25 | 60 | 20 |
| テレポート・レベル<br>Teleport Level | 27 | 27 | 60 | 15 |
| 帰還の呪文<br>Word of Recall | 35 | 35 | 75 | 13 |
| 次元の扉<br>Dimension Door | 47 | 50 | 80 | 100 |
| 調査<br>Probing | 20 | 20 | 45 | 5 |
| 爆発のルーン<br>Explosive Rune | 26 | 40 | 80 | 60 |
| 念動力<br>Telekinesis | 27 | 27 | 70 | 50 |
| 千里眼<br>Clairvoyance | 40 | 40 | 95 | 120 |
| 魅了の視線<br>Charm monsters | 45 | 50 | 80 | 100 |
| 錬金術<br>Alchemy | 50 | 50 | 90 | 175 |
| 怪物追放<br>Banishment | 99 | 0 | 0 | 0 |
| 無傷の球<br>Globe of Invulnerability | 99 | 0 | 0 | 0 |

### 自然/Nature

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Creatures | 3 | 1 | 35 | 2 |
| 稲妻<br>Lightning | 4 | 3 | 40 | 2 |
| 罠と扉感知<br>Detect Doors and Traps | 4 | 4 | 40 | 3 |
| 食糧生成<br>Produce Food | 5 | 7 | 55 | 2 |
| 日の光<br>Daylight | 6 | 7 | 50 | 3 |
| 動物習し<br>Animal Taming | 7 | 7 | 50 | 3 |
| 環境への耐性<br>Resist Environment | 8 | 7 | 50 | 3 |
| 傷と毒治療<br>Cure Wounds & Poison | 9 | 7 | 45 | 3 |
| 岩石溶解<br>Stone to Mud | 9 | 7 | 80 | 4 |
| アイス・ボルト<br>Frost Bolt | 10 | 7 | 40 | 3 |
| 自然の覚醒<br>Nature Awareness | 11 | 9 | 40 | 4 |
| ファイア・ボルト<br>Fire Bolt | 12 | 9 | 55 | 4 |
| 太陽光線<br>Ray of Sunlight | 14 | 9 | 55 | 4 |
| 足かせ<br>Entangle | 18 | 20 | 65 | 8 |
| 動物召喚<br>Summon Animal | 23 | 23 | 65 | 10 |
| 薬草治療<br>Herbal Healing | 40 | 60 | 90 | 50 |
| 階段生成<br>Stair Building | 12 | 12 | 50 | 25 |
| 肌石化<br>Stone Skin | 14 | 15 | 70 | 60 |
| 真・耐性<br>Resistance True | 20 | 30 | 85 | 70 |
| 森林創造<br>Forest Creation | 22 | 24 | 80 | 30 |
| 動物友和<br>Animal Friendship | 35 | 30 | 80 | 75 |
| 試金石<br>Stone Tell | 38 | 40 | 90 | 200 |
| 石の壁<br>Wall of Stone | 40 | 55 | 90 | 250 |
| 腐食防止<br>Protect from Corrosion | 42 | 80 | 90 | 250 |
| 地震<br>Earthquake | 25 | 28 | 60 | 150 |
| カマイタチ<br>Whirlwind | 26 | 26 | 60 | 100 |
| ブリザード<br>Blizzard | 30 | 27 | 75 | 35 |
| 稲妻嵐<br>Lightning Storm | 32 | 29 | 75 | 35 |
| 渦潮<br>Whirlpool | 36 | 33 | 75 | 45 |
| 陽光召喚<br>Call Sunlight | 40 | 35 | 75 | 100 |
| 精霊の刃<br>Elemental Branding | 41 | 80 | 95 | 250 |
| 自然の脅威<br>Nature's Wrath | 42 | 80 | 75 | 150 |

### カオス/Chaos

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 3 | 1 | 20 | 1 |
| トラップ/ドア破壊<br>Trap / Door Destruction | 3 | 3 | 35 | 2 |
| 閃光<br>Flash of Light | 5 | 3 | 35 | 2 |
| 混乱の手<br>Touch of Confusion | 7 | 5 | 45 | 2 |
| 魔力炸裂<br>Mana Burst | 14 | 12 | 40 | 2 |
| ファイア・ボルト<br>Fire Bolt | 20 | 16 | 50 | 6 |
| 力の拳<br>Fist of Force | 25 | 21 | 60 | 3 |
| テレポート<br>Teleport Self | 25 | 22 | 60 | 3 |
| ワンダー<br>Wonder | 27 | 23 | 60 | 5 |
| カオス・ボルト<br>Chaos Bolt | 30 | 25 | 60 | 8 |
| ソニック・ブーム<br>Sonic Boom | 33 | 30 | 70 | 13 |
| 破滅の矢<br>Doom Bolt | 35 | 31 | 70 | 10 |
| ファイア・ボール<br>Fire Ball | 37 | 35 | 75 | 15 |
| テレポート・アウェイ<br>Teleport Other | 39 | 29 | 65 | 5 |
| 破壊の言葉<br>Word of Destruction | 43 | 30 | 95 | 15 |
| ログルス発動<br>Invoke Logrus | 48 | 50 | 85 | 30 |
| 他者変容<br>Polymorph Other | 22 | 20 | 60 | 30 |
| 連鎖稲妻<br>Chain Lightning | 25 | 25 | 70 | 20 |
| 魔力封入<br>Arcane Binding | 28 | 25 | 80 | 45 |
| 原子分解<br>Disintegrate | 35 | 32 | 70 | 35 |
| 現実変容<br>Alter Reality | 38 | 35 | 85 | 150 |
| マジック・ロケット<br>Magic Rocket | 50 | 50 | 90 | 150 |
| 混沌の刃<br>Chaos Branding | 48 | 100 | 90 | 250 |
| 悪魔召喚<br>Summon Demon | 99 | 0 | 0 | 0 |
| 重力光線<br>Beam of Gravity | 33 | 33 | 66 | 8 |
| 流星群<br>Meteor Swarm | 40 | 45 | 85 | 35 |
| 焔の一撃<br>Flame Strike | 42 | 42 | 75 | 42 |
| 混沌召来<br>Call Chaos | 48 | 48 | 85 | 100 |
| 自己変容<br>Polymorph Self | 42 | 75 | 95 | 250 |
| 魔力の嵐<br>Mana Storm | 99 | 0 | 0 | 0 |
| ログルスのブレス<br>Breathe Logrus | 99 | 0 | 0 | 0 |
| 虚無召来<br>Call the Void | 99 | 0 | 0 | 0 |

### 暗黒/Death

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 無生命感知<br>Detect Unlife | 5 | 2 | 40 | 3 |
| 呪殺弾<br>Malediction | 5 | 3 | 40 | 3 |
| 邪悪感知<br>Detect Evil | 7 | 4 | 50 | 3 |
| 悪臭雲<br>Stinking Cloud | 9 | 5 | 40 | 3 |
| 黒い眠り<br>Black Sleep | 11 | 8 | 40 | 3 |
| 耐毒<br>Resist Poison | 17 | 25 | 75 | 4 |
| 恐慌<br>Horrify | 19 | 19 | 50 | 3 |
| アンデッド従属<br>Enslave Undead | 22 | 22 | 50 | 3 |
| エントロピーの球<br>Orb of Entropy | 24 | 24 | 55 | 3 |
| 地獄の矢<br>Nether Bolt | 26 | 26 | 50 | 3 |
| 殺戮雲<br>Cloud kill | 28 | 28 | 75 | 4 |
| モンスター消滅<br>Genocide One | 34 | 35 | 85 | 10 |
| 毒の刃<br>Poison Branding | 42 | 85 | 80 | 5 |
| 吸血の矢<br>Vampiric Bolt | 43 | 50 | 90 | 75 |
| 反魂の術<br>Animate dead | 44 | 39 | 76 | 50 |
| 抹殺<br>Genocide | 99 | 0 | 0 | 0 |
| 狂戦士化<br>Berserk | 25 | 30 | 80 | 125 |
| 悪霊召喚<br>Invoke Spirits | 25 | 25 | 80 | 100 |
| 暗黒の矢<br>Dark Bolt | 27 | 27 | 40 | 40 |
| 狂乱戦士<br>Battle Frenzy | 41 | 60 | 80 | 150 |
| 吸血の刃<br>Vampiric Branding | 45 | 100 | 90 | 9 |
| 吸血の連矢<br>Vampiric Bolts | 45 | 50 | 60 | 100 |
| 死の言魂<br>Nether Wave | 47 | 45 | 80 | 100 |
| 暗黒の嵐<br>Darkness Storm | 99 | 0 | 0 | 0 |
| 死の光線<br>Death Ray | 35 | 35 | 75 | 50 |
| 死者召喚<br>Raise the Dead | 38 | 90 | 80 | 100 |
| 死者の秘伝<br>Secrets of the Dead | 40 | 45 | 95 | 200 |
| 吸血鬼変化<br>Polymorph Vampire | 48 | 50 | 30 | 75 |
| 経験値復活<br>Restore Life | 99 | 0 | 0 | 0 |
| 周辺抹殺<br>Mass Genocide | 99 | 0 | 0 | 0 |
| 地獄の劫火<br>Hellfire | 99 | 0 | 0 | 0 |
| 幽体化<br>Wraithform | 99 | 0 | 0 | 0 |

### トランプ/Trump

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| ショート・テレポート<br>Phase Door | 3 | 1 | 25 | 3 |
| 蜘蛛のカード<br>Trump Spiders | 6 | 6 | 25 | 4 |
| シャッフル<br>Shuffle | 9 | 7 | 37 | 8 |
| フロア・リセット<br>Reset Recall | 10 | 8 | 40 | 8 |
| テレポート<br>Teleport | 13 | 10 | 20 | 4 |
| 感知のカード<br>Trump Spying | 17 | 17 | 30 | 6 |
| テレポート・モンスター<br>Teleport Away | 20 | 20 | 30 | 5 |
| 動物のカード<br>Trump Animals | 23 | 22 | 30 | 8 |
| 移動のカード<br>Trump Reach | 24 | 22 | 40 | 8 |
| カミカゼのカード<br>Trump Kamikaze | 27 | 23 | 35 | 9 |
| 幻霊召喚<br>Phantasmal Servant | 30 | 26 | 30 | 8 |
| スピード・モンスター<br>Haste Monster | 35 | 33 | 40 | 12 |
| テレポート・レベル<br>Teleport Level | 39 | 38 | 35 | 10 |
| 次元の扉<br>Dimension Door | 42 | 40 | 45 | 12 |
| 帰還の呪文<br>Word of Recall | 45 | 42 | 40 | 15 |
| 怪物追放<br>Banish | 99 | 0 | 0 | 0 |
| 位置交換のカード<br>Swap Position | 25 | 40 | 70 | 40 |
| アンデッドのカード<br>Trump Undead | 28 | 26 | 35 | 25 |
| 爬虫類のカード<br>Trump Reptile | 31 | 30 | 35 | 30 |
| モンスターのカード<br>Trump Monsters | 36 | 32 | 35 | 9 |
| ハウンドのカード<br>Trump Hounds | 36 | 33 | 35 | 35 |
| トランプの刃<br>Trump Branding | 41 | 80 | 40 | 100 |
| 人間トランプ<br>Living Trump | 44 | 120 | 45 | 250 |
| サイバーデーモンのカード<br>Trump Cyberdemon | 99 | 0 | 0 | 0 |
| 予見のカード<br>Trump Divination | 35 | 33 | 30 | 50 |
| 知識のカード<br>Trump Lore | 40 | 65 | 45 | 100 |
| 回復モンスター<br>Heal Monster | 44 | 65 | 45 | 100 |
| ドラゴンのカード<br>Trump Dragon | 48 | 95 | 40 | 150 |
| 隕石のカード<br>Trump Meteor | 46 | 60 | 70 | 100 |
| デーモンのカード<br>Trump Demon | 99 | 0 | 0 | 0 |
| 地獄のカード<br>Trump Greater Undead | 99 | 0 | 0 | 0 |
| 古代ドラゴンのカード<br>Trump Ancient Dragon | 99 | 0 | 0 | 0 |

### 秘術/Arcane

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 電撃<br>Zap | 3 | 2 | 20 | 4 |
| 魔法の施錠<br>Wizard Lock | 3 | 2 | 33 | 5 |
| 透明体感知<br>Detect Invisibility | 4 | 3 | 33 | 4 |
| モンスター感知<br>Detect Monsters | 4 | 3 | 33 | 5 |
| ショート・テレポート<br>Blink | 5 | 4 | 33 | 5 |
| ライト・エリア<br>Light Area | 6 | 6 | 40 | 6 |
| 罠と扉 破壊<br>Trap & Door Destruction | 7 | 7 | 33 | 7 |
| 軽傷の治癒<br>Cure Light Wounds | 8 | 8 | 44 | 5 |
| 罠と扉 感知<br>Detect Doors & Traps | 9 | 9 | 40 | 7 |
| 燃素<br>Phlogiston | 10 | 10 | 60 | 7 |
| 財宝感知<br>Detect Treasure | 11 | 11 | 50 | 6 |
| 魔法 感知<br>Detect Enchantment | 12 | 12 | 50 | 6 |
| アイテム感知<br>Detect Objects | 14 | 13 | 50 | 6 |
| 解毒<br>Cure Poison | 15 | 14 | 50 | 6 |
| 耐冷<br>Resist Cold | 16 | 15 | 50 | 5 |
| 耐火<br>Resist Fire | 17 | 16 | 50 | 5 |
| 耐電<br>Resist Lightning | 18 | 17 | 50 | 5 |
| 耐酸<br>Resist Acid | 19 | 18 | 50 | 5 |
| 重傷の治癒<br>Cure Medium Wounds | 20 | 19 | 33 | 6 |
| テレポート<br>Teleport | 22 | 20 | 50 | 8 |
| 鑑定<br>Identify | 25 | 29 | 60 | 25 |
| 岩石溶解<br>Stone to Mud | 27 | 26 | 60 | 9 |
| 閃光<br>Ray of Light | 29 | 27 | 60 | 9 |
| 空腹充足<br>Satisfy Hunger | 33 | 30 | 70 | 12 |
| 透明視認<br>See Invisible | 35 | 33 | 60 | 13 |
| エレメンタル召喚<br>Conjure Elemental | 38 | 36 | 80 | 40 |
| テレポート・レベル<br>Teleport Level | 42 | 38 | 80 | 25 |
| テレポート・モンスター<br>Teleport Away | 46 | 40 | 70 | 25 |
| 元素の球<br>Elemental Ball | 47 | 42 | 66 | 30 |
| 全感知<br>Detection | 48 | 44 | 80 | 40 |
| 帰還の呪文<br>Word of Recall | 49 | 65 | 70 | 50 |
| 千里眼<br>Clairvoyance | 99 | 0 | 0 | 0 |

### 悪魔/Daemon

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 3 | 1 | 20 | 1 |
| 無生命感知<br>Detect Unlife | 4 | 3 | 35 | 2 |
| 邪なる祝福<br>Evil Bless | 6 | 4 | 35 | 2 |
| 耐火炎<br>Resist Fire | 7 | 8 | 45 | 2 |
| ファイア・ボルト<br>Fire Bolt | 13 | 10 | 60 | 3 |
| 古代の死霊召喚<br>Summon Manes | 17 | 15 | 60 | 3 |
| 地獄球<br>Nether Ball | 21 | 25 | 60 | 5 |
| 士気高揚<br>Raise the Morale | 24 | 14 | 66 | 2 |
| ビジョン<br>Vision | 29 | 26 | 70 | 13 |
| 耐地獄<br>Resist Nether | 32 | 30 | 70 | 10 |
| プラズマ・ボルト<br>Plasma bolt | 35 | 31 | 75 | 15 |
| ファイア・ボール<br>Fire Ball | 37 | 31 | 70 | 15 |
| 炎の刃<br>Fire Branding | 38 | 80 | 95 | 20 |
| 地獄の波動<br>Nether Wave | 41 | 25 | 70 | 35 |
| 堕落<br>Corrupt | 44 | 60 | 80 | 15 |
| デーモン召喚<br>Summon Demon | 47 | 100 | 90 | 30 |
| 悪魔の目<br>Devilish Eye | 18 | 18 | 60 | 30 |
| 悪魔のクローク<br>Devil Cloak | 22 | 25 | 70 | 20 |
| 溶岩流<br>Lava Flow | 37 | 38 | 80 | 45 |
| プラズマ球<br>Plasma Ball | 40 | 42 | 80 | 150 |
| 悪魔変化<br>Polymorph Demon | 41 | 60 | 80 | 150 |
| 火炎破<br>Fireblast | 45 | 50 | 60 | 35 |
| サキュバスの接吻<br>Succubus's Kiss | 48 | 48 | 80 | 42 |
| 破滅の手<br>Doom Hand | 99 | 0 | 0 | 0 |
| 不滅の肉体<br>Immortal Body | 35 | 35 | 85 | 35 |
| 狂気の円環<br>Insanity Circle | 45 | 55 | 85 | 200 |
| ペット爆破<br>Explode Pets | 50 | 70 | 85 | 100 |
| グレーターデーモン召喚<br>Summon Greater Demon | 99 | 0 | 0 | 0 |
| 炎の嵐<br>Fire Storm | 99 | 0 | 0 | 0 |
| 地獄嵐<br>Nether Storm | 99 | 0 | 0 | 0 |
| 深淵招来<br>Call the Abyss | 99 | 0 | 0 | 0 |
| 魔王変化<br>Polymorph Demonlord | 99 | 0 | 0 | 0 |

## パラディン/Paladin

### 暗黒/Death

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 無生命感知<br>Detect Unlife | 1 | 1 | 25 | 4 |
| 呪殺弾<br>Malediction | 3 | 2 | 25 | 4 |
| 邪悪感知<br>Detect Evil | 4 | 3 | 25 | 4 |
| 悪臭雲<br>Stinking Cloud | 6 | 5 | 27 | 4 |
| 黒い眠り<br>Black Sleep | 8 | 8 | 30 | 4 |
| 耐毒<br>Resist Poison | 10 | 11 | 75 | 6 |
| 恐慌<br>Horrify | 12 | 12 | 30 | 4 |
| アンデッド従属<br>Enslave Undead | 15 | 15 | 40 | 5 |
| エントロピーの球<br>Orb of Entropy | 17 | 17 | 40 | 5 |
| 地獄の矢<br>Nether Bolt | 19 | 19 | 30 | 4 |
| 殺戮雲<br>Cloud kill | 23 | 23 | 50 | 10 |
| モンスター消滅<br>Genocide One | 35 | 35 | 60 | 30 |
| 毒の刃<br>Poison Branding | 38 | 75 | 90 | 16 |
| 吸血の矢<br>Vampiric Bolt | 46 | 40 | 80 | 70 |
| 反魂の術<br>Animate dead | 45 | 38 | 70 | 50 |
| 抹殺<br>Genocide | 47 | 35 | 95 | 100 |
| 狂戦士化<br>Berserk | 15 | 20 | 80 | 180 |
| 悪霊召喚<br>Invoke Spirits | 15 | 20 | 80 | 30 |
| 暗黒の矢<br>Dark Bolt | 18 | 20 | 30 | 15 |
| 狂乱戦士<br>Battle Frenzy | 38 | 53 | 80 | 150 |
| 吸血の刃<br>Vampiric Branding | 40 | 100 | 60 | 16 |
| 吸血の連矢<br>Vampiric Bolts | 42 | 40 | 70 | 100 |
| 死の言魂<br>Nether Wave | 44 | 40 | 60 | 125 |
| 暗黒の嵐<br>Darkness Storm | 48 | 50 | 80 | 200 |
| 死の光線<br>Death Ray | 30 | 35 | 75 | 50 |
| 死者召喚<br>Raise the Dead | 36 | 85 | 90 | 200 |
| 死者の秘伝<br>Secrets of the Dead | 38 | 45 | 95 | 250 |
| 吸血鬼変化<br>Polymorph Vampire | 45 | 45 | 70 | 40 |
| 経験値復活<br>Restore Life | 47 | 52 | 75 | 150 |
| 周辺抹殺<br>Mass Genocide | 48 | 75 | 85 | 100 |
| 地獄の劫火<br>Hellfire | 50 | 115 | 95 | 250 |
| 幽体化<br>Wraithform | 50 | 111 | 95 | 250 |

### 破邪/Crusade

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 光のしずく<br>Drip of Light | 1 | 1 | 20 | 4 |
| 邪悪存在感知<br>Detect Evil | 3 | 1 | 30 | 4 |
| 開かれた道<br>Unbarring Ways | 8 | 8 | 33 | 4 |
| 耐光耐暗<br>Resist Lite and Dark | 10 | 11 | 75 | 4 |
| 懲罰<br>Punishment | 12 | 14 | 55 | 6 |
| 入口<br>Portal | 13 | 12 | 50 | 2 |
| 身体浄化<br>Purify | 17 | 12 | 55 | 4 |
| 解呪<br>Remove Curse | 27 | 25 | 80 | 5 |
| 士気高揚<br>Heroism | 10 | 10 | 66 | 8 |
| 邪悪飛ばし<br>Scatter Evil | 18 | 18 | 50 | 8 |
| 聖なる光球<br>Holy Orb | 22 | 19 | 55 | 4 |
| 啓明<br>Revelation | 11 | 11 | 50 | 8 |
| 対邪悪結界<br>Protection from Evil | 34 | 28 | 65 | 10 |
| 呪い退散<br>Dispel Curse | 35 | 45 | 80 | 10 |
| 太陽の槍<br>Sunlance | 39 | 40 | 75 | 15 |
| 聖なる御言葉<br>Holy Word | 40 | 40 | 85 | 20 |
| 聖なるオーラ<br>Holy Aura | 25 | 21 | 65 | 70 |
| 悪魔祓い<br>Exorcism | 34 | 60 | 80 | 50 |
| 聖なる刃<br>Holy Blade | 38 | 80 | 95 | 100 |
| 熾天使の抱擁<br>Seraph's Embrace | 38 | 55 | 80 | 70 |
| 裁きの雷<br>Judgment Thunder | 41 | 40 | 60 | 50 |
| 太陽降下<br>Sunfall | 46 | 55 | 80 | 200 |
| 魔力消去<br>Dispel Magic | 47 | 45 | 70 | 250 |
| 天使召喚<br>Summon Angel | 48 | 111 | 85 | 250 |
| 邪悪追放<br>Banish Evil | 36 | 33 | 75 | 100 |
| ハルマゲドン<br>Armageddon | 42 | 40 | 80 | 150 |
| 目には目を<br>An Eye for an Eye | 44 | 50 | 80 | 150 |
| 黒の防御円<br>Circle of Protection Black | 45 | 60 | 85 | 200 |
| 神の怒り<br>Wrath of the God | 47 | 80 | 85 | 200 |
| 神雷<br>Divine Thunder | 47 | 60 | 85 | 250 |
| 神威<br>Divine Intervention | 48 | 100 | 90 | 200 |
| 神性変異<br>Divine Transformation | 50 | 100 | 90 | 250 |

## 魔法戦士/Warrior-Mage

### 生命/Life

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 軽傷の治癒<br>Cure Light Wounds | 2 | 2 | 30 | 4 |
| 祝福<br>Bless | 4 | 4 | 35 | 4 |
| 軽傷<br>Cause Light Wounds | 5 | 5 | 35 | 4 |
| 光の召喚<br>Call Light | 6 | 6 | 35 | 4 |
| 罠 & 隠し扉感知<br>Detect Doors & Traps | 8 | 8 | 35 | 4 |
| 重傷の治癒<br>Cure Medium Wounds | 9 | 9 | 40 | 4 |
| 解毒<br>Cure Poison | 14 | 14 | 40 | 3 |
| 空腹充足<br>Satisfy Hunger | 16 | 16 | 45 | 3 |
| 解呪<br>Remove Curse | 18 | 18 | 45 | 4 |
| 重傷<br>Cause Medium Wounds | 20 | 20 | 50 | 4 |
| 致命傷の治癒<br>Cure Critical Wounds | 22 | 22 | 50 | 4 |
| 耐熱耐寒<br>Resist Heat and Cold | 24 | 24 | 50 | 4 |
| 周辺感知<br>Sense Surroundings | 26 | 26 | 50 | 4 |
| パニック・アンデッド<br>Turn Undead | 28 | 28 | 50 | 4 |
| 体力回復<br>Healing | 33 | 33 | 55 | 5 |
| 結界の紋章<br>Rune of Protection | 40 | 70 | 75 | 5 |
| *解呪*<br>Dispel Curse | 28 | 28 | 50 | 75 |
| 鑑識<br>Perception | 30 | 30 | 70 | 150 |
| アンデッド退散<br>Dispel Undead | 34 | 34 | 60 | 75 |
| 凪の刻<br>Day of the Dove | 36 | 36 | 60 | 75 |
| 致命傷<br>Cause Critical Wounds | 38 | 38 | 70 | 75 |
| 帰還の詔<br>Word of Recall | 42 | 55 | 80 | 115 |
| 真実の祭壇<br>Alter Reality | 45 | 45 | 80 | 125 |
| 真・結界<br>Warding True | 50 | 70 | 80 | 150 |
| 不毛化<br>Sterilization | 10 | 18 | 50 | 40 |
| 全感知<br>Detection | 28 | 28 | 50 | 50 |
| アンデッド消滅<br>Annihilate Undead | 38 | 85 | 80 | 115 |
| 千里眼<br>Clairvoyance | 45 | 90 | 80 | 225 |
| 全復活<br>Restoration | 46 | 90 | 80 | 115 |
| *体力回復*<br>Healing True | 48 | 50 | 80 | 100 |
| 聖なるビジョン<br>Holy Vision | 49 | 100 | 90 | 100 |
| 究極の耐性<br>Ultimate Resistance | 50 | 100 | 80 | 250 |

### 仙術/Sorcery

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Monsters | 1 | 1 | 23 | 4 |
| ショート・テレポート<br>Phase Door | 2 | 2 | 24 | 4 |
| 罠と扉感知<br>Detect Doors and Traps | 3 | 3 | 25 | 1 |
| ライト・エリア<br>Light Area | 4 | 4 | 30 | 1 |
| パニック・モンスター<br>Confuse Monster | 5 | 5 | 30 | 1 |
| テレポート<br>Teleport | 6 | 6 | 35 | 5 |
| スリープ・モンスター<br>Sleep Monster | 7 | 7 | 30 | 4 |
| 魔力充填<br>Recharging | 8 | 8 | 75 | 9 |
| 魔法の地図<br>Magic Mapping | 10 | 9 | 75 | 8 |
| 鑑定<br>Identify | 11 | 10 | 75 | 8 |
| スロウ・モンスター<br>Slow Monster | 12 | 11 | 75 | 7 |
| 周辺スリープ<br>Mass Sleep | 13 | 12 | 50 | 6 |
| テレポート・モンスター<br>Teleport Away | 20 | 15 | 60 | 8 |
| スピード<br>Haste Self | 27 | 18 | 60 | 8 |
| 真・感知<br>Detection True | 33 | 25 | 70 | 15 |
| 真・鑑定<br>Identify True | 40 | 40 | 75 | 20 |
| 物体と財宝感知<br>Detect items and Treasure | 4 | 4 | 25 | 15 |
| チャーム・モンスター<br>Charm Monster | 14 | 12 | 80 | 40 |
| 精神感知<br>Sense Minds | 16 | 14 | 60 | 25 |
| 街移動<br>Teleport to town | 21 | 35 | 70 | 40 |
| 自己分析<br>Self Knowledge | 19 | 19 | 85 | 50 |
| テレポート・レベル<br>Teleport Level | 24 | 22 | 60 | 25 |
| 帰還の呪文<br>Word of Recall | 28 | 28 | 75 | 19 |
| 次元の扉<br>Dimension Door | 44 | 45 | 70 | 100 |
| 調査<br>Probing | 12 | 12 | 40 | 20 |
| 爆発のルーン<br>Explosive Rune | 23 | 28 | 80 | 100 |
| 念動力<br>Telekinesis | 19 | 19 | 75 | 70 |
| 千里眼<br>Clairvoyance | 35 | 45 | 80 | 120 |
| 魅了の視線<br>Charm monsters | 39 | 40 | 60 | 100 |
| 錬金術<br>Alchemy | 46 | 55 | 90 | 175 |
| 怪物追放<br>Banishment | 48 | 50 | 80 | 200 |
| 無傷の球<br>Globe of Invulnerability | 48 | 75 | 85 | 250 |

### 自然/Nature

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Creatures | 2 | 2 | 23 | 4 |
| 稲妻<br>Lightning | 3 | 3 | 25 | 3 |
| 罠と扉感知<br>Detect Doors and Traps | 4 | 4 | 25 | 1 |
| 食糧生成<br>Produce Food | 5 | 5 | 35 | 4 |
| 日の光<br>Daylight | 6 | 6 | 50 | 5 |
| 動物習し<br>Animal Taming | 7 | 7 | 50 | 5 |
| 環境への耐性<br>Resist Environment | 8 | 8 | 50 | 5 |
| 傷と毒治療<br>Cure Wounds & Poison | 9 | 9 | 35 | 4 |
| 岩石溶解<br>Stone to Mud | 10 | 10 | 40 | 6 |
| アイス・ボルト<br>Frost Bolt | 11 | 11 | 30 | 6 |
| 自然の覚醒<br>Nature Awareness | 12 | 12 | 45 | 6 |
| ファイア・ボルト<br>Fire Bolt | 13 | 13 | 40 | 6 |
| 太陽光線<br>Ray of Sunlight | 14 | 14 | 30 | 5 |
| 足かせ<br>Entangle | 19 | 15 | 65 | 7 |
| 動物召喚<br>Summon Animal | 31 | 31 | 65 | 10 |
| 薬草治療<br>Herbal Healing | 45 | 60 | 85 | 50 |
| 階段生成<br>Stair Building | 12 | 12 | 40 | 44 |
| 肌石化<br>Stone Skin | 15 | 15 | 75 | 120 |
| 真・耐性<br>Resistance True | 20 | 22 | 85 | 60 |
| 森林創造<br>Forest Creation | 25 | 30 | 85 | 40 |
| 動物友和<br>Animal Friendship | 38 | 38 | 85 | 80 |
| 試金石<br>Stone Tell | 40 | 42 | 90 | 200 |
| 石の壁<br>Wall of Stone | 45 | 48 | 75 | 200 |
| 腐食防止<br>Protect from Corrosion | 49 | 95 | 90 | 250 |
| 地震<br>Earthquake | 25 | 25 | 60 | 25 |
| カマイタチ<br>Whirlwind | 27 | 27 | 60 | 25 |
| ブリザード<br>Blizzard | 28 | 28 | 75 | 29 |
| 稲妻嵐<br>Lightning Storm | 33 | 33 | 75 | 35 |
| 渦潮<br>Whirlpool | 38 | 38 | 85 | 65 |
| 陽光召喚<br>Call Sunlight | 41 | 41 | 90 | 100 |
| 精霊の刃<br>Elemental Branding | 45 | 95 | 95 | 250 |
| 自然の脅威<br>Nature's Wrath | 50 | 85 | 65 | 150 |

### カオス/Chaos

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 2 | 2 | 20 | 4 |
| トラップ/ドア破壊<br>Trap / Door Destruction | 3 | 3 | 22 | 4 |
| 閃光<br>Flash of Light | 4 | 4 | 25 | 4 |
| 混乱の手<br>Touch of Confusion | 5 | 5 | 30 | 6 |
| 魔力炸裂<br>Mana Burst | 8 | 8 | 30 | 1 |
| ファイア・ボルト<br>Fire Bolt | 11 | 11 | 45 | 5 |
| 力の拳<br>Fist of Force | 17 | 15 | 45 | 6 |
| テレポート<br>Teleport Self | 18 | 17 | 35 | 5 |
| ワンダー<br>Wonder | 21 | 21 | 45 | 7 |
| カオス・ボルト<br>Chaos Bolt | 23 | 22 | 45 | 9 |
| ソニック・ブーム<br>Sonic Boom | 27 | 25 | 50 | 20 |
| 破滅の矢<br>Doom Bolt | 29 | 30 | 50 | 11 |
| ファイア・ボール<br>Fire Ball | 33 | 33 | 50 | 12 |
| テレポート・アウェイ<br>Teleport Other | 37 | 35 | 60 | 8 |
| 破壊の言葉<br>Word of Destruction | 41 | 40 | 80 | 15 |
| ログルス発動<br>Invoke Logrus | 48 | 50 | 85 | 40 |
| 他者変容<br>Polymorph Other | 12 | 12 | 45 | 9 |
| 連鎖稲妻<br>Chain Lightning | 17 | 16 | 60 | 20 |
| 魔力封入<br>Arcane Binding | 20 | 18 | 80 | 35 |
| 原子分解<br>Disintegrate | 27 | 25 | 60 | 35 |
| 現実変容<br>Alter Reality | 35 | 30 | 85 | 150 |
| マジック・ロケット<br>Magic Rocket | 46 | 46 | 85 | 100 |
| 混沌の刃<br>Chaos Branding | 49 | 95 | 80 | 250 |
| 悪魔召喚<br>Summon Demon | 50 | 111 | 80 | 250 |
| 重力光線<br>Beam of Gravity | 24 | 20 | 66 | 8 |
| 流星群<br>Meteor Swarm | 40 | 35 | 85 | 35 |
| 焔の一撃<br>Flame Strike | 41 | 39 | 75 | 40 |
| 混沌召来<br>Call Chaos | 45 | 55 | 85 | 250 |
| 自己変容<br>Polymorph Self | 48 | 48 | 80 | 150 |
| 魔力の嵐<br>Mana Storm | 49 | 60 | 85 | 200 |
| ログルスのブレス<br>Breathe Logrus | 50 | 100 | 80 | 250 |
| 虚無召来<br>Call the Void | 50 | 100 | 85 | 250 |

### 暗黒/Death

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 無生命感知<br>Detect Unlife | 1 | 1 | 25 | 4 |
| 呪殺弾<br>Malediction | 2 | 2 | 25 | 4 |
| 邪悪感知<br>Detect Evil | 3 | 3 | 25 | 4 |
| 悪臭雲<br>Stinking Cloud | 4 | 4 | 27 | 3 |
| 黒い眠り<br>Black Sleep | 7 | 7 | 30 | 4 |
| 耐毒<br>Resist Poison | 9 | 10 | 75 | 6 |
| 恐慌<br>Horrify | 10 | 10 | 30 | 4 |
| アンデッド従属<br>Enslave Undead | 12 | 12 | 30 | 4 |
| エントロピーの球<br>Orb of Entropy | 14 | 14 | 40 | 5 |
| 地獄の矢<br>Nether Bolt | 16 | 16 | 30 | 4 |
| 殺戮雲<br>Cloud kill | 21 | 21 | 50 | 10 |
| モンスター消滅<br>Genocide One | 28 | 28 | 85 | 30 |
| 毒の刃<br>Poison Branding | 35 | 75 | 80 | 30 |
| 吸血の矢<br>Vampiric Bolt | 38 | 35 | 60 | 16 |
| 反魂の術<br>Animate dead | 44 | 55 | 80 | 70 |
| 抹殺<br>Genocide | 46 | 45 | 95 | 25 |
| 狂戦士化<br>Berserk | 10 | 22 | 80 | 180 |
| 悪霊召喚<br>Invoke Spirits | 12 | 18 | 80 | 30 |
| 暗黒の矢<br>Dark Bolt | 14 | 18 | 30 | 15 |
| 狂乱戦士<br>Battle Frenzy | 30 | 30 | 75 | 50 |
| 吸血の刃<br>Vampiric Branding | 42 | 90 | 70 | 90 |
| 吸血の連矢<br>Vampiric Bolts | 43 | 40 | 60 | 125 |
| 死の言魂<br>Nether Wave | 43 | 50 | 70 | 40 |
| 暗黒の嵐<br>Darkness Storm | 45 | 50 | 70 | 200 |
| 死の光線<br>Death Ray | 24 | 24 | 75 | 50 |
| 死者召喚<br>Raise the Dead | 33 | 80 | 75 | 150 |
| 死者の秘伝<br>Secrets of the Dead | 35 | 45 | 95 | 250 |
| 吸血鬼変化<br>Polymorph Vampire | 39 | 55 | 80 | 200 |
| 経験値復活<br>Restore Life | 46 | 55 | 75 | 150 |
| 周辺抹殺<br>Mass Genocide | 48 | 85 | 80 | 100 |
| 地獄の劫火<br>Hellfire | 50 | 110 | 95 | 250 |
| 幽体化<br>Wraithform | 50 | 123 | 95 | 250 |

### トランプ/Trump

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| ショート・テレポート<br>Phase Door | 1 | 1 | 25 | 3 |
| 蜘蛛のカード<br>Trump Spiders | 5 | 5 | 25 | 4 |
| シャッフル<br>Shuffle | 7 | 7 | 37 | 8 |
| フロア・リセット<br>Reset Recall | 8 | 7 | 40 | 8 |
| テレポート<br>Teleport | 10 | 10 | 20 | 4 |
| 感知のカード<br>Trump Spying | 14 | 15 | 30 | 6 |
| テレポート・モンスター<br>Teleport Away | 18 | 18 | 30 | 5 |
| 動物のカード<br>Trump Animals | 21 | 23 | 30 | 8 |
| 移動のカード<br>Trump Reach | 24 | 23 | 40 | 8 |
| カミカゼのカード<br>Trump Kamikaze | 27 | 24 | 35 | 9 |
| 幻霊召喚<br>Phantasmal Servant | 29 | 26 | 30 | 8 |
| スピード・モンスター<br>Haste Monster | 35 | 32 | 40 | 12 |
| テレポート・レベル<br>Teleport Level | 38 | 38 | 35 | 10 |
| 次元の扉<br>Dimension Door | 41 | 40 | 45 | 12 |
| 帰還の呪文<br>Word of Recall | 44 | 42 | 40 | 15 |
| 怪物追放<br>Banish | 48 | 46 | 35 | 12 |
| 位置交換のカード<br>Swap Position | 23 | 35 | 70 | 40 |
| アンデッドのカード<br>Trump Undead | 29 | 27 | 35 | 25 |
| 爬虫類のカード<br>Trump Reptile | 31 | 30 | 35 | 30 |
| モンスターのカード<br>Trump Monsters | 33 | 30 | 35 | 9 |
| ハウンドのカード<br>Trump Hounds | 35 | 33 | 35 | 35 |
| トランプの刃<br>Trump Branding | 40 | 80 | 40 | 100 |
| 人間トランプ<br>Living Trump | 42 | 120 | 45 | 250 |
| サイバーデーモンのカード<br>Trump Cyberdemon | 50 | 135 | 45 | 200 |
| 予見のカード<br>Trump Divination | 33 | 30 | 30 | 50 |
| 知識のカード<br>Trump Lore | 40 | 60 | 45 | 100 |
| 回復モンスター<br>Heal Monster | 42 | 65 | 40 | 150 |
| ドラゴンのカード<br>Trump Dragon | 45 | 95 | 40 | 150 |
| 隕石のカード<br>Trump Meteor | 45 | 50 | 70 | 100 |
| デーモンのカード<br>Trump Demon | 48 | 125 | 40 | 150 |
| 地獄のカード<br>Trump Greater Undead | 49 | 130 | 40 | 200 |
| 古代ドラゴンのカード<br>Trump Ancient Dragon | 50 | 135 | 40 | 220 |

### 秘術/Arcane

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 電撃<br>Zap | 1 | 1 | 15 | 4 |
| 魔法の施錠<br>Wizard Lock | 1 | 1 | 28 | 5 |
| 透明体感知<br>Detect Invisibility | 2 | 1 | 28 | 4 |
| モンスター感知<br>Detect Monsters | 2 | 2 | 28 | 5 |
| ショート・テレポート<br>Blink | 3 | 3 | 28 | 5 |
| ライト・エリア<br>Light Area | 5 | 5 | 35 | 6 |
| 罠と扉 破壊<br>Trap & Door Destruction | 6 | 6 | 40 | 7 |
| 軽傷の治癒<br>Cure Light Wounds | 7 | 6 | 39 | 5 |
| 罠と扉 感知<br>Detect Doors & Traps | 8 | 7 | 35 | 7 |
| 燃素<br>Phlogiston | 9 | 8 | 55 | 7 |
| 財宝感知<br>Detect Treasure | 10 | 9 | 45 | 6 |
| 魔法 感知<br>Detect Enchantment | 11 | 10 | 45 | 6 |
| アイテム感知<br>Detect Objects | 12 | 11 | 45 | 6 |
| 解毒<br>Cure Poison | 13 | 12 | 45 | 6 |
| 耐冷<br>Resist Cold | 14 | 13 | 45 | 5 |
| 耐火<br>Resist Fire | 15 | 14 | 45 | 5 |
| 耐電<br>Resist Lightning | 16 | 15 | 45 | 5 |
| 耐酸<br>Resist Acid | 17 | 16 | 45 | 5 |
| 重傷の治癒<br>Cure Medium Wounds | 18 | 17 | 50 | 6 |
| テレポート<br>Teleport | 19 | 18 | 45 | 8 |
| 鑑定<br>Identify | 22 | 25 | 55 | 25 |
| 岩石溶解<br>Stone to Mud | 24 | 22 | 55 | 9 |
| 閃光<br>Ray of Light | 27 | 24 | 55 | 9 |
| 空腹充足<br>Satisfy Hunger | 29 | 26 | 65 | 12 |
| 透明視認<br>See Invisible | 33 | 30 | 55 | 13 |
| エレメンタル召喚<br>Conjure Elemental | 37 | 32 | 75 | 50 |
| テレポート・レベル<br>Teleport Level | 40 | 36 | 75 | 25 |
| テレポート・モンスター<br>Teleport Away | 42 | 38 | 65 | 25 |
| 元素の球<br>Elemental Ball | 44 | 39 | 61 | 30 |
| 全感知<br>Detection | 46 | 40 | 75 | 40 |
| 帰還の呪文<br>Word of Recall | 47 | 55 | 65 | 50 |
| 千里眼<br>Clairvoyance | 50 | 120 | 75 | 200 |

### 匠/Craft

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 赤外線視力<br>Infravision | 2 | 2 | 25 | 4 |
| 回復力強化<br>Regeneration | 3 | 3 | 25 | 4 |
| 空腹充足<br>Satisfy Hunger | 5 | 4 | 35 | 3 |
| 耐冷気<br>Resist Cold | 7 | 8 | 40 | 5 |
| 耐火炎<br>Resist Fire | 8 | 8 | 40 | 5 |
| 士気高揚<br>Heroism | 10 | 10 | 50 | 6 |
| 耐電撃<br>Resist Lightning | 12 | 8 | 40 | 5 |
| 耐酸<br>Resist Acid | 13 | 8 | 40 | 5 |
| 透明視認<br>See Invisibility | 15 | 17 | 55 | 4 |
| 解呪<br>Remove Curse | 20 | 20 | 60 | 4 |
| 耐毒<br>Resist Poison | 22 | 22 | 65 | 6 |
| 狂戦士化<br>Berserk | 25 | 24 | 80 | 80 |
| 自己分析<br>Self Knowledge | 26 | 25 | 85 | 50 |
| 対邪悪結界<br>Protection from Evil | 31 | 30 | 65 | 4 |
| 癒し<br>Cure | 34 | 33 | 70 | 5 |
| 魔法剣<br>Mana Branding | 44 | 80 | 90 | 50 |
| テレパシー<br>Telepathy | 16 | 16 | 50 | 12 |
| 肌石化<br>Stone Skin | 18 | 13 | 75 | 120 |
| 全耐性<br>Resistance | 24 | 25 | 90 | 60 |
| スピード<br>Haste Self | 28 | 18 | 60 | 10 |
| 壁抜け<br>Walk through Wall | 35 | 65 | 80 | 50 |
| 盾磨き<br>Polish Shield | 38 | 85 | 90 | 150 |
| ゴーレム製造<br>Create Golem | 45 | 100 | 90 | 200 |
| 魔法の鎧<br>Magical armor | 48 | 65 | 70 | 200 |
| 装備無力化<br>Remove Enchantment | 17 | 17 | 70 | 50 |
| 呪い粉砕<br>Remove All Curse | 33 | 35 | 70 | 150 |
| 完全なる知識<br>Knowledge True | 40 | 55 | 90 | 200 |
| 武器強化<br>Enchant Weapon | 40 | 85 | 95 | 200 |
| 防具強化<br>Enchant Armor | 43 | 100 | 95 | 200 |
| 武器属性付与<br>Brand Weapon | 45 | 110 | 95 | 250 |
| 人間トランプ<br>Living Trump | 47 | 120 | 80 | 250 |
| 属性への免疫<br>Immunity | 50 | 75 | 80 | 250 |

### 悪魔/Daemon

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 2 | 2 | 20 | 4 |
| 無生命感知<br>Detect Unlife | 3 | 2 | 22 | 4 |
| 邪なる祝福<br>Evil Bless | 5 | 4 | 25 | 4 |
| 耐火炎<br>Resist Fire | 7 | 8 | 30 | 6 |
| ファイア・ボルト<br>Fire Bolt | 10 | 9 | 50 | 6 |
| 古代の死霊召喚<br>Summon Manes | 13 | 13 | 35 | 5 |
| 地獄球<br>Nether Ball | 15 | 16 | 45 | 7 |
| 士気高揚<br>Raise the Morale | 17 | 10 | 66 | 1 |
| ビジョン<br>Vision | 24 | 20 | 60 | 20 |
| 耐地獄<br>Resist Nether | 26 | 25 | 50 | 11 |
| プラズマ・ボルト<br>Plasma bolt | 29 | 30 | 50 | 12 |
| ファイア・ボール<br>Fire Ball | 33 | 30 | 45 | 12 |
| 炎の刃<br>Fire Branding | 35 | 75 | 80 | 8 |
| 地獄の波動<br>Nether Wave | 38 | 19 | 70 | 35 |
| 堕落<br>Corrupt | 41 | 58 | 70 | 15 |
| デーモン召喚<br>Summon Demon | 44 | 90 | 85 | 40 |
| 悪魔の目<br>Devilish Eye | 16 | 16 | 45 | 9 |
| 悪魔のクローク<br>Devil Cloak | 19 | 22 | 60 | 20 |
| 溶岩流<br>Lava Flow | 37 | 50 | 60 | 35 |
| プラズマ球<br>Plasma Ball | 38 | 35 | 80 | 200 |
| 悪魔変化<br>Polymorph Demon | 39 | 55 | 80 | 200 |
| 火炎破<br>Fireblast | 42 | 40 | 60 | 35 |
| サキュバスの接吻<br>Succubus's Kiss | 46 | 45 | 70 | 40 |
| 破滅の手<br>Doom Hand | 50 | 108 | 80 | 250 |
| 不滅の肉体<br>Immortal Body | 32 | 32 | 85 | 35 |
| 狂気の円環<br>Insanity Circle | 41 | 48 | 80 | 200 |
| ペット爆破<br>Explode Pets | 46 | 62 | 85 | 100 |
| グレーターデーモン召喚<br>Summon Greater Demon | 48 | 111 | 85 | 250 |
| 炎の嵐<br>Fire Storm | 48 | 60 | 80 | 200 |
| 地獄嵐<br>Nether Storm | 49 | 60 | 80 | 200 |
| 深淵招来<br>Call the Abyss | 50 | 105 | 85 | 200 |
| 魔王変化<br>Polymorph Demonlord | 50 | 80 | 85 | 250 |

### 破邪/Crusade

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 光のしずく<br>Drip of Light | 2 | 1 | 20 | 4 |
| 邪悪存在感知<br>Detect Evil | 4 | 2 | 30 | 4 |
| 開かれた道<br>Unbarring Ways | 7 | 6 | 33 | 4 |
| 耐光耐暗<br>Resist Lite and Dark | 9 | 10 | 75 | 4 |
| 懲罰<br>Punishment | 10 | 9 | 50 | 6 |
| 入口<br>Portal | 14 | 14 | 50 | 2 |
| 身体浄化<br>Purify | 17 | 12 | 55 | 4 |
| 解呪<br>Remove Curse | 29 | 28 | 80 | 5 |
| 士気高揚<br>Heroism | 10 | 10 | 66 | 8 |
| 邪悪飛ばし<br>Scatter Evil | 20 | 20 | 50 | 8 |
| 聖なる光球<br>Holy Orb | 24 | 22 | 55 | 4 |
| 啓明<br>Revelation | 24 | 25 | 60 | 8 |
| 対邪悪結界<br>Protection from Evil | 35 | 28 | 65 | 10 |
| 呪い退散<br>Dispel Curse | 36 | 45 | 80 | 10 |
| 太陽の槍<br>Sunlance | 41 | 58 | 70 | 15 |
| 聖なる御言葉<br>Holy Word | 45 | 45 | 80 | 20 |
| 聖なるオーラ<br>Holy Aura | 26 | 22 | 65 | 70 |
| 悪魔祓い<br>Exorcism | 35 | 65 | 80 | 50 |
| 聖なる刃<br>Holy Blade | 39 | 80 | 95 | 100 |
| 熾天使の抱擁<br>Seraph's Embrace | 39 | 55 | 80 | 70 |
| 裁きの雷<br>Judgment Thunder | 42 | 40 | 60 | 50 |
| 太陽降下<br>Sunfall | 45 | 55 | 70 | 200 |
| 魔力消去<br>Dispel Magic | 46 | 45 | 70 | 250 |
| 天使召喚<br>Summon Angel | 48 | 111 | 85 | 250 |
| 邪悪追放<br>Banish Evil | 39 | 35 | 80 | 100 |
| ハルマゲドン<br>Armageddon | 42 | 40 | 80 | 150 |
| 目には目を<br>An Eye for an Eye | 44 | 50 | 80 | 150 |
| 黒の防御円<br>Circle of Protection Black | 46 | 62 | 85 | 200 |
| 神の怒り<br>Wrath of the God | 48 | 80 | 85 | 200 |
| 神雷<br>Divine Thunder | 48 | 60 | 80 | 250 |
| 神威<br>Divine Intervention | 49 | 100 | 90 | 200 |
| 神性変異<br>Divine Transformation | 50 | 80 | 85 | 250 |

## 混沌の戦士/Chaos-Warrior

### カオス/Chaos

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 2 | 1 | 20 | 4 |
| トラップ/ドア破壊<br>Trap / Door Destruction | 3 | 2 | 22 | 4 |
| 閃光<br>Flash of Light | 4 | 3 | 25 | 4 |
| 混乱の手<br>Touch of Confusion | 5 | 4 | 30 | 6 |
| 魔力炸裂<br>Mana Burst | 7 | 7 | 30 | 1 |
| ファイア・ボルト<br>Fire Bolt | 8 | 7 | 45 | 5 |
| 力の拳<br>Fist of Force | 15 | 9 | 45 | 6 |
| テレポート<br>Teleport Self | 16 | 10 | 35 | 5 |
| ワンダー<br>Wonder | 19 | 12 | 45 | 7 |
| カオス・ボルト<br>Chaos Bolt | 22 | 14 | 45 | 9 |
| ソニック・ブーム<br>Sonic Boom | 25 | 17 | 50 | 20 |
| 破滅の矢<br>Doom Bolt | 28 | 18 | 50 | 11 |
| ファイア・ボール<br>Fire Ball | 30 | 20 | 50 | 12 |
| テレポート・アウェイ<br>Teleport Other | 33 | 24 | 60 | 8 |
| 破壊の言葉<br>Word of Destruction | 36 | 26 | 80 | 15 |
| ログルス発動<br>Invoke Logrus | 40 | 45 | 85 | 40 |
| 他者変容<br>Polymorph Other | 11 | 11 | 45 | 9 |
| 連鎖稲妻<br>Chain Lightning | 14 | 14 | 60 | 20 |
| 魔力封入<br>Arcane Binding | 16 | 15 | 80 | 35 |
| 原子分解<br>Disintegrate | 23 | 23 | 60 | 35 |
| 現実変容<br>Alter Reality | 30 | 30 | 85 | 150 |
| マジック・ロケット<br>Magic Rocket | 40 | 41 | 80 | 150 |
| 混沌の刃<br>Chaos Branding | 45 | 90 | 80 | 250 |
| 悪魔召喚<br>Summon Demon | 47 | 100 | 80 | 250 |
| 重力光線<br>Beam of Gravity | 23 | 23 | 66 | 10 |
| 流星群<br>Meteor Swarm | 35 | 35 | 85 | 35 |
| 焔の一撃<br>Flame Strike | 37 | 37 | 75 | 40 |
| 混沌召来<br>Call Chaos | 39 | 40 | 85 | 100 |
| 自己変容<br>Polymorph Self | 42 | 50 | 85 | 250 |
| 魔力の嵐<br>Mana Storm | 45 | 58 | 85 | 200 |
| ログルスのブレス<br>Breathe Logrus | 48 | 100 | 80 | 220 |
| 虚無召来<br>Call the Void | 49 | 100 | 85 | 250 |

### 悪魔/Daemon

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 2 | 1 | 20 | 4 |
| 無生命感知<br>Detect Unlife | 3 | 2 | 22 | 4 |
| 邪なる祝福<br>Evil Bless | 5 | 4 | 25 | 4 |
| 耐火炎<br>Resist Fire | 6 | 6 | 30 | 6 |
| ファイア・ボルト<br>Fire Bolt | 9 | 7 | 50 | 6 |
| 古代の死霊召喚<br>Summon Manes | 12 | 10 | 35 | 5 |
| 地獄球<br>Nether Ball | 13 | 13 | 45 | 7 |
| 士気高揚<br>Raise the Morale | 14 | 11 | 66 | 1 |
| ビジョン<br>Vision | 23 | 22 | 50 | 20 |
| 耐地獄<br>Resist Nether | 24 | 24 | 50 | 11 |
| プラズマ・ボルト<br>Plasma bolt | 28 | 18 | 50 | 12 |
| ファイア・ボール<br>Fire Ball | 30 | 18 | 45 | 12 |
| 炎の刃<br>Fire Branding | 33 | 75 | 90 | 8 |
| 地獄の波動<br>Nether Wave | 35 | 20 | 65 | 40 |
| 堕落<br>Corrupt | 38 | 38 | 70 | 15 |
| デーモン召喚<br>Summon Demon | 40 | 85 | 90 | 40 |
| 悪魔の目<br>Devilish Eye | 15 | 15 | 45 | 9 |
| 悪魔のクローク<br>Devil Cloak | 18 | 20 | 60 | 20 |
| 溶岩流<br>Lava Flow | 27 | 27 | 80 | 35 |
| プラズマ球<br>Plasma Ball | 35 | 32 | 80 | 150 |
| 悪魔変化<br>Polymorph Demon | 36 | 45 | 85 | 200 |
| 火炎破<br>Fireblast | 37 | 35 | 60 | 40 |
| サキュバスの接吻<br>Succubus's Kiss | 40 | 43 | 60 | 35 |
| 破滅の手<br>Doom Hand | 46 | 90 | 90 | 250 |
| 不滅の肉体<br>Immortal Body | 29 | 28 | 85 | 35 |
| 狂気の円環<br>Insanity Circle | 36 | 37 | 80 | 200 |
| ペット爆破<br>Explode Pets | 41 | 55 | 85 | 100 |
| グレーターデーモン召喚<br>Summon Greater Demon | 43 | 100 | 85 | 250 |
| 炎の嵐<br>Fire Storm | 44 | 58 | 80 | 200 |
| 地獄嵐<br>Nether Storm | 45 | 58 | 80 | 200 |
| 深淵招来<br>Call the Abyss | 48 | 90 | 80 | 200 |
| 魔王変化<br>Polymorph Demonlord | 49 | 80 | 85 | 250 |

## 修行僧/Monk

### 生命/Life

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 軽傷の治癒<br>Cure Light Wounds | 1 | 1 | 30 | 4 |
| 祝福<br>Bless | 2 | 2 | 35 | 4 |
| 軽傷<br>Cause Light Wounds | 3 | 3 | 35 | 4 |
| 光の召喚<br>Call Light | 4 | 4 | 35 | 4 |
| 罠 & 隠し扉感知<br>Detect Doors & Traps | 5 | 5 | 35 | 4 |
| 重傷の治癒<br>Cure Medium Wounds | 8 | 6 | 40 | 4 |
| 解毒<br>Cure Poison | 11 | 10 | 40 | 3 |
| 空腹充足<br>Satisfy Hunger | 13 | 12 | 45 | 3 |
| 解呪<br>Remove Curse | 15 | 12 | 45 | 4 |
| 重傷<br>Cause Medium Wounds | 16 | 15 | 50 | 4 |
| 致命傷の治癒<br>Cure Critical Wounds | 17 | 15 | 50 | 4 |
| 耐熱耐寒<br>Resist Heat and Cold | 18 | 16 | 50 | 4 |
| 周辺感知<br>Sense Surroundings | 19 | 16 | 50 | 4 |
| パニック・アンデッド<br>Turn Undead | 20 | 18 | 50 | 4 |
| 体力回復<br>Healing | 30 | 25 | 55 | 5 |
| 結界の紋章<br>Rune of Protection | 35 | 70 | 75 | 5 |
| *解呪*<br>Dispel Curse | 26 | 26 | 50 | 75 |
| 鑑識<br>Perception | 28 | 28 | 70 | 150 |
| アンデッド退散<br>Dispel Undead | 32 | 32 | 60 | 75 |
| 凪の刻<br>Day of the Dove | 36 | 35 | 60 | 75 |
| 致命傷<br>Cause Critical Wounds | 38 | 35 | 70 | 75 |
| 帰還の詔<br>Word of Recall | 40 | 60 | 80 | 115 |
| 真実の祭壇<br>Alter Reality | 45 | 45 | 80 | 125 |
| 真・結界<br>Warding True | 48 | 64 | 80 | 150 |
| 不毛化<br>Sterilization | 10 | 18 | 50 | 40 |
| 全感知<br>Detection | 25 | 25 | 50 | 50 |
| アンデッド消滅<br>Annihilate Undead | 40 | 45 | 80 | 115 |
| 千里眼<br>Clairvoyance | 44 | 84 | 80 | 225 |
| 全復活<br>Restoration | 46 | 64 | 80 | 115 |
| *体力回復*<br>Healing True | 48 | 40 | 80 | 100 |
| 聖なるビジョン<br>Holy Vision | 49 | 100 | 90 | 200 |
| 究極の耐性<br>Ultimate Resistance | 50 | 100 | 80 | 250 |

### 自然/Nature

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Creatures | 1 | 1 | 35 | 2 |
| 稲妻<br>Lightning | 3 | 3 | 40 | 2 |
| 罠と扉感知<br>Detect Doors and Traps | 4 | 4 | 40 | 3 |
| 食糧生成<br>Produce Food | 7 | 7 | 55 | 2 |
| 日の光<br>Daylight | 7 | 7 | 50 | 3 |
| 動物習し<br>Animal Taming | 7 | 7 | 50 | 3 |
| 環境への耐性<br>Resist Environment | 8 | 8 | 50 | 3 |
| 傷と毒治療<br>Cure Wounds & Poison | 9 | 9 | 45 | 3 |
| 岩石溶解<br>Stone to Mud | 10 | 8 | 80 | 4 |
| アイス・ボルト<br>Frost Bolt | 11 | 9 | 40 | 3 |
| 自然の覚醒<br>Nature Awareness | 12 | 10 | 40 | 4 |
| ファイア・ボルト<br>Fire Bolt | 14 | 12 | 55 | 4 |
| 太陽光線<br>Ray of Sunlight | 16 | 12 | 55 | 4 |
| 足かせ<br>Entangle | 18 | 22 | 65 | 8 |
| 動物召喚<br>Summon Animal | 31 | 31 | 75 | 10 |
| 薬草治療<br>Herbal Healing | 40 | 60 | 90 | 50 |
| 階段生成<br>Stair Building | 14 | 14 | 50 | 25 |
| 肌石化<br>Stone Skin | 16 | 16 | 70 | 60 |
| 真・耐性<br>Resistance True | 22 | 30 | 85 | 70 |
| 森林創造<br>Forest Creation | 27 | 33 | 85 | 40 |
| 動物友和<br>Animal Friendship | 35 | 35 | 80 | 80 |
| 試金石<br>Stone Tell | 40 | 40 | 90 | 200 |
| 石の壁<br>Wall of Stone | 45 | 55 | 90 | 250 |
| 腐食防止<br>Protect from Corrosion | 50 | 80 | 90 | 250 |
| 地震<br>Earthquake | 28 | 28 | 60 | 150 |
| カマイタチ<br>Whirlwind | 30 | 30 | 60 | 160 |
| ブリザード<br>Blizzard | 31 | 31 | 75 | 35 |
| 稲妻嵐<br>Lightning Storm | 33 | 33 | 75 | 35 |
| 渦潮<br>Whirlpool | 38 | 38 | 75 | 45 |
| 陽光召喚<br>Call Sunlight | 42 | 40 | 75 | 100 |
| 精霊の刃<br>Elemental Branding | 45 | 85 | 95 | 250 |
| 自然の脅威<br>Nature's Wrath | 48 | 85 | 75 | 150 |

### 暗黒/Death

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 無生命感知<br>Detect Unlife | 1 | 1 | 25 | 4 |
| 呪殺弾<br>Malediction | 2 | 2 | 25 | 4 |
| 邪悪感知<br>Detect Evil | 3 | 3 | 25 | 4 |
| 悪臭雲<br>Stinking Cloud | 5 | 5 | 27 | 4 |
| 黒い眠り<br>Black Sleep | 7 | 7 | 30 | 4 |
| 耐毒<br>Resist Poison | 11 | 11 | 75 | 6 |
| 恐慌<br>Horrify | 12 | 12 | 30 | 4 |
| アンデッド従属<br>Enslave Undead | 14 | 14 | 40 | 5 |
| エントロピーの球<br>Orb of Entropy | 16 | 16 | 40 | 5 |
| 地獄の矢<br>Nether Bolt | 19 | 19 | 30 | 4 |
| 殺戮雲<br>Cloud kill | 22 | 22 | 50 | 10 |
| モンスター消滅<br>Genocide One | 28 | 30 | 85 | 30 |
| 毒の刃<br>Poison Branding | 33 | 80 | 90 | 30 |
| 吸血の矢<br>Vampiric Bolt | 37 | 35 | 60 | 16 |
| 反魂の術<br>Animate dead | 45 | 50 | 80 | 70 |
| 抹殺<br>Genocide | 47 | 45 | 95 | 100 |
| 狂戦士化<br>Berserk | 15 | 20 | 80 | 180 |
| 悪霊召喚<br>Invoke Spirits | 16 | 16 | 80 | 30 |
| 暗黒の矢<br>Dark Bolt | 18 | 18 | 30 | 15 |
| 狂乱戦士<br>Battle Frenzy | 35 | 35 | 75 | 50 |
| 吸血の刃<br>Vampiric Branding | 42 | 95 | 70 | 90 |
| 吸血の連矢<br>Vampiric Bolts | 44 | 40 | 60 | 125 |
| 死の言魂<br>Nether Wave | 45 | 44 | 70 | 40 |
| 暗黒の嵐<br>Darkness Storm | 48 | 50 | 80 | 200 |
| 死の光線<br>Death Ray | 30 | 30 | 75 | 50 |
| 死者召喚<br>Raise the Dead | 37 | 85 | 85 | 220 |
| 死者の秘伝<br>Secrets of the Dead | 38 | 50 | 95 | 250 |
| 吸血鬼変化<br>Polymorph Vampire | 42 | 60 | 80 | 200 |
| 経験値復活<br>Restore Life | 48 | 60 | 75 | 150 |
| 周辺抹殺<br>Mass Genocide | 49 | 80 | 80 | 125 |
| 地獄の劫火<br>Hellfire | 50 | 110 | 95 | 250 |
| 幽体化<br>Wraithform | 50 | 115 | 95 | 250 |

### 匠/Craft

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 赤外線視力<br>Infravision | 2 | 2 | 30 | 4 |
| 回復力強化<br>Regeneration | 3 | 3 | 35 | 4 |
| 空腹充足<br>Satisfy Hunger | 5 | 5 | 40 | 3 |
| 耐冷気<br>Resist Cold | 7 | 10 | 45 | 5 |
| 耐火炎<br>Resist Fire | 9 | 10 | 45 | 5 |
| 士気高揚<br>Heroism | 11 | 12 | 50 | 6 |
| 耐電撃<br>Resist Lightning | 13 | 10 | 45 | 5 |
| 耐酸<br>Resist Acid | 14 | 10 | 45 | 5 |
| 透明視認<br>See Invisibility | 17 | 18 | 55 | 4 |
| 解呪<br>Remove Curse | 21 | 21 | 60 | 4 |
| 耐毒<br>Resist Poison | 23 | 23 | 65 | 6 |
| 狂戦士化<br>Berserk | 26 | 25 | 80 | 80 |
| 自己分析<br>Self Knowledge | 28 | 26 | 85 | 50 |
| 対邪悪結界<br>Protection from Evil | 32 | 30 | 60 | 4 |
| 癒し<br>Cure | 37 | 28 | 55 | 5 |
| 魔法剣<br>Mana Branding | 45 | 90 | 80 | 50 |
| テレパシー<br>Telepathy | 18 | 18 | 55 | 12 |
| 肌石化<br>Stone Skin | 20 | 17 | 70 | 120 |
| 全耐性<br>Resistance | 26 | 28 | 85 | 60 |
| スピード<br>Haste Self | 30 | 23 | 70 | 10 |
| 壁抜け<br>Walk through Wall | 37 | 60 | 80 | 50 |
| 盾磨き<br>Polish Shield | 40 | 85 | 90 | 150 |
| ゴーレム製造<br>Create Golem | 46 | 100 | 95 | 200 |
| 魔法の鎧<br>Magical armor | 49 | 70 | 75 | 200 |
| 装備無力化<br>Remove Enchantment | 20 | 20 | 70 | 50 |
| 呪い粉砕<br>Remove All Curse | 36 | 34 | 70 | 150 |
| 完全なる知識<br>Knowledge True | 41 | 55 | 90 | 200 |
| 武器強化<br>Enchant Weapon | 45 | 80 | 95 | 200 |
| 防具強化<br>Enchant Armor | 46 | 100 | 95 | 200 |
| 武器属性付与<br>Brand Weapon | 48 | 120 | 80 | 250 |
| 人間トランプ<br>Living Trump | 47 | 120 | 90 | 250 |
| 属性への免疫<br>Immunity | 50 | 100 | 90 | 250 |

## ハイ=メイジ/High-Mage

### 生命/Life

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 軽傷の治癒<br>Cure Light Wounds | 1 | 1 | 20 | 4 |
| 祝福<br>Bless | 2 | 2 | 25 | 4 |
| 軽傷<br>Cause Light Wounds | 3 | 3 | 25 | 4 |
| 光の召喚<br>Call Light | 4 | 4 | 25 | 4 |
| 罠 & 隠し扉感知<br>Detect Doors & Traps | 5 | 5 | 25 | 4 |
| 重傷の治癒<br>Cure Medium Wounds | 6 | 5 | 30 | 4 |
| 解毒<br>Cure Poison | 9 | 9 | 30 | 3 |
| 空腹充足<br>Satisfy Hunger | 12 | 10 | 35 | 3 |
| 解呪<br>Remove Curse | 14 | 12 | 35 | 4 |
| 重傷<br>Cause Medium Wounds | 15 | 14 | 40 | 4 |
| 致命傷の治癒<br>Cure Critical Wounds | 15 | 15 | 40 | 4 |
| 耐熱耐寒<br>Resist Heat and Cold | 17 | 15 | 40 | 4 |
| 周辺感知<br>Sense Surroundings | 19 | 17 | 40 | 4 |
| パニック・アンデッド<br>Turn Undead | 21 | 19 | 40 | 4 |
| 体力回復<br>Healing | 25 | 25 | 45 | 5 |
| 結界の紋章<br>Rune of Protection | 30 | 50 | 55 | 5 |
| *解呪*<br>Dispel Curse | 20 | 20 | 40 | 75 |
| 鑑識<br>Perception | 24 | 24 | 60 | 150 |
| アンデッド退散<br>Dispel Undead | 30 | 30 | 50 | 75 |
| 凪の刻<br>Day of the Dove | 31 | 30 | 50 | 75 |
| 致命傷<br>Cause Critical Wounds | 32 | 30 | 60 | 75 |
| 帰還の詔<br>Word of Recall | 33 | 40 | 60 | 115 |
| 真実の祭壇<br>Alter Reality | 35 | 35 | 60 | 125 |
| 真・結界<br>Warding True | 40 | 70 | 70 | 150 |
| 不毛化<br>Sterilization | 5 | 9 | 40 | 40 |
| 全感知<br>Detection | 20 | 20 | 40 | 50 |
| アンデッド消滅<br>Annihilate Undead | 30 | 50 | 60 | 115 |
| 千里眼<br>Clairvoyance | 40 | 80 | 60 | 225 |
| 全復活<br>Restoration | 42 | 75 | 60 | 115 |
| *体力回復*<br>Healing True | 45 | 40 | 60 | 100 |
| 聖なるビジョン<br>Holy Vision | 47 | 90 | 70 | 250 |
| 究極の耐性<br>Ultimate Resistance | 49 | 90 | 70 | 250 |

### 仙術/Sorcery

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Monsters | 1 | 1 | 15 | 4 |
| ショート・テレポート<br>Phase Door | 1 | 1 | 15 | 4 |
| 罠と扉感知<br>Detect Doors and Traps | 2 | 2 | 15 | 1 |
| ライト・エリア<br>Light Area | 2 | 2 | 20 | 1 |
| パニック・モンスター<br>Confuse Monster | 3 | 3 | 20 | 1 |
| テレポート<br>Teleport | 4 | 3 | 25 | 5 |
| スリープ・モンスター<br>Sleep Monster | 5 | 4 | 20 | 4 |
| 魔力充填<br>Recharging | 5 | 5 | 65 | 9 |
| 魔法の地図<br>Magic Mapping | 7 | 5 | 65 | 8 |
| 鑑定<br>Identify | 7 | 5 | 65 | 8 |
| スロウ・モンスター<br>Slow Monster | 9 | 5 | 65 | 7 |
| 周辺スリープ<br>Mass Sleep | 9 | 5 | 40 | 6 |
| テレポート・モンスター<br>Teleport Away | 13 | 8 | 50 | 8 |
| スピード<br>Haste Self | 17 | 10 | 50 | 8 |
| 真・感知<br>Detection True | 24 | 15 | 60 | 15 |
| 真・鑑定<br>Identify True | 28 | 20 | 65 | 20 |
| 物体と財宝感知<br>Detect items and Treasure | 2 | 2 | 20 | 15 |
| チャーム・モンスター<br>Charm Monster | 8 | 8 | 70 | 40 |
| 精神感知<br>Sense Minds | 12 | 9 | 50 | 25 |
| 街移動<br>Teleport to town | 15 | 25 | 60 | 40 |
| 自己分析<br>Self Knowledge | 15 | 12 | 65 | 50 |
| テレポート・レベル<br>Teleport Level | 17 | 12 | 50 | 25 |
| 帰還の呪文<br>Word of Recall | 20 | 20 | 65 | 19 |
| 次元の扉<br>Dimension Door | 36 | 35 | 70 | 100 |
| 調査<br>Probing | 8 | 8 | 30 | 20 |
| 爆発のルーン<br>Explosive Rune | 18 | 20 | 75 | 100 |
| 念動力<br>Telekinesis | 20 | 20 | 65 | 70 |
| 千里眼<br>Clairvoyance | 25 | 30 | 70 | 120 |
| 魅了の視線<br>Charm monsters | 33 | 30 | 50 | 100 |
| 錬金術<br>Alchemy | 40 | 40 | 80 | 175 |
| 怪物追放<br>Banishment | 41 | 43 | 50 | 200 |
| 無傷の球<br>Globe of Invulnerability | 42 | 65 | 75 | 250 |

### 自然/Nature

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Creatures | 1 | 1 | 15 | 4 |
| 稲妻<br>Lightning | 2 | 1 | 15 | 3 |
| 罠と扉感知<br>Detect Doors and Traps | 2 | 2 | 15 | 1 |
| 食糧生成<br>Produce Food | 3 | 2 | 25 | 4 |
| 日の光<br>Daylight | 3 | 3 | 40 | 5 |
| 動物習し<br>Animal Taming | 4 | 3 | 40 | 5 |
| 環境への耐性<br>Resist Environment | 4 | 4 | 40 | 5 |
| 傷と毒治療<br>Cure Wounds & Poison | 5 | 4 | 25 | 4 |
| 岩石溶解<br>Stone to Mud | 5 | 4 | 30 | 6 |
| アイス・ボルト<br>Frost Bolt | 5 | 4 | 20 | 6 |
| 自然の覚醒<br>Nature Awareness | 5 | 5 | 35 | 6 |
| ファイア・ボルト<br>Fire Bolt | 5 | 5 | 30 | 6 |
| 太陽光線<br>Ray of Sunlight | 7 | 5 | 30 | 5 |
| 足かせ<br>Entangle | 14 | 10 | 35 | 8 |
| 動物召喚<br>Summon Animal | 20 | 20 | 80 | 50 |
| 薬草治療<br>Herbal Healing | 35 | 50 | 80 | 50 |
| 階段生成<br>Stair Building | 7 | 7 | 20 | 44 |
| 肌石化<br>Stone Skin | 8 | 8 | 65 | 120 |
| 真・耐性<br>Resistance True | 12 | 15 | 75 | 60 |
| 森林創造<br>Forest Creation | 17 | 20 | 60 | 40 |
| 動物友和<br>Animal Friendship | 25 | 25 | 80 | 100 |
| 試金石<br>Stone Tell | 33 | 35 | 80 | 200 |
| 石の壁<br>Wall of Stone | 35 | 40 | 65 | 200 |
| 腐食防止<br>Protect from Corrosion | 37 | 65 | 80 | 250 |
| 地震<br>Earthquake | 15 | 15 | 50 | 25 |
| カマイタチ<br>Whirlwind | 20 | 20 | 70 | 50 |
| ブリザード<br>Blizzard | 22 | 22 | 65 | 29 |
| 稲妻嵐<br>Lightning Storm | 28 | 25 | 65 | 35 |
| 渦潮<br>Whirlpool | 32 | 28 | 75 | 65 |
| 陽光召喚<br>Call Sunlight | 34 | 30 | 80 | 100 |
| 精霊の刃<br>Elemental Branding | 36 | 80 | 85 | 250 |
| 自然の脅威<br>Nature's Wrath | 39 | 65 | 55 | 150 |

### カオス/Chaos

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 1 | 1 | 15 | 4 |
| トラップ/ドア破壊<br>Trap / Door Destruction | 1 | 1 | 15 | 4 |
| 閃光<br>Flash of Light | 2 | 1 | 15 | 4 |
| 混乱の手<br>Touch of Confusion | 4 | 2 | 20 | 1 |
| 魔力炸裂<br>Mana Burst | 6 | 4 | 40 | 1 |
| ファイア・ボルト<br>Fire Bolt | 10 | 5 | 35 | 6 |
| 力の拳<br>Fist of Force | 12 | 6 | 35 | 6 |
| テレポート<br>Teleport Self | 14 | 7 | 25 | 5 |
| ワンダー<br>Wonder | 15 | 9 | 20 | 5 |
| カオス・ボルト<br>Chaos Bolt | 17 | 10 | 35 | 9 |
| ソニック・ブーム<br>Sonic Boom | 19 | 11 | 35 | 10 |
| 破滅の矢<br>Doom Bolt | 21 | 12 | 40 | 11 |
| ファイア・ボール<br>Fire Ball | 22 | 13 | 40 | 12 |
| テレポート・アウェイ<br>Teleport Other | 23 | 15 | 50 | 8 |
| 破壊の言葉<br>Word of Destruction | 27 | 17 | 70 | 15 |
| ログルス発動<br>Invoke Logrus | 30 | 35 | 75 | 40 |
| 他者変容<br>Polymorph Other | 9 | 5 | 35 | 9 |
| 連鎖稲妻<br>Chain Lightning | 12 | 12 | 70 | 35 |
| 魔力封入<br>Arcane Binding | 14 | 12 | 70 | 35 |
| 原子分解<br>Disintegrate | 21 | 21 | 75 | 100 |
| 現実変容<br>Alter Reality | 26 | 22 | 75 | 150 |
| マジック・ロケット<br>Magic Rocket | 36 | 36 | 70 | 150 |
| 混沌の刃<br>Chaos Branding | 42 | 80 | 70 | 250 |
| 悪魔召喚<br>Summon Demon | 44 | 90 | 80 | 250 |
| 重力光線<br>Beam of Gravity | 16 | 16 | 55 | 8 |
| 流星群<br>Meteor Swarm | 32 | 30 | 75 | 35 |
| 焔の一撃<br>Flame Strike | 34 | 32 | 65 | 40 |
| 混沌召来<br>Call Chaos | 35 | 34 | 75 | 100 |
| 自己変容<br>Polymorph Self | 39 | 40 | 75 | 250 |
| 魔力の嵐<br>Mana Storm | 40 | 53 | 75 | 200 |
| ログルスのブレス<br>Breathe Logrus | 43 | 60 | 70 | 200 |
| 虚無召来<br>Call the Void | 46 | 90 | 75 | 250 |

### 暗黒/Death

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 無生命感知<br>Detect Unlife | 1 | 1 | 20 | 4 |
| 呪殺弾<br>Malediction | 1 | 1 | 20 | 4 |
| 邪悪感知<br>Detect Evil | 2 | 1 | 20 | 4 |
| 悪臭雲<br>Stinking Cloud | 2 | 2 | 20 | 3 |
| 黒い眠り<br>Black Sleep | 3 | 3 | 20 | 4 |
| 耐毒<br>Resist Poison | 5 | 9 | 55 | 6 |
| 恐慌<br>Horrify | 7 | 7 | 20 | 4 |
| アンデッド従属<br>Enslave Undead | 8 | 8 | 20 | 4 |
| エントロピーの球<br>Orb of Entropy | 10 | 10 | 30 | 5 |
| 地獄の矢<br>Nether Bolt | 11 | 10 | 20 | 4 |
| 殺戮雲<br>Cloud kill | 14 | 12 | 40 | 10 |
| モンスター消滅<br>Genocide One | 22 | 20 | 75 | 30 |
| 毒の刃<br>Poison Branding | 26 | 65 | 70 | 30 |
| 吸血の矢<br>Vampiric Bolt | 30 | 25 | 50 | 16 |
| 反魂の術<br>Animate dead | 32 | 30 | 70 | 70 |
| 抹殺<br>Genocide | 35 | 30 | 85 | 25 |
| 狂戦士化<br>Berserk | 8 | 15 | 70 | 180 |
| 悪霊召喚<br>Invoke Spirits | 8 | 10 | 70 | 30 |
| 暗黒の矢<br>Dark Bolt | 9 | 9 | 20 | 15 |
| 狂乱戦士<br>Battle Frenzy | 25 | 20 | 65 | 50 |
| 吸血の刃<br>Vampiric Branding | 31 | 80 | 60 | 90 |
| 吸血の連矢<br>Vampiric Bolts | 33 | 30 | 50 | 125 |
| 死の言魂<br>Nether Wave | 34 | 30 | 60 | 40 |
| 暗黒の嵐<br>Darkness Storm | 36 | 35 | 60 | 200 |
| 死の光線<br>Death Ray | 16 | 16 | 65 | 50 |
| 死者召喚<br>Raise the Dead | 22 | 60 | 85 | 250 |
| 死者の秘伝<br>Secrets of the Dead | 26 | 35 | 85 | 250 |
| 吸血鬼変化<br>Polymorph Vampire | 32 | 35 | 75 | 200 |
| 経験値復活<br>Restore Life | 37 | 40 | 65 | 150 |
| 周辺抹殺<br>Mass Genocide | 38 | 66 | 70 | 100 |
| 地獄の劫火<br>Hellfire | 42 | 85 | 85 | 250 |
| 幽体化<br>Wraithform | 45 | 75 | 80 | 250 |

### トランプ/Trump

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| ショート・テレポート<br>Phase Door | 1 | 1 | 20 | 3 |
| 蜘蛛のカード<br>Trump Spiders | 2 | 2 | 20 | 4 |
| シャッフル<br>Shuffle | 4 | 4 | 32 | 8 |
| フロア・リセット<br>Reset Recall | 5 | 5 | 35 | 8 |
| テレポート<br>Teleport | 6 | 5 | 15 | 4 |
| 感知のカード<br>Trump Spying | 9 | 10 | 25 | 6 |
| テレポート・モンスター<br>Teleport Away | 12 | 12 | 25 | 5 |
| 動物のカード<br>Trump Animals | 15 | 16 | 25 | 8 |
| 移動のカード<br>Trump Reach | 16 | 16 | 35 | 8 |
| カミカゼのカード<br>Trump Kamikaze | 20 | 17 | 30 | 9 |
| 幻霊召喚<br>Phantasmal Servant | 23 | 22 | 25 | 8 |
| スピード・モンスター<br>Haste Monster | 25 | 26 | 35 | 12 |
| テレポート・レベル<br>Teleport Level | 28 | 28 | 30 | 10 |
| 次元の扉<br>Dimension Door | 32 | 30 | 35 | 12 |
| 帰還の呪文<br>Word of Recall | 35 | 30 | 35 | 15 |
| 怪物追放<br>Banish | 39 | 36 | 30 | 12 |
| 位置交換のカード<br>Swap Position | 17 | 25 | 60 | 40 |
| アンデッドのカード<br>Trump Undead | 21 | 21 | 30 | 25 |
| 爬虫類のカード<br>Trump Reptile | 23 | 23 | 30 | 30 |
| モンスターのカード<br>Trump Monsters | 28 | 24 | 30 | 9 |
| ハウンドのカード<br>Trump Hounds | 25 | 25 | 30 | 35 |
| トランプの刃<br>Trump Branding | 31 | 65 | 35 | 100 |
| 人間トランプ<br>Living Trump | 36 | 90 | 40 | 250 |
| サイバーデーモンのカード<br>Trump Cyberdemon | 42 | 90 | 40 | 200 |
| 予見のカード<br>Trump Divination | 25 | 25 | 25 | 50 |
| 知識のカード<br>Trump Lore | 32 | 45 | 40 | 100 |
| 回復モンスター<br>Heal Monster | 34 | 50 | 35 | 150 |
| ドラゴンのカード<br>Trump Dragon | 36 | 75 | 35 | 150 |
| 隕石のカード<br>Trump Meteor | 37 | 40 | 60 | 100 |
| デーモンのカード<br>Trump Demon | 42 | 90 | 35 | 150 |
| 地獄のカード<br>Trump Greater Undead | 44 | 90 | 35 | 200 |
| 古代ドラゴンのカード<br>Trump Ancient Dragon | 46 | 90 | 35 | 220 |

### 秘術/Arcane

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 電撃<br>Zap | 1 | 1 | 15 | 4 |
| 魔法の施錠<br>Wizard Lock | 1 | 1 | 23 | 5 |
| 透明体感知<br>Detect Invisibility | 1 | 1 | 23 | 4 |
| モンスター感知<br>Detect Monsters | 1 | 1 | 23 | 5 |
| ショート・テレポート<br>Blink | 2 | 1 | 23 | 5 |
| ライト・エリア<br>Light Area | 3 | 2 | 33 | 6 |
| 罠と扉 破壊<br>Trap & Door Destruction | 4 | 4 | 23 | 7 |
| 軽傷の治癒<br>Cure Light Wounds | 5 | 4 | 33 | 5 |
| 罠と扉 感知<br>Detect Doors & Traps | 6 | 5 | 30 | 7 |
| 燃素<br>Phlogiston | 7 | 7 | 50 | 7 |
| 財宝感知<br>Detect Treasure | 8 | 7 | 40 | 6 |
| 魔法 感知<br>Detect Enchantment | 8 | 8 | 40 | 6 |
| アイテム感知<br>Detect Objects | 9 | 8 | 40 | 6 |
| 解毒<br>Cure Poison | 10 | 9 | 40 | 6 |
| 耐冷<br>Resist Cold | 10 | 10 | 40 | 5 |
| 耐火<br>Resist Fire | 11 | 10 | 40 | 5 |
| 耐電<br>Resist Lightning | 12 | 10 | 40 | 5 |
| 耐酸<br>Resist Acid | 13 | 10 | 40 | 5 |
| 重傷の治癒<br>Cure Medium Wounds | 14 | 11 | 22 | 6 |
| テレポート<br>Teleport | 15 | 12 | 40 | 8 |
| 鑑定<br>Identify | 17 | 17 | 50 | 25 |
| 岩石溶解<br>Stone to Mud | 19 | 15 | 50 | 9 |
| 閃光<br>Ray of Light | 20 | 16 | 50 | 9 |
| 空腹充足<br>Satisfy Hunger | 22 | 18 | 60 | 12 |
| 透明視認<br>See Invisible | 24 | 22 | 50 | 13 |
| エレメンタル召喚<br>Conjure Elemental | 26 | 26 | 60 | 30 |
| テレポート・レベル<br>Teleport Level | 30 | 30 | 70 | 25 |
| テレポート・モンスター<br>Teleport Away | 35 | 28 | 60 | 25 |
| 元素の球<br>Elemental Ball | 40 | 28 | 55 | 30 |
| 全感知<br>Detection | 41 | 28 | 70 | 40 |
| 帰還の呪文<br>Word of Recall | 43 | 40 | 60 | 50 |
| 千里眼<br>Clairvoyance | 46 | 80 | 70 | 200 |

### 匠/Craft

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 赤外線視力<br>Infravision | 1 | 1 | 15 | 4 |
| 回復力強化<br>Regeneration | 1 | 1 | 15 | 4 |
| 空腹充足<br>Satisfy Hunger | 3 | 2 | 20 | 3 |
| 耐冷気<br>Resist Cold | 4 | 4 | 30 | 5 |
| 耐火炎<br>Resist Fire | 5 | 4 | 30 | 5 |
| 士気高揚<br>Heroism | 6 | 5 | 40 | 6 |
| 耐電撃<br>Resist Lightning | 7 | 4 | 30 | 5 |
| 耐酸<br>Resist Acid | 8 | 4 | 30 | 5 |
| 透明視認<br>See Invisibility | 10 | 10 | 40 | 4 |
| 解呪<br>Remove Curse | 13 | 12 | 35 | 4 |
| 耐毒<br>Resist Poison | 14 | 13 | 55 | 6 |
| 狂戦士化<br>Berserk | 16 | 15 | 70 | 80 |
| 自己分析<br>Self Knowledge | 20 | 12 | 65 | 50 |
| 対邪悪結界<br>Protection from Evil | 21 | 19 | 40 | 4 |
| 癒し<br>Cure | 25 | 25 | 45 | 5 |
| 魔法剣<br>Mana Branding | 35 | 60 | 85 | 50 |
| テレパシー<br>Telepathy | 9 | 10 | 35 | 12 |
| 肌石化<br>Stone Skin | 11 | 8 | 65 | 120 |
| 全耐性<br>Resistance | 16 | 15 | 75 | 60 |
| スピード<br>Haste Self | 20 | 10 | 50 | 10 |
| 壁抜け<br>Walk through Wall | 27 | 45 | 70 | 50 |
| 盾磨き<br>Polish Shield | 31 | 60 | 70 | 150 |
| ゴーレム製造<br>Create Golem | 38 | 70 | 80 | 200 |
| 魔法の鎧<br>Magical armor | 42 | 50 | 60 | 200 |
| 装備無力化<br>Remove Enchantment | 10 | 10 | 50 | 50 |
| 呪い粉砕<br>Remove All Curse | 27 | 24 | 60 | 150 |
| 完全なる知識<br>Knowledge True | 33 | 40 | 80 | 200 |
| 武器強化<br>Enchant Weapon | 30 | 65 | 85 | 200 |
| 防具強化<br>Enchant Armor | 34 | 80 | 85 | 200 |
| 武器属性付与<br>Brand Weapon | 37 | 80 | 70 | 250 |
| 人間トランプ<br>Living Trump | 40 | 90 | 50 | 250 |
| 属性への免疫<br>Immunity | 44 | 65 | 70 | 250 |

### 悪魔/Daemon

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 1 | 1 | 15 | 4 |
| 無生命感知<br>Detect Unlife | 1 | 1 | 15 | 4 |
| 邪なる祝福<br>Evil Bless | 2 | 2 | 15 | 4 |
| 耐火炎<br>Resist Fire | 3 | 4 | 20 | 1 |
| ファイア・ボルト<br>Fire Bolt | 6 | 4 | 40 | 6 |
| 古代の死霊召喚<br>Summon Manes | 9 | 8 | 25 | 5 |
| 地獄球<br>Nether Ball | 11 | 11 | 40 | 5 |
| 士気高揚<br>Raise the Morale | 12 | 8 | 55 | 1 |
| ビジョン<br>Vision | 15 | 13 | 35 | 10 |
| 耐地獄<br>Resist Nether | 17 | 15 | 40 | 11 |
| プラズマ・ボルト<br>Plasma bolt | 21 | 12 | 40 | 12 |
| ファイア・ボール<br>Fire Ball | 22 | 11 | 35 | 12 |
| 炎の刃<br>Fire Branding | 24 | 65 | 70 | 8 |
| 地獄の波動<br>Nether Wave | 25 | 16 | 75 | 100 |
| 堕落<br>Corrupt | 27 | 28 | 65 | 15 |
| デーモン召喚<br>Summon Demon | 30 | 65 | 75 | 40 |
| 悪魔の目<br>Devilish Eye | 9 | 10 | 35 | 9 |
| 悪魔のクローク<br>Devil Cloak | 12 | 15 | 70 | 35 |
| 溶岩流<br>Lava Flow | 22 | 19 | 70 | 35 |
| プラズマ球<br>Plasma Ball | 31 | 26 | 75 | 150 |
| 悪魔変化<br>Polymorph Demon | 32 | 35 | 75 | 200 |
| 火炎破<br>Fireblast | 33 | 30 | 50 | 100 |
| サキュバスの接吻<br>Succubus's Kiss | 36 | 35 | 60 | 40 |
| 破滅の手<br>Doom Hand | 44 | 70 | 80 | 250 |
| 不滅の肉体<br>Immortal Body | 23 | 20 | 75 | 35 |
| 狂気の円環<br>Insanity Circle | 33 | 30 | 70 | 200 |
| ペット爆破<br>Explode Pets | 36 | 44 | 75 | 100 |
| グレーターデーモン召喚<br>Summon Greater Demon | 38 | 90 | 75 | 250 |
| 炎の嵐<br>Fire Storm | 39 | 53 | 70 | 200 |
| 地獄嵐<br>Nether Storm | 40 | 53 | 70 | 200 |
| 深淵招来<br>Call the Abyss | 43 | 80 | 75 | 200 |
| 魔王変化<br>Polymorph Demonlord | 46 | 70 | 75 | 250 |

### 破邪/Crusade

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 光のしずく<br>Drip of Light | 1 | 1 | 15 | 4 |
| 邪悪存在感知<br>Detect Evil | 1 | 1 | 10 | 4 |
| 開かれた道<br>Unbarring Ways | 4 | 4 | 23 | 4 |
| 耐光耐暗<br>Resist Lite and Dark | 5 | 9 | 55 | 4 |
| 懲罰<br>Punishment | 6 | 4 | 40 | 6 |
| 入口<br>Portal | 7 | 6 | 30 | 2 |
| 身体浄化<br>Purify | 10 | 8 | 45 | 4 |
| 解呪<br>Remove Curse | 16 | 16 | 55 | 5 |
| 士気高揚<br>Heroism | 8 | 8 | 50 | 8 |
| 邪悪飛ばし<br>Scatter Evil | 11 | 11 | 45 | 8 |
| 聖なる光球<br>Holy Orb | 12 | 11 | 40 | 4 |
| 啓明<br>Revelation | 15 | 13 | 35 | 8 |
| 対邪悪結界<br>Protection from Evil | 20 | 18 | 60 | 10 |
| 呪い退散<br>Dispel Curse | 25 | 25 | 75 | 10 |
| 太陽の槍<br>Sunlance | 27 | 28 | 65 | 15 |
| 聖なる御言葉<br>Holy Word | 36 | 32 | 95 | 20 |
| 聖なるオーラ<br>Holy Aura | 15 | 13 | 55 | 70 |
| 悪魔祓い<br>Exorcism | 27 | 45 | 70 | 50 |
| 聖なる刃<br>Holy Blade | 28 | 65 | 80 | 100 |
| 熾天使の抱擁<br>Seraph's Embrace | 32 | 35 | 75 | 70 |
| 裁きの雷<br>Judgment Thunder | 33 | 30 | 50 | 50 |
| 太陽降下<br>Sunfall | 36 | 38 | 60 | 200 |
| 魔力消去<br>Dispel Magic | 36 | 35 | 60 | 250 |
| 天使召喚<br>Summon Angel | 38 | 90 | 75 | 250 |
| 邪悪追放<br>Banish Evil | 27 | 24 | 60 | 100 |
| ハルマゲドン<br>Armageddon | 28 | 19 | 70 | 150 |
| 目には目を<br>An Eye for an Eye | 34 | 30 | 80 | 150 |
| 黒の防御円<br>Circle of Protection Black | 36 | 44 | 75 | 200 |
| 神の怒り<br>Wrath of the God | 39 | 55 | 75 | 200 |
| 神雷<br>Divine Thunder | 39 | 53 | 70 | 250 |
| 神威<br>Divine Intervention | 42 | 85 | 85 | 200 |
| 神性変異<br>Divine Transformation | 46 | 70 | 75 | 250 |

## 観光客/Tourist

### 秘術/Arcane

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 電撃<br>Zap | 99 | 0 | 0 | 0 |
| 魔法の施錠<br>Wizard Lock | 1 | 1 | 33 | 5 |
| 透明体感知<br>Detect Invisibility | 2 | 1 | 33 | 4 |
| モンスター感知<br>Detect Monsters | 2 | 2 | 33 | 5 |
| ショート・テレポート<br>Blink | 3 | 3 | 33 | 5 |
| ライト・エリア<br>Light Area | 5 | 5 | 40 | 6 |
| 罠と扉 破壊<br>Trap & Door Destruction | 6 | 6 | 33 | 7 |
| 軽傷の治癒<br>Cure Light Wounds | 99 | 0 | 0 | 0 |
| 罠と扉 感知<br>Detect Doors & Traps | 8 | 8 | 40 | 7 |
| 燃素<br>Phlogiston | 9 | 9 | 60 | 7 |
| 財宝感知<br>Detect Treasure | 10 | 10 | 50 | 6 |
| 魔法 感知<br>Detect Enchantment | 99 | 0 | 0 | 0 |
| アイテム感知<br>Detect Objects | 13 | 11 | 50 | 6 |
| 解毒<br>Cure Poison | 14 | 12 | 50 | 6 |
| 耐冷<br>Resist Cold | 15 | 13 | 50 | 5 |
| 耐火<br>Resist Fire | 16 | 14 | 50 | 5 |
| 耐電<br>Resist Lightning | 17 | 15 | 50 | 5 |
| 耐酸<br>Resist Acid | 18 | 16 | 50 | 5 |
| 重傷の治癒<br>Cure Medium Wounds | 99 | 0 | 0 | 0 |
| テレポート<br>Teleport | 20 | 20 | 50 | 8 |
| 鑑定<br>Identify | 5 | 3 | 30 | 8 |
| 岩石溶解<br>Stone to Mud | 25 | 22 | 60 | 9 |
| 閃光<br>Ray of Light | 28 | 24 | 60 | 9 |
| 空腹充足<br>Satisfy Hunger | 20 | 25 | 70 | 12 |
| 透明視認<br>See Invisible | 30 | 28 | 60 | 13 |
| エレメンタル召喚<br>Conjure Elemental | 35 | 33 | 80 | 40 |
| テレポート・レベル<br>Teleport Level | 99 | 0 | 0 | 0 |
| テレポート・モンスター<br>Teleport Away | 44 | 40 | 70 | 25 |
| 元素の球<br>Elemental Ball | 99 | 0 | 0 | 0 |
| 全感知<br>Detection | 99 | 0 | 0 | 0 |
| 帰還の呪文<br>Word of Recall | 48 | 70 | 70 | 50 |
| 千里眼<br>Clairvoyance | 99 | 0 | 0 | 0 |

## 魔獣使い/BeastMaster

### トランプ/Trump

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| ショート・テレポート<br>Phase Door | 5 | 3 | 25 | 3 |
| 蜘蛛のカード<br>Trump Spiders | 3 | 3 | 25 | 4 |
| シャッフル<br>Shuffle | 8 | 7 | 37 | 8 |
| フロア・リセット<br>Reset Recall | 12 | 12 | 40 | 8 |
| テレポート<br>Teleport | 16 | 15 | 20 | 4 |
| 感知のカード<br>Trump Spying | 20 | 25 | 30 | 6 |
| テレポート・モンスター<br>Teleport Away | 24 | 30 | 30 | 5 |
| 動物のカード<br>Trump Animals | 21 | 22 | 30 | 8 |
| 移動のカード<br>Trump Reach | 32 | 30 | 40 | 8 |
| カミカゼのカード<br>Trump Kamikaze | 23 | 25 | 35 | 9 |
| 幻霊召喚<br>Phantasmal Servant | 99 | 0 | 0 | 0 |
| スピード・モンスター<br>Haste Monster | 29 | 28 | 40 | 12 |
| テレポート・レベル<br>Teleport Level | 37 | 50 | 35 | 10 |
| 次元の扉<br>Dimension Door | 40 | 45 | 45 | 12 |
| 帰還の呪文<br>Word of Recall | 42 | 60 | 40 | 15 |
| 怪物追放<br>Banish | 44 | 80 | 35 | 12 |
| 位置交換のカード<br>Swap Position | 20 | 32 | 65 | 40 |
| アンデッドのカード<br>Trump Undead | 99 | 0 | 0 | 0 |
| 爬虫類のカード<br>Trump Reptile | 23 | 26 | 35 | 30 |
| モンスターのカード<br>Trump Monsters | 25 | 25 | 35 | 9 |
| ハウンドのカード<br>Trump Hounds | 27 | 30 | 35 | 35 |
| トランプの刃<br>Trump Branding | 40 | 100 | 40 | 100 |
| 人間トランプ<br>Living Trump | 45 | 120 | 45 | 250 |
| サイバーデーモンのカード<br>Trump Cyberdemon | 99 | 0 | 0 | 0 |
| 予見のカード<br>Trump Divination | 33 | 35 | 30 | 50 |
| 知識のカード<br>Trump Lore | 38 | 60 | 45 | 100 |
| 回復モンスター<br>Heal Monster | 32 | 50 | 40 | 150 |
| ドラゴンのカード<br>Trump Dragon | 36 | 80 | 40 | 150 |
| 隕石のカード<br>Trump Meteor | 99 | 0 | 0 | 0 |
| デーモンのカード<br>Trump Demon | 99 | 0 | 0 | 0 |
| 地獄のカード<br>Trump Greater Undead | 99 | 0 | 0 | 0 |
| 古代ドラゴンのカード<br>Trump Ancient Dragon | 47 | 100 | 40 | 220 |

## スペルマスター/Sorcerer

### 生命/Life

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 軽傷の治癒<br>Cure Light Wounds | 1 | 1 | 30 | 4 |
| 祝福<br>Bless | 3 | 2 | 35 | 4 |
| 軽傷<br>Cause Light Wounds | 4 | 3 | 35 | 4 |
| 光の召喚<br>Call Light | 5 | 5 | 35 | 4 |
| 罠 & 隠し扉感知<br>Detect Doors & Traps | 7 | 7 | 35 | 4 |
| 重傷の治癒<br>Cure Medium Wounds | 9 | 8 | 40 | 4 |
| 解毒<br>Cure Poison | 12 | 12 | 40 | 3 |
| 空腹充足<br>Satisfy Hunger | 15 | 14 | 45 | 3 |
| 解呪<br>Remove Curse | 16 | 16 | 45 | 4 |
| 重傷<br>Cause Medium Wounds | 17 | 17 | 50 | 4 |
| 致命傷の治癒<br>Cure Critical Wounds | 18 | 18 | 50 | 4 |
| 耐熱耐寒<br>Resist Heat and Cold | 19 | 19 | 50 | 4 |
| 周辺感知<br>Sense Surroundings | 20 | 20 | 50 | 4 |
| パニック・アンデッド<br>Turn Undead | 23 | 23 | 50 | 4 |
| 体力回復<br>Healing | 30 | 30 | 55 | 5 |
| 結界の紋章<br>Rune of Protection | 35 | 70 | 75 | 5 |
| *解呪*<br>Dispel Curse | 26 | 30 | 50 | 75 |
| 鑑識<br>Perception | 28 | 25 | 70 | 150 |
| アンデッド退散<br>Dispel Undead | 33 | 33 | 60 | 75 |
| 凪の刻<br>Day of the Dove | 35 | 35 | 60 | 75 |
| 致命傷<br>Cause Critical Wounds | 35 | 35 | 70 | 75 |
| 帰還の詔<br>Word of Recall | 35 | 55 | 80 | 115 |
| 真実の祭壇<br>Alter Reality | 39 | 40 | 80 | 125 |
| 真・結界<br>Warding True | 46 | 70 | 80 | 150 |
| 不毛化<br>Sterilization | 9 | 15 | 50 | 40 |
| 全感知<br>Detection | 25 | 25 | 50 | 50 |
| アンデッド消滅<br>Annihilate Undead | 35 | 55 | 80 | 115 |
| 千里眼<br>Clairvoyance | 42 | 100 | 80 | 225 |
| 全復活<br>Restoration | 45 | 90 | 80 | 115 |
| *体力回復*<br>Healing True | 48 | 50 | 80 | 100 |
| 聖なるビジョン<br>Holy Vision | 49 | 100 | 80 | 250 |
| 究極の耐性<br>Ultimate Resistance | 50 | 100 | 80 | 250 |

### 仙術/Sorcery

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Monsters | 1 | 1 | 23 | 4 |
| ショート・テレポート<br>Phase Door | 1 | 2 | 24 | 4 |
| 罠と扉感知<br>Detect Doors and Traps | 3 | 3 | 25 | 1 |
| ライト・エリア<br>Light Area | 3 | 3 | 30 | 1 |
| パニック・モンスター<br>Confuse Monster | 4 | 4 | 30 | 1 |
| テレポート<br>Teleport | 5 | 5 | 35 | 5 |
| スリープ・モンスター<br>Sleep Monster | 6 | 5 | 30 | 4 |
| 魔力充填<br>Recharging | 7 | 7 | 75 | 9 |
| 魔法の地図<br>Magic Mapping | 9 | 7 | 75 | 8 |
| 鑑定<br>Identify | 10 | 7 | 75 | 8 |
| スロウ・モンスター<br>Slow Monster | 11 | 7 | 75 | 7 |
| 周辺スリープ<br>Mass Sleep | 13 | 7 | 50 | 6 |
| テレポート・モンスター<br>Teleport Away | 18 | 12 | 60 | 8 |
| スピード<br>Haste Self | 22 | 12 | 60 | 8 |
| 真・感知<br>Detection True | 28 | 20 | 70 | 15 |
| 真・鑑定<br>Identify True | 33 | 30 | 75 | 20 |
| 物体と財宝感知<br>Detect items and Treasure | 3 | 3 | 25 | 15 |
| チャーム・モンスター<br>Charm Monster | 10 | 10 | 80 | 40 |
| 精神感知<br>Sense Minds | 14 | 10 | 60 | 25 |
| 街移動<br>Teleport to town | 18 | 30 | 70 | 40 |
| 自己分析<br>Self Knowledge | 20 | 18 | 85 | 50 |
| テレポート・レベル<br>Teleport Level | 20 | 18 | 60 | 25 |
| 帰還の呪文<br>Word of Recall | 25 | 25 | 75 | 19 |
| 次元の扉<br>Dimension Door | 40 | 40 | 80 | 100 |
| 調査<br>Probing | 10 | 10 | 40 | 20 |
| 爆発のルーン<br>Explosive Rune | 20 | 20 | 80 | 100 |
| 念動力<br>Telekinesis | 25 | 25 | 75 | 70 |
| 千里眼<br>Clairvoyance | 30 | 40 | 80 | 120 |
| 魅了の視線<br>Charm monsters | 33 | 35 | 60 | 100 |
| 錬金術<br>Alchemy | 42 | 50 | 90 | 175 |
| 怪物追放<br>Banishment | 43 | 40 | 55 | 200 |
| 無傷の球<br>Globe of Invulnerability | 45 | 70 | 85 | 250 |

### 自然/Nature

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Creatures | 1 | 1 | 23 | 4 |
| 稲妻<br>Lightning | 3 | 3 | 25 | 3 |
| 罠と扉感知<br>Detect Doors and Traps | 3 | 3 | 25 | 1 |
| 食糧生成<br>Produce Food | 4 | 4 | 35 | 4 |
| 日の光<br>Daylight | 4 | 4 | 50 | 5 |
| 動物習し<br>Animal Taming | 4 | 5 | 50 | 5 |
| 環境への耐性<br>Resist Environment | 5 | 5 | 50 | 5 |
| 傷と毒治療<br>Cure Wounds & Poison | 5 | 5 | 35 | 4 |
| 岩石溶解<br>Stone to Mud | 5 | 5 | 40 | 6 |
| アイス・ボルト<br>Frost Bolt | 5 | 5 | 30 | 6 |
| 自然の覚醒<br>Nature Awareness | 7 | 6 | 45 | 6 |
| ファイア・ボルト<br>Fire Bolt | 7 | 6 | 40 | 6 |
| 太陽光線<br>Ray of Sunlight | 9 | 6 | 30 | 5 |
| 足かせ<br>Entangle | 19 | 12 | 55 | 8 |
| 動物召喚<br>Summon Animal | 25 | 25 | 90 | 50 |
| 薬草治療<br>Herbal Healing | 40 | 60 | 90 | 50 |
| 階段生成<br>Stair Building | 9 | 12 | 40 | 44 |
| 肌石化<br>Stone Skin | 10 | 12 | 75 | 120 |
| 真・耐性<br>Resistance True | 15 | 20 | 85 | 60 |
| 森林創造<br>Forest Creation | 20 | 22 | 80 | 40 |
| 動物友和<br>Animal Friendship | 30 | 30 | 90 | 100 |
| 試金石<br>Stone Tell | 37 | 40 | 90 | 200 |
| 石の壁<br>Wall of Stone | 38 | 45 | 75 | 200 |
| 腐食防止<br>Protect from Corrosion | 40 | 90 | 90 | 250 |
| 地震<br>Earthquake | 20 | 18 | 60 | 25 |
| カマイタチ<br>Whirlwind | 23 | 23 | 80 | 50 |
| ブリザード<br>Blizzard | 25 | 25 | 75 | 29 |
| 稲妻嵐<br>Lightning Storm | 30 | 27 | 75 | 35 |
| 渦潮<br>Whirlpool | 35 | 30 | 85 | 65 |
| 陽光召喚<br>Call Sunlight | 37 | 35 | 90 | 100 |
| 精霊の刃<br>Elemental Branding | 40 | 90 | 95 | 250 |
| 自然の脅威<br>Nature's Wrath | 40 | 75 | 65 | 150 |

### カオス/Chaos

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 1 | 1 | 20 | 4 |
| トラップ/ドア破壊<br>Trap / Door Destruction | 1 | 2 | 22 | 4 |
| 閃光<br>Flash of Light | 2 | 2 | 25 | 4 |
| 混乱の手<br>Touch of Confusion | 5 | 5 | 30 | 1 |
| 魔力炸裂<br>Mana Burst | 9 | 6 | 50 | 1 |
| ファイア・ボルト<br>Fire Bolt | 13 | 9 | 45 | 6 |
| 力の拳<br>Fist of Force | 14 | 9 | 45 | 6 |
| テレポート<br>Teleport Self | 15 | 9 | 35 | 5 |
| ワンダー<br>Wonder | 17 | 10 | 25 | 5 |
| カオス・ボルト<br>Chaos Bolt | 19 | 12 | 45 | 9 |
| ソニック・ブーム<br>Sonic Boom | 21 | 13 | 45 | 10 |
| 破滅の矢<br>Doom Bolt | 23 | 15 | 50 | 11 |
| ファイア・ボール<br>Fire Ball | 25 | 16 | 50 | 12 |
| テレポート・アウェイ<br>Teleport Other | 25 | 18 | 60 | 8 |
| 破壊の言葉<br>Word of Destruction | 30 | 20 | 80 | 15 |
| ログルス発動<br>Invoke Logrus | 35 | 40 | 85 | 40 |
| 他者変容<br>Polymorph Other | 11 | 7 | 45 | 9 |
| 連鎖稲妻<br>Chain Lightning | 15 | 15 | 80 | 35 |
| 魔力封入<br>Arcane Binding | 16 | 14 | 80 | 35 |
| 原子分解<br>Disintegrate | 25 | 25 | 85 | 100 |
| 現実変容<br>Alter Reality | 30 | 25 | 85 | 150 |
| マジック・ロケット<br>Magic Rocket | 40 | 41 | 80 | 150 |
| 混沌の刃<br>Chaos Branding | 45 | 90 | 80 | 250 |
| 悪魔召喚<br>Summon Demon | 47 | 100 | 90 | 250 |
| 重力光線<br>Beam of Gravity | 20 | 20 | 66 | 8 |
| 流星群<br>Meteor Swarm | 35 | 32 | 85 | 35 |
| 焔の一撃<br>Flame Strike | 37 | 34 | 75 | 40 |
| 混沌召来<br>Call Chaos | 39 | 42 | 85 | 100 |
| 自己変容<br>Polymorph Self | 42 | 50 | 85 | 250 |
| 魔力の嵐<br>Mana Storm | 45 | 58 | 85 | 200 |
| ログルスのブレス<br>Breathe Logrus | 47 | 75 | 80 | 200 |
| 虚無召来<br>Call the Void | 49 | 100 | 85 | 250 |

### 暗黒/Death

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 無生命感知<br>Detect Unlife | 1 | 1 | 25 | 4 |
| 呪殺弾<br>Malediction | 2 | 2 | 25 | 4 |
| 邪悪感知<br>Detect Evil | 2 | 2 | 25 | 4 |
| 悪臭雲<br>Stinking Cloud | 3 | 3 | 27 | 3 |
| 黒い眠り<br>Black Sleep | 5 | 5 | 30 | 4 |
| 耐毒<br>Resist Poison | 7 | 10 | 75 | 6 |
| 恐慌<br>Horrify | 9 | 9 | 30 | 4 |
| アンデッド従属<br>Enslave Undead | 10 | 10 | 30 | 4 |
| エントロピーの球<br>Orb of Entropy | 12 | 12 | 40 | 5 |
| 地獄の矢<br>Nether Bolt | 13 | 12 | 30 | 4 |
| 殺戮雲<br>Cloud kill | 18 | 15 | 50 | 10 |
| モンスター消滅<br>Genocide One | 24 | 21 | 60 | 30 |
| 毒の刃<br>Poison Branding | 30 | 75 | 80 | 30 |
| 吸血の矢<br>Vampiric Bolt | 32 | 30 | 60 | 16 |
| 反魂の術<br>Animate dead | 36 | 35 | 80 | 70 |
| 抹殺<br>Genocide | 39 | 30 | 95 | 25 |
| 狂戦士化<br>Berserk | 10 | 20 | 80 | 180 |
| 悪霊召喚<br>Invoke Spirits | 10 | 15 | 80 | 30 |
| 暗黒の矢<br>Dark Bolt | 11 | 11 | 30 | 15 |
| 狂乱戦士<br>Battle Frenzy | 30 | 25 | 75 | 50 |
| 吸血の刃<br>Vampiric Branding | 34 | 90 | 70 | 90 |
| 吸血の連矢<br>Vampiric Bolts | 36 | 35 | 60 | 125 |
| 死の言魂<br>Nether Wave | 38 | 35 | 70 | 40 |
| 暗黒の嵐<br>Darkness Storm | 40 | 40 | 70 | 200 |
| 死の光線<br>Death Ray | 20 | 20 | 75 | 50 |
| 死者召喚<br>Raise the Dead | 25 | 66 | 95 | 250 |
| 死者の秘伝<br>Secrets of the Dead | 30 | 40 | 95 | 250 |
| 吸血鬼変化<br>Polymorph Vampire | 35 | 40 | 80 | 100 |
| 経験値復活<br>Restore Life | 42 | 50 | 75 | 150 |
| 周辺抹殺<br>Mass Genocide | 43 | 75 | 80 | 100 |
| 地獄の劫火<br>Hellfire | 45 | 95 | 90 | 250 |
| 幽体化<br>Wraithform | 47 | 100 | 90 | 250 |

### トランプ/Trump

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| ショート・テレポート<br>Phase Door | 1 | 1 | 25 | 3 |
| 蜘蛛のカード<br>Trump Spiders | 3 | 3 | 25 | 4 |
| シャッフル<br>Shuffle | 5 | 5 | 37 | 8 |
| フロア・リセット<br>Reset Recall | 6 | 6 | 40 | 8 |
| テレポート<br>Teleport | 7 | 7 | 20 | 4 |
| 感知のカード<br>Trump Spying | 11 | 12 | 30 | 6 |
| テレポート・モンスター<br>Teleport Away | 14 | 15 | 30 | 5 |
| 動物のカード<br>Trump Animals | 18 | 20 | 30 | 8 |
| 移動のカード<br>Trump Reach | 20 | 20 | 40 | 8 |
| カミカゼのカード<br>Trump Kamikaze | 23 | 20 | 35 | 9 |
| 幻霊召喚<br>Phantasmal Servant | 25 | 24 | 30 | 8 |
| スピード・モンスター<br>Haste Monster | 30 | 28 | 40 | 12 |
| テレポート・レベル<br>Teleport Level | 33 | 30 | 35 | 10 |
| 次元の扉<br>Dimension Door | 35 | 33 | 45 | 12 |
| 帰還の呪文<br>Word of Recall | 40 | 35 | 40 | 15 |
| 怪物追放<br>Banish | 42 | 40 | 35 | 12 |
| 位置交換のカード<br>Swap Position | 22 | 35 | 70 | 40 |
| アンデッドのカード<br>Trump Undead | 24 | 24 | 35 | 25 |
| 爬虫類のカード<br>Trump Reptile | 26 | 26 | 35 | 30 |
| モンスターのカード<br>Trump Monsters | 30 | 25 | 35 | 9 |
| ハウンドのカード<br>Trump Hounds | 30 | 30 | 35 | 35 |
| トランプの刃<br>Trump Branding | 35 | 70 | 40 | 100 |
| 人間トランプ<br>Living Trump | 40 | 100 | 45 | 250 |
| サイバーデーモンのカード<br>Trump Cyberdemon | 45 | 100 | 45 | 200 |
| 予見のカード<br>Trump Divination | 30 | 30 | 30 | 50 |
| 知識のカード<br>Trump Lore | 35 | 50 | 45 | 100 |
| 回復モンスター<br>Heal Monster | 36 | 55 | 40 | 150 |
| ドラゴンのカード<br>Trump Dragon | 39 | 80 | 40 | 150 |
| 隕石のカード<br>Trump Meteor | 41 | 45 | 70 | 100 |
| デーモンのカード<br>Trump Demon | 47 | 100 | 40 | 150 |
| 地獄のカード<br>Trump Greater Undead | 48 | 100 | 40 | 200 |
| 古代ドラゴンのカード<br>Trump Ancient Dragon | 49 | 100 | 40 | 220 |

### 秘術/Arcane

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 電撃<br>Zap | 1 | 1 | 20 | 4 |
| 魔法の施錠<br>Wizard Lock | 1 | 1 | 33 | 5 |
| 透明体感知<br>Detect Invisibility | 1 | 1 | 33 | 4 |
| モンスター感知<br>Detect Monsters | 2 | 1 | 33 | 5 |
| ショート・テレポート<br>Blink | 2 | 2 | 33 | 5 |
| ライト・エリア<br>Light Area | 4 | 4 | 40 | 6 |
| 罠と扉 破壊<br>Trap & Door Destruction | 5 | 5 | 33 | 7 |
| 軽傷の治癒<br>Cure Light Wounds | 6 | 5 | 44 | 5 |
| 罠と扉 感知<br>Detect Doors & Traps | 7 | 6 | 40 | 7 |
| 燃素<br>Phlogiston | 8 | 8 | 60 | 7 |
| 財宝感知<br>Detect Treasure | 9 | 8 | 50 | 6 |
| 魔法 感知<br>Detect Enchantment | 9 | 9 | 50 | 6 |
| アイテム感知<br>Detect Objects | 9 | 9 | 50 | 6 |
| 解毒<br>Cure Poison | 11 | 10 | 50 | 6 |
| 耐冷<br>Resist Cold | 12 | 12 | 50 | 5 |
| 耐火<br>Resist Fire | 13 | 12 | 50 | 5 |
| 耐電<br>Resist Lightning | 14 | 12 | 50 | 5 |
| 耐酸<br>Resist Acid | 15 | 12 | 50 | 5 |
| 重傷の治癒<br>Cure Medium Wounds | 16 | 14 | 33 | 6 |
| テレポート<br>Teleport | 18 | 15 | 50 | 8 |
| 鑑定<br>Identify | 20 | 20 | 60 | 25 |
| 岩石溶解<br>Stone to Mud | 22 | 16 | 60 | 9 |
| 閃光<br>Ray of Light | 25 | 18 | 60 | 9 |
| 空腹充足<br>Satisfy Hunger | 28 | 20 | 70 | 12 |
| 透明視認<br>See Invisible | 28 | 20 | 60 | 13 |
| エレメンタル召喚<br>Conjure Elemental | 31 | 25 | 70 | 30 |
| テレポート・レベル<br>Teleport Level | 35 | 35 | 80 | 25 |
| テレポート・モンスター<br>Teleport Away | 40 | 30 | 70 | 25 |
| 元素の球<br>Elemental Ball | 41 | 30 | 66 | 30 |
| 全感知<br>Detection | 42 | 30 | 80 | 40 |
| 帰還の呪文<br>Word of Recall | 45 | 50 | 70 | 50 |
| 千里眼<br>Clairvoyance | 49 | 100 | 80 | 200 |

### 匠/Craft

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 赤外線視力<br>Infravision | 1 | 1 | 20 | 4 |
| 回復力強化<br>Regeneration | 2 | 2 | 20 | 4 |
| 空腹充足<br>Satisfy Hunger | 3 | 3 | 30 | 3 |
| 耐冷気<br>Resist Cold | 5 | 5 | 35 | 5 |
| 耐火炎<br>Resist Fire | 6 | 5 | 35 | 5 |
| 士気高揚<br>Heroism | 8 | 6 | 45 | 6 |
| 耐電撃<br>Resist Lightning | 9 | 5 | 35 | 5 |
| 耐酸<br>Resist Acid | 10 | 5 | 35 | 5 |
| 透明視認<br>See Invisibility | 12 | 12 | 45 | 4 |
| 解呪<br>Remove Curse | 15 | 14 | 40 | 4 |
| 耐毒<br>Resist Poison | 17 | 15 | 60 | 6 |
| 狂戦士化<br>Berserk | 20 | 17 | 75 | 80 |
| 自己分析<br>Self Knowledge | 23 | 18 | 85 | 50 |
| 対邪悪結界<br>Protection from Evil | 26 | 22 | 50 | 4 |
| 癒し<br>Cure | 29 | 30 | 60 | 5 |
| 魔法剣<br>Mana Branding | 38 | 65 | 95 | 50 |
| テレパシー<br>Telepathy | 12 | 12 | 45 | 12 |
| 肌石化<br>Stone Skin | 14 | 10 | 75 | 120 |
| 全耐性<br>Resistance | 20 | 20 | 85 | 60 |
| スピード<br>Haste Self | 24 | 12 | 60 | 10 |
| 壁抜け<br>Walk through Wall | 30 | 55 | 80 | 50 |
| 盾磨き<br>Polish Shield | 34 | 70 | 80 | 150 |
| ゴーレム製造<br>Create Golem | 41 | 80 | 90 | 200 |
| 魔法の鎧<br>Magical armor | 45 | 55 | 70 | 200 |
| 装備無力化<br>Remove Enchantment | 14 | 14 | 65 | 50 |
| 呪い粉砕<br>Remove All Curse | 30 | 32 | 75 | 150 |
| 完全なる知識<br>Knowledge True | 36 | 45 | 90 | 200 |
| 武器強化<br>Enchant Weapon | 38 | 80 | 95 | 200 |
| 防具強化<br>Enchant Armor | 38 | 100 | 95 | 200 |
| 武器属性付与<br>Brand Weapon | 40 | 100 | 90 | 250 |
| 人間トランプ<br>Living Trump | 43 | 100 | 70 | 250 |
| 属性への免疫<br>Immunity | 47 | 70 | 80 | 250 |

### 悪魔/Daemon

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 1 | 1 | 20 | 4 |
| 無生命感知<br>Detect Unlife | 2 | 1 | 22 | 1 |
| 邪なる祝福<br>Evil Bless | 3 | 2 | 25 | 4 |
| 耐火炎<br>Resist Fire | 4 | 5 | 30 | 4 |
| ファイア・ボルト<br>Fire Bolt | 7 | 6 | 40 | 6 |
| 古代の死霊召喚<br>Summon Manes | 9 | 9 | 35 | 5 |
| 地獄球<br>Nether Ball | 11 | 13 | 40 | 10 |
| 士気高揚<br>Raise the Morale | 14 | 9 | 50 | 4 |
| ビジョン<br>Vision | 17 | 15 | 60 | 10 |
| 耐地獄<br>Resist Nether | 20 | 18 | 50 | 11 |
| プラズマ・ボルト<br>Plasma bolt | 23 | 15 | 50 | 12 |
| ファイア・ボール<br>Fire Ball | 25 | 13 | 45 | 12 |
| 炎の刃<br>Fire Branding | 27 | 75 | 80 | 30 |
| 地獄の波動<br>Nether Wave | 28 | 18 | 80 | 100 |
| 堕落<br>Corrupt | 30 | 30 | 70 | 15 |
| デーモン召喚<br>Summon Demon | 33 | 70 | 85 | 40 |
| 悪魔の目<br>Devilish Eye | 12 | 12 | 45 | 9 |
| 悪魔のクローク<br>Devil Cloak | 15 | 20 | 60 | 20 |
| 溶岩流<br>Lava Flow | 25 | 22 | 65 | 35 |
| プラズマ球<br>Plasma Ball | 34 | 30 | 80 | 100 |
| 悪魔変化<br>Polymorph Demon | 35 | 40 | 80 | 100 |
| 火炎破<br>Fireblast | 36 | 35 | 60 | 100 |
| サキュバスの接吻<br>Succubus's Kiss | 40 | 40 | 70 | 40 |
| 破滅の手<br>Doom Hand | 46 | 80 | 80 | 250 |
| 不滅の肉体<br>Immortal Body | 26 | 25 | 85 | 35 |
| 狂気の円環<br>Insanity Circle | 36 | 35 | 80 | 200 |
| ペット爆破<br>Explode Pets | 41 | 50 | 85 | 100 |
| グレーターデーモン召喚<br>Summon Greater Demon | 43 | 100 | 90 | 250 |
| 炎の嵐<br>Fire Storm | 44 | 58 | 85 | 200 |
| 地獄嵐<br>Nether Storm | 45 | 58 | 85 | 200 |
| 深淵招来<br>Call the Abyss | 47 | 90 | 80 | 200 |
| 魔王変化<br>Polymorph Demonlord | 49 | 80 | 85 | 250 |

### 破邪/Crusade

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 光のしずく<br>Drip of Light | 1 | 1 | 20 | 4 |
| 邪悪存在感知<br>Detect Evil | 2 | 1 | 15 | 4 |
| 開かれた道<br>Unbarring Ways | 6 | 5 | 33 | 4 |
| 耐光耐暗<br>Resist Lite and Dark | 7 | 10 | 75 | 4 |
| 懲罰<br>Punishment | 8 | 6 | 40 | 6 |
| 入口<br>Portal | 9 | 7 | 30 | 2 |
| 身体浄化<br>Purify | 15 | 11 | 55 | 4 |
| 解呪<br>Remove Curse | 23 | 20 | 70 | 5 |
| 士気高揚<br>Heroism | 9 | 9 | 50 | 8 |
| 邪悪飛ばし<br>Scatter Evil | 16 | 15 | 55 | 8 |
| 聖なる光球<br>Holy Orb | 17 | 14 | 50 | 4 |
| 啓明<br>Revelation | 18 | 15 | 60 | 8 |
| 対邪悪結界<br>Protection from Evil | 29 | 23 | 60 | 10 |
| 呪い退散<br>Dispel Curse | 30 | 25 | 80 | 10 |
| 太陽の槍<br>Sunlance | 30 | 30 | 70 | 15 |
| 聖なる御言葉<br>Holy Word | 40 | 35 | 85 | 20 |
| 聖なるオーラ<br>Holy Aura | 21 | 16 | 60 | 70 |
| 悪魔祓い<br>Exorcism | 30 | 55 | 80 | 50 |
| 聖なる刃<br>Holy Blade | 34 | 75 | 95 | 100 |
| 熾天使の抱擁<br>Seraph's Embrace | 35 | 40 | 80 | 70 |
| 裁きの雷<br>Judgment Thunder | 36 | 35 | 60 | 50 |
| 太陽降下<br>Sunfall | 40 | 45 | 70 | 200 |
| 魔力消去<br>Dispel Magic | 40 | 40 | 70 | 250 |
| 天使召喚<br>Summon Angel | 44 | 100 | 90 | 250 |
| 邪悪追放<br>Banish Evil | 32 | 32 | 75 | 100 |
| ハルマゲドン<br>Armageddon | 36 | 22 | 80 | 150 |
| 目には目を<br>An Eye for an Eye | 40 | 40 | 80 | 150 |
| 黒の防御円<br>Circle of Protection Black | 41 | 50 | 85 | 200 |
| 神の怒り<br>Wrath of the God | 43 | 65 | 90 | 200 |
| 神雷<br>Divine Thunder | 44 | 58 | 85 | 250 |
| 神威<br>Divine Intervention | 46 | 90 | 90 | 200 |
| 神性変異<br>Divine Transformation | 49 | 80 | 85 | 250 |

## 赤魔道師/Red-Mage

### 生命/Life

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 軽傷の治癒<br>Cure Light Wounds | 2 | 2 | 30 | 4 |
| 祝福<br>Bless | 4 | 4 | 35 | 4 |
| 軽傷<br>Cause Light Wounds | 5 | 5 | 35 | 4 |
| 光の召喚<br>Call Light | 7 | 8 | 35 | 4 |
| 罠 & 隠し扉感知<br>Detect Doors & Traps | 9 | 9 | 35 | 4 |
| 重傷の治癒<br>Cure Medium Wounds | 11 | 10 | 40 | 4 |
| 解毒<br>Cure Poison | 15 | 15 | 40 | 3 |
| 空腹充足<br>Satisfy Hunger | 18 | 18 | 45 | 3 |
| 解呪<br>Remove Curse | 20 | 20 | 45 | 4 |
| 重傷<br>Cause Medium Wounds | 23 | 23 | 50 | 4 |
| 致命傷の治癒<br>Cure Critical Wounds | 26 | 25 | 50 | 4 |
| 耐熱耐寒<br>Resist Heat and Cold | 30 | 28 | 50 | 4 |
| 周辺感知<br>Sense Surroundings | 34 | 30 | 50 | 4 |
| パニック・アンデッド<br>Turn Undead | 38 | 32 | 50 | 4 |
| 体力回復<br>Healing | 42 | 38 | 55 | 5 |
| 結界の紋章<br>Rune of Protection | 45 | 80 | 75 | 5 |
| *解呪*<br>Dispel Curse | 99 | 0 | 0 | 0 |
| 鑑識<br>Perception | 99 | 0 | 0 | 0 |
| アンデッド退散<br>Dispel Undead | 99 | 0 | 0 | 0 |
| 凪の刻<br>Day of the Dove | 99 | 0 | 0 | 0 |
| 致命傷<br>Cause Critical Wounds | 99 | 0 | 0 | 0 |
| 帰還の詔<br>Word of Recall | 99 | 0 | 0 | 0 |
| 真実の祭壇<br>Alter Reality | 99 | 0 | 0 | 0 |
| 真・結界<br>Warding True | 99 | 0 | 0 | 0 |
| 不毛化<br>Sterilization | 99 | 0 | 0 | 0 |
| 全感知<br>Detection | 99 | 0 | 0 | 0 |
| アンデッド消滅<br>Annihilate Undead | 99 | 0 | 0 | 0 |
| 千里眼<br>Clairvoyance | 99 | 0 | 0 | 0 |
| 全復活<br>Restoration | 99 | 0 | 0 | 0 |
| *体力回復*<br>Healing True | 99 | 0 | 0 | 0 |
| 聖なるビジョン<br>Holy Vision | 99 | 0 | 0 | 0 |
| 究極の耐性<br>Ultimate Resistance | 99 | 0 | 0 | 0 |

### 仙術/Sorcery

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Monsters | 3 | 1 | 50 | 1 |
| ショート・テレポート<br>Phase Door | 5 | 2 | 55 | 1 |
| 罠と扉感知<br>Detect Doors and Traps | 7 | 3 | 65 | 1 |
| ライト・エリア<br>Light Area | 8 | 4 | 65 | 1 |
| パニック・モンスター<br>Confuse Monster | 12 | 7 | 75 | 1 |
| テレポート<br>Teleport | 15 | 8 | 75 | 1 |
| スリープ・モンスター<br>Sleep Monster | 18 | 10 | 75 | 1 |
| 魔力充填<br>Recharging | 22 | 13 | 80 | 1 |
| 魔法の地図<br>Magic Mapping | 26 | 16 | 80 | 1 |
| 鑑定<br>Identify | 29 | 17 | 80 | 1 |
| スロウ・モンスター<br>Slow Monster | 32 | 19 | 75 | 2 |
| 周辺スリープ<br>Mass Sleep | 34 | 23 | 80 | 4 |
| テレポート・モンスター<br>Teleport Away | 35 | 26 | 80 | 5 |
| スピード<br>Haste Self | 39 | 29 | 70 | 6 |
| 真・感知<br>Detection True | 42 | 35 | 80 | 12 |
| 真・鑑定<br>Identify True | 46 | 40 | 75 | 20 |
| 物体と財宝感知<br>Detect items and Treasure | 99 | 0 | 0 | 0 |
| チャーム・モンスター<br>Charm Monster | 99 | 0 | 0 | 0 |
| 精神感知<br>Sense Minds | 99 | 0 | 0 | 0 |
| 街移動<br>Teleport to town | 99 | 0 | 0 | 0 |
| 自己分析<br>Self Knowledge | 99 | 0 | 0 | 0 |
| テレポート・レベル<br>Teleport Level | 99 | 0 | 0 | 0 |
| 帰還の呪文<br>Word of Recall | 99 | 0 | 0 | 0 |
| 次元の扉<br>Dimension Door | 99 | 0 | 0 | 0 |
| 調査<br>Probing | 99 | 0 | 0 | 0 |
| 爆発のルーン<br>Explosive Rune | 99 | 0 | 0 | 0 |
| 念動力<br>Telekinesis | 99 | 0 | 0 | 0 |
| 千里眼<br>Clairvoyance | 99 | 0 | 0 | 0 |
| 魅了の視線<br>Charm monsters | 99 | 0 | 0 | 0 |
| 錬金術<br>Alchemy | 99 | 0 | 0 | 0 |
| 怪物追放<br>Banishment | 99 | 0 | 0 | 0 |
| 無傷の球<br>Globe of Invulnerability | 99 | 0 | 0 | 0 |

### 自然/Nature

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Creatures | 3 | 1 | 35 | 2 |
| 稲妻<br>Lightning | 4 | 3 | 40 | 2 |
| 罠と扉感知<br>Detect Doors and Traps | 6 | 5 | 40 | 3 |
| 食糧生成<br>Produce Food | 7 | 8 | 55 | 2 |
| 日の光<br>Daylight | 9 | 8 | 50 | 3 |
| 動物習し<br>Animal Taming | 10 | 8 | 50 | 3 |
| 環境への耐性<br>Resist Environment | 12 | 9 | 50 | 3 |
| 傷と毒治療<br>Cure Wounds & Poison | 14 | 10 | 45 | 3 |
| 岩石溶解<br>Stone to Mud | 16 | 10 | 80 | 4 |
| アイス・ボルト<br>Frost Bolt | 18 | 12 | 40 | 3 |
| 自然の覚醒<br>Nature Awareness | 19 | 13 | 40 | 4 |
| ファイア・ボルト<br>Fire Bolt | 21 | 15 | 55 | 4 |
| 太陽光線<br>Ray of Sunlight | 23 | 15 | 55 | 4 |
| 足かせ<br>Entangle | 26 | 27 | 65 | 8 |
| 動物召喚<br>Summon Animal | 37 | 38 | 75 | 10 |
| 薬草治療<br>Herbal Healing | 49 | 67 | 80 | 70 |
| 階段生成<br>Stair Building | 99 | 0 | 0 | 0 |
| 肌石化<br>Stone Skin | 99 | 0 | 0 | 0 |
| 真・耐性<br>Resistance True | 99 | 0 | 0 | 0 |
| 森林創造<br>Forest Creation | 99 | 0 | 0 | 0 |
| 動物友和<br>Animal Friendship | 99 | 0 | 0 | 0 |
| 試金石<br>Stone Tell | 99 | 0 | 0 | 0 |
| 石の壁<br>Wall of Stone | 99 | 0 | 0 | 0 |
| 腐食防止<br>Protect from Corrosion | 99 | 0 | 0 | 0 |
| 地震<br>Earthquake | 99 | 0 | 0 | 0 |
| カマイタチ<br>Whirlwind | 99 | 0 | 0 | 0 |
| ブリザード<br>Blizzard | 99 | 0 | 0 | 0 |
| 稲妻嵐<br>Lightning Storm | 99 | 0 | 0 | 0 |
| 渦潮<br>Whirlpool | 99 | 0 | 0 | 0 |
| 陽光召喚<br>Call Sunlight | 99 | 0 | 0 | 0 |
| 精霊の刃<br>Elemental Branding | 99 | 0 | 0 | 0 |
| 自然の脅威<br>Nature's Wrath | 99 | 0 | 0 | 0 |

### カオス/Chaos

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 3 | 2 | 20 | 1 |
| トラップ/ドア破壊<br>Trap / Door Destruction | 4 | 3 | 35 | 2 |
| 閃光<br>Flash of Light | 6 | 4 | 35 | 2 |
| 混乱の手<br>Touch of Confusion | 9 | 6 | 45 | 2 |
| 魔力炸裂<br>Mana Burst | 16 | 14 | 40 | 2 |
| ファイア・ボルト<br>Fire Bolt | 23 | 18 | 50 | 6 |
| 力の拳<br>Fist of Force | 26 | 24 | 60 | 3 |
| テレポート<br>Teleport Self | 28 | 25 | 60 | 3 |
| ワンダー<br>Wonder | 29 | 26 | 60 | 5 |
| カオス・ボルト<br>Chaos Bolt | 32 | 29 | 60 | 8 |
| ソニック・ブーム<br>Sonic Boom | 35 | 35 | 70 | 13 |
| 破滅の矢<br>Doom Bolt | 38 | 36 | 70 | 10 |
| ファイア・ボール<br>Fire Ball | 41 | 40 | 75 | 15 |
| テレポート・アウェイ<br>Teleport Other | 43 | 35 | 65 | 5 |
| 破壊の言葉<br>Word of Destruction | 46 | 38 | 95 | 15 |
| ログルス発動<br>Invoke Logrus | 49 | 60 | 85 | 30 |
| 他者変容<br>Polymorph Other | 99 | 0 | 0 | 0 |
| 連鎖稲妻<br>Chain Lightning | 99 | 0 | 0 | 0 |
| 魔力封入<br>Arcane Binding | 99 | 0 | 0 | 0 |
| 原子分解<br>Disintegrate | 99 | 0 | 0 | 0 |
| 現実変容<br>Alter Reality | 99 | 0 | 0 | 0 |
| マジック・ロケット<br>Magic Rocket | 99 | 0 | 0 | 0 |
| 混沌の刃<br>Chaos Branding | 99 | 0 | 0 | 0 |
| 悪魔召喚<br>Summon Demon | 99 | 0 | 0 | 0 |
| 重力光線<br>Beam of Gravity | 99 | 0 | 0 | 0 |
| 流星群<br>Meteor Swarm | 99 | 0 | 0 | 0 |
| 焔の一撃<br>Flame Strike | 99 | 0 | 0 | 0 |
| 混沌召来<br>Call Chaos | 99 | 0 | 0 | 0 |
| 自己変容<br>Polymorph Self | 99 | 0 | 0 | 0 |
| 魔力の嵐<br>Mana Storm | 99 | 0 | 0 | 0 |
| ログルスのブレス<br>Breathe Logrus | 99 | 0 | 0 | 0 |
| 虚無召来<br>Call the Void | 99 | 0 | 0 | 0 |

### 暗黒/Death

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 無生命感知<br>Detect Unlife | 2 | 2 | 25 | 4 |
| 呪殺弾<br>Malediction | 4 | 2 | 25 | 4 |
| 邪悪感知<br>Detect Evil | 6 | 4 | 25 | 4 |
| 悪臭雲<br>Stinking Cloud | 8 | 6 | 27 | 4 |
| 黒い眠り<br>Black Sleep | 11 | 10 | 30 | 4 |
| 耐毒<br>Resist Poison | 14 | 13 | 75 | 6 |
| 恐慌<br>Horrify | 16 | 14 | 30 | 4 |
| アンデッド従属<br>Enslave Undead | 20 | 18 | 40 | 5 |
| エントロピーの球<br>Orb of Entropy | 22 | 21 | 40 | 5 |
| 地獄の矢<br>Nether Bolt | 25 | 22 | 30 | 4 |
| 殺戮雲<br>Cloud kill | 27 | 27 | 50 | 10 |
| モンスター消滅<br>Genocide One | 35 | 35 | 85 | 10 |
| 毒の刃<br>Poison Branding | 38 | 90 | 90 | 30 |
| 吸血の矢<br>Vampiric Bolt | 41 | 38 | 60 | 16 |
| 反魂の術<br>Animate dead | 48 | 50 | 80 | 70 |
| 抹殺<br>Genocide | 50 | 70 | 90 | 100 |
| 狂戦士化<br>Berserk | 99 | 0 | 0 | 0 |
| 悪霊召喚<br>Invoke Spirits | 99 | 0 | 0 | 0 |
| 暗黒の矢<br>Dark Bolt | 99 | 0 | 0 | 0 |
| 狂乱戦士<br>Battle Frenzy | 99 | 0 | 0 | 0 |
| 吸血の刃<br>Vampiric Branding | 99 | 0 | 0 | 0 |
| 吸血の連矢<br>Vampiric Bolts | 99 | 0 | 0 | 0 |
| 死の言魂<br>Nether Wave | 99 | 0 | 0 | 0 |
| 暗黒の嵐<br>Darkness Storm | 99 | 0 | 0 | 0 |
| 死の光線<br>Death Ray | 99 | 0 | 0 | 0 |
| 死者召喚<br>Raise the Dead | 99 | 0 | 0 | 0 |
| 死者の秘伝<br>Secrets of the Dead | 99 | 0 | 0 | 0 |
| 吸血鬼変化<br>Polymorph Vampire | 99 | 0 | 0 | 0 |
| 経験値復活<br>Restore Life | 99 | 0 | 0 | 0 |
| 周辺抹殺<br>Mass Genocide | 99 | 0 | 0 | 0 |
| 地獄の劫火<br>Hellfire | 99 | 0 | 0 | 0 |
| 幽体化<br>Wraithform | 99 | 0 | 0 | 0 |

### トランプ/Trump

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| ショート・テレポート<br>Phase Door | 3 | 2 | 25 | 3 |
| 蜘蛛のカード<br>Trump Spiders | 7 | 5 | 25 | 4 |
| シャッフル<br>Shuffle | 9 | 8 | 37 | 8 |
| フロア・リセット<br>Reset Recall | 12 | 10 | 40 | 8 |
| テレポート<br>Teleport | 15 | 12 | 20 | 4 |
| 感知のカード<br>Trump Spying | 18 | 17 | 30 | 6 |
| テレポート・モンスター<br>Teleport Away | 21 | 23 | 30 | 5 |
| 動物のカード<br>Trump Animals | 25 | 30 | 30 | 8 |
| 移動のカード<br>Trump Reach | 29 | 25 | 40 | 8 |
| カミカゼのカード<br>Trump Kamikaze | 32 | 27 | 35 | 9 |
| 幻霊召喚<br>Phantasmal Servant | 35 | 30 | 30 | 8 |
| スピード・モンスター<br>Haste Monster | 38 | 40 | 40 | 12 |
| テレポート・レベル<br>Teleport Level | 42 | 44 | 35 | 10 |
| 次元の扉<br>Dimension Door | 44 | 45 | 45 | 12 |
| 帰還の呪文<br>Word of Recall | 47 | 51 | 40 | 15 |
| 怪物追放<br>Banish | 49 | 55 | 35 | 12 |
| 位置交換のカード<br>Swap Position | 99 | 0 | 0 | 0 |
| アンデッドのカード<br>Trump Undead | 99 | 0 | 0 | 0 |
| 爬虫類のカード<br>Trump Reptile | 99 | 0 | 0 | 0 |
| モンスターのカード<br>Trump Monsters | 99 | 0 | 0 | 0 |
| ハウンドのカード<br>Trump Hounds | 99 | 0 | 0 | 0 |
| トランプの刃<br>Trump Branding | 99 | 0 | 0 | 0 |
| 人間トランプ<br>Living Trump | 99 | 0 | 0 | 0 |
| サイバーデーモンのカード<br>Trump Cyberdemon | 99 | 0 | 0 | 0 |
| 予見のカード<br>Trump Divination | 99 | 0 | 0 | 0 |
| 知識のカード<br>Trump Lore | 99 | 0 | 0 | 0 |
| 回復モンスター<br>Heal Monster | 99 | 0 | 0 | 0 |
| ドラゴンのカード<br>Trump Dragon | 99 | 0 | 0 | 0 |
| 隕石のカード<br>Trump Meteor | 99 | 0 | 0 | 0 |
| デーモンのカード<br>Trump Demon | 99 | 0 | 0 | 0 |
| 地獄のカード<br>Trump Greater Undead | 99 | 0 | 0 | 0 |
| 古代ドラゴンのカード<br>Trump Ancient Dragon | 99 | 0 | 0 | 0 |

### 秘術/Arcane

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 電撃<br>Zap | 1 | 1 | 20 | 4 |
| 魔法の施錠<br>Wizard Lock | 1 | 1 | 33 | 5 |
| 透明体感知<br>Detect Invisibility | 2 | 1 | 33 | 4 |
| モンスター感知<br>Detect Monsters | 2 | 2 | 33 | 5 |
| ショート・テレポート<br>Blink | 3 | 3 | 33 | 5 |
| ライト・エリア<br>Light Area | 5 | 5 | 40 | 6 |
| 罠と扉 破壊<br>Trap & Door Destruction | 6 | 6 | 33 | 7 |
| 軽傷の治癒<br>Cure Light Wounds | 7 | 7 | 44 | 5 |
| 罠と扉 感知<br>Detect Doors & Traps | 8 | 8 | 40 | 7 |
| 燃素<br>Phlogiston | 9 | 9 | 60 | 7 |
| 財宝感知<br>Detect Treasure | 10 | 10 | 50 | 6 |
| 魔法 感知<br>Detect Enchantment | 11 | 11 | 50 | 6 |
| アイテム感知<br>Detect Objects | 13 | 11 | 50 | 6 |
| 解毒<br>Cure Poison | 14 | 12 | 50 | 6 |
| 耐冷<br>Resist Cold | 15 | 13 | 50 | 5 |
| 耐火<br>Resist Fire | 16 | 14 | 50 | 5 |
| 耐電<br>Resist Lightning | 17 | 15 | 50 | 5 |
| 耐酸<br>Resist Acid | 18 | 16 | 50 | 5 |
| 重傷の治癒<br>Cure Medium Wounds | 19 | 17 | 33 | 6 |
| テレポート<br>Teleport | 20 | 20 | 50 | 8 |
| 鑑定<br>Identify | 23 | 28 | 60 | 25 |
| 岩石溶解<br>Stone to Mud | 25 | 24 | 60 | 9 |
| 閃光<br>Ray of Light | 28 | 25 | 60 | 9 |
| 空腹充足<br>Satisfy Hunger | 30 | 28 | 70 | 12 |
| 透明視認<br>See Invisible | 33 | 30 | 60 | 13 |
| エレメンタル召喚<br>Conjure Elemental | 37 | 33 | 80 | 40 |
| テレポート・レベル<br>Teleport Level | 40 | 36 | 80 | 25 |
| テレポート・モンスター<br>Teleport Away | 44 | 38 | 70 | 25 |
| 元素の球<br>Elemental Ball | 46 | 40 | 66 | 30 |
| 全感知<br>Detection | 47 | 42 | 80 | 40 |
| 帰還の呪文<br>Word of Recall | 48 | 60 | 70 | 50 |
| 千里眼<br>Clairvoyance | 50 | 125 | 80 | 200 |

### 匠/Craft

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 赤外線視力<br>Infravision | 2 | 2 | 40 | 2 |
| 回復力強化<br>Regeneration | 4 | 4 | 40 | 2 |
| 空腹充足<br>Satisfy Hunger | 7 | 6 | 45 | 1 |
| 耐冷気<br>Resist Cold | 10 | 12 | 50 | 2 |
| 耐火炎<br>Resist Fire | 13 | 12 | 50 | 2 |
| 士気高揚<br>Heroism | 16 | 14 | 55 | 3 |
| 耐電撃<br>Resist Lightning | 19 | 12 | 50 | 2 |
| 耐酸<br>Resist Acid | 21 | 12 | 50 | 2 |
| 透明視認<br>See Invisibility | 25 | 20 | 55 | 2 |
| 解呪<br>Remove Curse | 29 | 23 | 60 | 2 |
| 耐毒<br>Resist Poison | 32 | 27 | 65 | 3 |
| 狂戦士化<br>Berserk | 36 | 31 | 75 | 40 |
| 自己分析<br>Self Knowledge | 38 | 26 | 70 | 25 |
| 対邪悪結界<br>Protection from Evil | 41 | 40 | 70 | 2 |
| 癒し<br>Cure | 44 | 38 | 55 | 3 |
| 魔法剣<br>Mana Branding | 46 | 70 | 80 | 70 |
| テレパシー<br>Telepathy | 99 | 0 | 0 | 0 |
| 肌石化<br>Stone Skin | 99 | 0 | 0 | 0 |
| 全耐性<br>Resistance | 99 | 0 | 0 | 0 |
| スピード<br>Haste Self | 99 | 0 | 0 | 0 |
| 壁抜け<br>Walk through Wall | 99 | 0 | 0 | 0 |
| 盾磨き<br>Polish Shield | 99 | 0 | 0 | 0 |
| ゴーレム製造<br>Create Golem | 99 | 0 | 0 | 0 |
| 魔法の鎧<br>Magical armor | 99 | 0 | 0 | 0 |
| 装備無力化<br>Remove Enchantment | 99 | 0 | 0 | 0 |
| 呪い粉砕<br>Remove All Curse | 99 | 0 | 0 | 0 |
| 完全なる知識<br>Knowledge True | 99 | 0 | 0 | 0 |
| 武器強化<br>Enchant Weapon | 99 | 0 | 0 | 0 |
| 防具強化<br>Enchant Armor | 99 | 0 | 0 | 0 |
| 武器属性付与<br>Brand Weapon | 99 | 0 | 0 | 0 |
| 人間トランプ<br>Living Trump | 99 | 0 | 0 | 0 |
| 属性への免疫<br>Immunity | 99 | 0 | 0 | 0 |

### 悪魔/Daemon

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| マジック・ミサイル<br>Magic Missile | 3 | 2 | 20 | 1 |
| 無生命感知<br>Detect Unlife | 5 | 3 | 35 | 2 |
| 邪なる祝福<br>Evil Bless | 7 | 5 | 35 | 2 |
| 耐火炎<br>Resist Fire | 10 | 8 | 45 | 2 |
| ファイア・ボルト<br>Fire Bolt | 16 | 12 | 60 | 3 |
| 古代の死霊召喚<br>Summon Manes | 21 | 18 | 60 | 3 |
| 地獄球<br>Nether Ball | 23 | 25 | 60 | 5 |
| 士気高揚<br>Raise the Morale | 26 | 15 | 66 | 2 |
| ビジョン<br>Vision | 32 | 29 | 70 | 13 |
| 耐地獄<br>Resist Nether | 35 | 33 | 70 | 10 |
| プラズマ・ボルト<br>Plasma bolt | 38 | 36 | 75 | 15 |
| ファイア・ボール<br>Fire Ball | 41 | 37 | 70 | 15 |
| 炎の刃<br>Fire Branding | 42 | 90 | 90 | 30 |
| 地獄の波動<br>Nether Wave | 43 | 58 | 80 | 0 |
| 堕落<br>Corrupt | 44 | 75 | 80 | 15 |
| デーモン召喚<br>Summon Demon | 47 | 111 | 90 | 30 |
| 悪魔の目<br>Devilish Eye | 99 | 0 | 0 | 0 |
| 悪魔のクローク<br>Devil Cloak | 99 | 0 | 0 | 0 |
| 溶岩流<br>Lava Flow | 99 | 0 | 0 | 0 |
| プラズマ球<br>Plasma Ball | 99 | 0 | 0 | 0 |
| 悪魔変化<br>Polymorph Demon | 99 | 0 | 0 | 0 |
| 火炎破<br>Fireblast | 99 | 0 | 0 | 0 |
| サキュバスの接吻<br>Succubus's Kiss | 99 | 0 | 0 | 0 |
| 破滅の手<br>Doom Hand | 99 | 0 | 0 | 0 |
| 不滅の肉体<br>Immortal Body | 99 | 0 | 0 | 0 |
| 狂気の円環<br>Insanity Circle | 99 | 0 | 0 | 0 |
| ペット爆破<br>Explode Pets | 99 | 0 | 0 | 0 |
| グレーターデーモン召喚<br>Summon Greater Demon | 99 | 0 | 0 | 0 |
| 炎の嵐<br>Fire Storm | 99 | 0 | 0 | 0 |
| 地獄嵐<br>Nether Storm | 99 | 0 | 0 | 0 |
| 深淵招来<br>Call the Abyss | 99 | 0 | 0 | 0 |
| 魔王変化<br>Polymorph Demonlord | 99 | 0 | 0 | 0 |

### 破邪/Crusade

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 光のしずく<br>Drip of Light | 2 | 1 | 20 | 4 |
| 邪悪存在感知<br>Detect Evil | 3 | 4 | 30 | 4 |
| 開かれた道<br>Unbarring Ways | 9 | 10 | 33 | 4 |
| 耐光耐暗<br>Resist Lite and Dark | 14 | 15 | 75 | 4 |
| 懲罰<br>Punishment | 16 | 12 | 60 | 6 |
| 入口<br>Portal | 19 | 18 | 50 | 2 |
| 身体浄化<br>Purify | 25 | 21 | 60 | 4 |
| 解呪<br>Remove Curse | 35 | 33 | 55 | 5 |
| 士気高揚<br>Heroism | 17 | 24 | 60 | 8 |
| 邪悪飛ばし<br>Scatter Evil | 27 | 30 | 55 | 8 |
| 聖なる光球<br>Holy Orb | 29 | 31 | 80 | 4 |
| 啓明<br>Revelation | 32 | 29 | 70 | 8 |
| 対邪悪結界<br>Protection from Evil | 40 | 38 | 70 | 10 |
| 呪い退散<br>Dispel Curse | 42 | 50 | 80 | 10 |
| 太陽の槍<br>Sunlance | 44 | 75 | 80 | 15 |
| 聖なる御言葉<br>Holy Word | 48 | 71 | 80 | 20 |
| 聖なるオーラ<br>Holy Aura | 99 | 0 | 0 | 0 |
| 悪魔祓い<br>Exorcism | 99 | 0 | 0 | 0 |
| 聖なる刃<br>Holy Blade | 99 | 0 | 0 | 0 |
| 熾天使の抱擁<br>Seraph's Embrace | 99 | 0 | 0 | 0 |
| 裁きの雷<br>Judgment Thunder | 99 | 0 | 0 | 0 |
| 太陽降下<br>Sunfall | 99 | 0 | 0 | 0 |
| 魔力消去<br>Dispel Magic | 99 | 0 | 0 | 0 |
| 天使召喚<br>Summon Angel | 99 | 0 | 0 | 0 |
| 邪悪追放<br>Banish Evil | 99 | 0 | 0 | 0 |
| ハルマゲドン<br>Armageddon | 99 | 0 | 0 | 0 |
| 目には目を<br>An Eye for an Eye | 99 | 0 | 0 | 0 |
| 黒の防御円<br>Circle of Protection Black | 99 | 0 | 0 | 0 |
| 神の怒り<br>Wrath of the God | 99 | 0 | 0 | 0 |
| 神雷<br>Divine Thunder | 99 | 0 | 0 | 0 |
| 神威<br>Divine Intervention | 99 | 0 | 0 | 0 |
| 神性変異<br>Divine Transformation | 99 | 0 | 0 | 0 |

## 練気術師/ForceTrainer

### 生命/Life

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 軽傷の治癒<br>Cure Light Wounds | 1 | 1 | 30 | 4 |
| 祝福<br>Bless | 2 | 2 | 35 | 4 |
| 軽傷<br>Cause Light Wounds | 3 | 3 | 35 | 4 |
| 光の召喚<br>Call Light | 4 | 4 | 35 | 4 |
| 罠 & 隠し扉感知<br>Detect Doors & Traps | 5 | 5 | 35 | 4 |
| 重傷の治癒<br>Cure Medium Wounds | 8 | 6 | 40 | 4 |
| 解毒<br>Cure Poison | 11 | 10 | 40 | 3 |
| 空腹充足<br>Satisfy Hunger | 13 | 12 | 45 | 3 |
| 解呪<br>Remove Curse | 15 | 12 | 45 | 4 |
| 重傷<br>Cause Medium Wounds | 16 | 15 | 50 | 4 |
| 致命傷の治癒<br>Cure Critical Wounds | 17 | 15 | 50 | 4 |
| 耐熱耐寒<br>Resist Heat and Cold | 18 | 16 | 50 | 4 |
| 周辺感知<br>Sense Surroundings | 19 | 16 | 50 | 4 |
| パニック・アンデッド<br>Turn Undead | 20 | 18 | 50 | 4 |
| 体力回復<br>Healing | 30 | 25 | 55 | 5 |
| 結界の紋章<br>Rune of Protection | 35 | 70 | 75 | 5 |
| *解呪*<br>Dispel Curse | 26 | 26 | 50 | 75 |
| 鑑識<br>Perception | 28 | 25 | 70 | 150 |
| アンデッド退散<br>Dispel Undead | 32 | 32 | 60 | 75 |
| 凪の刻<br>Day of the Dove | 35 | 35 | 60 | 75 |
| 致命傷<br>Cause Critical Wounds | 35 | 35 | 70 | 75 |
| 帰還の詔<br>Word of Recall | 35 | 55 | 80 | 115 |
| 真実の祭壇<br>Alter Reality | 39 | 40 | 80 | 125 |
| 真・結界<br>Warding True | 46 | 64 | 80 | 150 |
| 不毛化<br>Sterilization | 9 | 15 | 50 | 40 |
| 全感知<br>Detection | 25 | 25 | 50 | 50 |
| アンデッド消滅<br>Annihilate Undead | 35 | 45 | 80 | 115 |
| 千里眼<br>Clairvoyance | 42 | 84 | 80 | 225 |
| 全復活<br>Restoration | 45 | 64 | 80 | 115 |
| *体力回復*<br>Healing True | 48 | 40 | 80 | 100 |
| 聖なるビジョン<br>Holy Vision | 49 | 100 | 90 | 200 |
| 究極の耐性<br>Ultimate Resistance | 50 | 100 | 80 | 250 |

### 自然/Nature

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| モンスター感知<br>Detect Creatures | 1 | 1 | 35 | 2 |
| 稲妻<br>Lightning | 3 | 3 | 40 | 2 |
| 罠と扉感知<br>Detect Doors and Traps | 4 | 4 | 40 | 3 |
| 食糧生成<br>Produce Food | 5 | 5 | 55 | 2 |
| 日の光<br>Daylight | 6 | 6 | 50 | 3 |
| 動物習し<br>Animal Taming | 7 | 7 | 50 | 3 |
| 環境への耐性<br>Resist Environment | 8 | 8 | 50 | 3 |
| 傷と毒治療<br>Cure Wounds & Poison | 9 | 9 | 45 | 3 |
| 岩石溶解<br>Stone to Mud | 10 | 8 | 80 | 4 |
| アイス・ボルト<br>Frost Bolt | 11 | 9 | 40 | 3 |
| 自然の覚醒<br>Nature Awareness | 12 | 10 | 40 | 4 |
| ファイア・ボルト<br>Fire Bolt | 14 | 12 | 55 | 4 |
| 太陽光線<br>Ray of Sunlight | 16 | 12 | 55 | 4 |
| 足かせ<br>Entangle | 18 | 15 | 65 | 8 |
| 動物召喚<br>Summon Animal | 31 | 31 | 75 | 10 |
| 薬草治療<br>Herbal Healing | 40 | 60 | 90 | 50 |
| 階段生成<br>Stair Building | 12 | 12 | 50 | 25 |
| 肌石化<br>Stone Skin | 15 | 15 | 70 | 60 |
| 真・耐性<br>Resistance True | 20 | 22 | 85 | 70 |
| 森林創造<br>Forest Creation | 25 | 30 | 85 | 40 |
| 動物友和<br>Animal Friendship | 35 | 35 | 80 | 80 |
| 試金石<br>Stone Tell | 40 | 40 | 90 | 200 |
| 石の壁<br>Wall of Stone | 45 | 48 | 90 | 250 |
| 腐食防止<br>Protect from Corrosion | 49 | 80 | 90 | 250 |
| 地震<br>Earthquake | 25 | 25 | 60 | 150 |
| カマイタチ<br>Whirlwind | 27 | 27 | 60 | 160 |
| ブリザード<br>Blizzard | 28 | 28 | 75 | 125 |
| 稲妻嵐<br>Lightning Storm | 33 | 33 | 75 | 35 |
| 渦潮<br>Whirlpool | 38 | 38 | 75 | 45 |
| 陽光召喚<br>Call Sunlight | 41 | 40 | 75 | 100 |
| 精霊の刃<br>Elemental Branding | 45 | 85 | 95 | 250 |
| 自然の脅威<br>Nature's Wrath | 48 | 85 | 75 | 150 |

### 暗黒/Death

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 無生命感知<br>Detect Unlife | 1 | 1 | 25 | 4 |
| 呪殺弾<br>Malediction | 2 | 2 | 25 | 4 |
| 邪悪感知<br>Detect Evil | 3 | 3 | 25 | 4 |
| 悪臭雲<br>Stinking Cloud | 4 | 4 | 27 | 4 |
| 黒い眠り<br>Black Sleep | 7 | 7 | 30 | 4 |
| 耐毒<br>Resist Poison | 9 | 10 | 75 | 6 |
| 恐慌<br>Horrify | 10 | 10 | 30 | 4 |
| アンデッド従属<br>Enslave Undead | 12 | 12 | 40 | 5 |
| エントロピーの球<br>Orb of Entropy | 14 | 14 | 40 | 5 |
| 地獄の矢<br>Nether Bolt | 16 | 16 | 30 | 4 |
| 殺戮雲<br>Cloud kill | 21 | 21 | 50 | 10 |
| モンスター消滅<br>Genocide One | 27 | 27 | 85 | 30 |
| 毒の刃<br>Poison Branding | 33 | 75 | 90 | 30 |
| 吸血の矢<br>Vampiric Bolt | 36 | 35 | 60 | 16 |
| 反魂の術<br>Animate dead | 44 | 55 | 80 | 70 |
| 抹殺<br>Genocide | 46 | 45 | 95 | 100 |
| 狂戦士化<br>Berserk | 10 | 22 | 80 | 180 |
| 悪霊召喚<br>Invoke Spirits | 12 | 18 | 80 | 30 |
| 暗黒の矢<br>Dark Bolt | 14 | 18 | 30 | 15 |
| 狂乱戦士<br>Battle Frenzy | 30 | 30 | 75 | 50 |
| 吸血の刃<br>Vampiric Branding | 42 | 90 | 70 | 90 |
| 吸血の連矢<br>Vampiric Bolts | 43 | 40 | 60 | 125 |
| 死の言魂<br>Nether Wave | 43 | 44 | 70 | 40 |
| 暗黒の嵐<br>Darkness Storm | 45 | 50 | 80 | 200 |
| 死の光線<br>Death Ray | 24 | 24 | 75 | 50 |
| 死者召喚<br>Raise the Dead | 33 | 85 | 85 | 220 |
| 死者の秘伝<br>Secrets of the Dead | 35 | 45 | 95 | 250 |
| 吸血鬼変化<br>Polymorph Vampire | 39 | 55 | 80 | 200 |
| 経験値復活<br>Restore Life | 46 | 55 | 75 | 150 |
| 周辺抹殺<br>Mass Genocide | 48 | 80 | 80 | 125 |
| 地獄の劫火<br>Hellfire | 50 | 110 | 95 | 250 |
| 幽体化<br>Wraithform | 50 | 115 | 95 | 250 |

### 匠/Craft

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 赤外線視力<br>Infravision | 1 | 2 | 30 | 4 |
| 回復力強化<br>Regeneration | 3 | 3 | 35 | 4 |
| 空腹充足<br>Satisfy Hunger | 5 | 4 | 40 | 3 |
| 耐冷気<br>Resist Cold | 7 | 8 | 45 | 5 |
| 耐火炎<br>Resist Fire | 8 | 8 | 45 | 5 |
| 士気高揚<br>Heroism | 10 | 10 | 50 | 6 |
| 耐電撃<br>Resist Lightning | 12 | 8 | 45 | 5 |
| 耐酸<br>Resist Acid | 13 | 8 | 45 | 5 |
| 透明視認<br>See Invisibility | 15 | 17 | 55 | 4 |
| 解呪<br>Remove Curse | 20 | 20 | 60 | 4 |
| 耐毒<br>Resist Poison | 22 | 22 | 65 | 6 |
| 狂戦士化<br>Berserk | 25 | 24 | 80 | 80 |
| 自己分析<br>Self Knowledge | 26 | 25 | 85 | 50 |
| 対邪悪結界<br>Protection from Evil | 31 | 30 | 60 | 4 |
| 癒し<br>Cure | 34 | 28 | 55 | 5 |
| 魔法剣<br>Mana Branding | 44 | 80 | 80 | 50 |
| テレパシー<br>Telepathy | 16 | 16 | 55 | 12 |
| 肌石化<br>Stone Skin | 18 | 13 | 70 | 120 |
| 全耐性<br>Resistance | 24 | 25 | 85 | 60 |
| スピード<br>Haste Self | 28 | 18 | 70 | 10 |
| 壁抜け<br>Walk through Wall | 35 | 60 | 80 | 50 |
| 盾磨き<br>Polish Shield | 38 | 85 | 90 | 150 |
| ゴーレム製造<br>Create Golem | 45 | 100 | 95 | 200 |
| 魔法の鎧<br>Magical armor | 48 | 65 | 75 | 200 |
| 装備無力化<br>Remove Enchantment | 17 | 17 | 70 | 50 |
| 呪い粉砕<br>Remove All Curse | 33 | 34 | 70 | 150 |
| 完全なる知識<br>Knowledge True | 40 | 55 | 90 | 200 |
| 武器強化<br>Enchant Weapon | 40 | 85 | 95 | 200 |
| 防具強化<br>Enchant Armor | 43 | 100 | 95 | 200 |
| 武器属性付与<br>Brand Weapon | 45 | 110 | 80 | 250 |
| 人間トランプ<br>Living Trump | 47 | 120 | 90 | 250 |
| 属性への免疫<br>Immunity | 50 | 75 | 90 | 250 |

### 破邪/Crusade

| 呪文 / Spell | 習得Lv / Learn | 消費MP / Mana | 難易度 / Diff | 初回EXP率 / 1st-EXP |
| --- | --- | --- | --- | --- |
| 光のしずく<br>Drip of Light | 1 | 1 | 20 | 4 |
| 邪悪存在感知<br>Detect Evil | 3 | 1 | 30 | 4 |
| 開かれた道<br>Unbarring Ways | 8 | 8 | 33 | 4 |
| 耐光耐暗<br>Resist Lite and Dark | 9 | 10 | 75 | 4 |
| 懲罰<br>Punishment | 12 | 14 | 55 | 6 |
| 入口<br>Portal | 13 | 12 | 50 | 2 |
| 身体浄化<br>Purify | 17 | 12 | 55 | 4 |
| 解呪<br>Remove Curse | 27 | 25 | 80 | 5 |
| 士気高揚<br>Heroism | 10 | 10 | 66 | 8 |
| 邪悪飛ばし<br>Scatter Evil | 18 | 18 | 50 | 8 |
| 聖なる光球<br>Holy Orb | 22 | 19 | 55 | 4 |
| 啓明<br>Revelation | 24 | 23 | 60 | 8 |
| 対邪悪結界<br>Protection from Evil | 34 | 28 | 65 | 10 |
| 呪い退散<br>Dispel Curse | 35 | 45 | 80 | 10 |
| 太陽の槍<br>Sunlance | 39 | 40 | 75 | 15 |
| 聖なる御言葉<br>Holy Word | 40 | 40 | 85 | 20 |
| 聖なるオーラ<br>Holy Aura | 25 | 21 | 65 | 70 |
| 悪魔祓い<br>Exorcism | 35 | 60 | 80 | 50 |
| 聖なる刃<br>Holy Blade | 38 | 80 | 95 | 100 |
| 熾天使の抱擁<br>Seraph's Embrace | 39 | 55 | 80 | 70 |
| 裁きの雷<br>Judgment Thunder | 41 | 40 | 60 | 50 |
| 太陽降下<br>Sunfall | 46 | 55 | 80 | 200 |
| 魔力消去<br>Dispel Magic | 47 | 45 | 70 | 250 |
| 天使召喚<br>Summon Angel | 48 | 111 | 85 | 250 |
| 邪悪追放<br>Banish Evil | 36 | 33 | 75 | 100 |
| ハルマゲドン<br>Armageddon | 42 | 40 | 80 | 150 |
| 目には目を<br>An Eye for an Eye | 44 | 50 | 80 | 150 |
| 黒の防御円<br>Circle of Protection Black | 45 | 60 | 85 | 200 |
| 神の怒り<br>Wrath of the God | 47 | 80 | 90 | 200 |
| 神雷<br>Divine Thunder | 47 | 60 | 85 | 250 |
| 神威<br>Divine Intervention | 48 | 100 | 90 | 200 |
| 神性変異<br>Divine Transformation | 50 | 100 | 90 | 250 |

---

### 凡例 / Legend

<details>
<summary>職業名 / Class name (29)</summary>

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
> 生成 / Generated: 2026-07-03 23:28 UTC · hengband `5ebae9734` · `tools/generate-wiki.mjs`
