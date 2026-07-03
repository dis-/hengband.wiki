# 呪文一覧 / Spell List

このデータは、ヘンガバンド（変愚蛮怒）で魔法職が唱えられる全ての呪文（技）の名前と効果説明を定義します。呪文は13の「領域」(realm) に分かれ、各領域は4冊の「呪文書」(book) を持ち、各呪文書には最大8つの呪文が収録されています（全13領域 × 4冊 × 最大8呪文 = 416呪文）。各呪文は識別番号 `spell_id`（呪文書内での0〜31の位置）、読み込み用の `spell_tag`、そして日本語・英語の呪文名と効果説明を持ちます。実際の消費MP・失敗率・最低レベルなどの数値は職業や領域ごとにプログラム側で決まるため、このファイルには含まれません。ここにあるのは呪文の「名前」と「何をするか」のテキストのみです。「歌」(MUSIC)、「武芸」(HISSATSU)、「呪術」(HEX) の3領域はメイジ系の呪文ではなく、それぞれ吟遊詩人の歌・剣術の技・呪いの詠唱ですが、データ構造は完全に共通です。

This data defines the name and effect description of every spell (or technique) that a spellcasting class can cast in Hengband. Spells are organized into 13 "realms," each realm holds 4 "spellbooks," and each book contains up to 8 spells (13 realms × 4 books × up to 8 spells = 416 spells total). Each spell carries an identifier `spell_id` (its 0–31 slot within the book), a load-time `spell_tag`, and Japanese/English name and effect description. The actual mana cost, fail rate, and minimum level are decided in code per class and realm, so they do not appear in this file — only the spell's name and a plain-text summary of what it does. Three realms — MUSIC (bard songs), HISSATSU (Kendo sword techniques), and HEX (curse chants) — are not mage-style spells, but they share exactly the same data structure.

## 生命/Life

### [一般祈祷] / [Book of Common Prayer]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 0 | 軽傷の治癒 | Cure Light Wounds | 怪我と体力を少し回復させる。 | Heals cuts and HP a little. |
| 1 | 祝福 | Bless | 一定時間、命中率とACにボーナスを得る。 | Gives a bonus to hit and AC for a few turns. |
| 2 | 軽傷 | Cause Light Wounds | 1体のモンスターに小ダメージを与える。抵抗されると無効。 | Wounds a monster a little unless resisted. |
| 3 | 光の召喚 | Call Light | 光源が照らしている範囲か部屋全体を永久に明るくする。 | Lights up nearby area and the inside of a room permanently. |
| 4 | 罠 & 隠し扉感知 | Detect Doors & Traps | 近くの全ての罠と扉と階段を感知する。 | Detects traps, doors, and stairs in your vicinity. |
| 5 | 重傷の治癒 | Cure Medium Wounds | 怪我と体力を中程度回復させる。 | Heals cuts and HP more. |
| 6 | 解毒 | Cure Poison | 体内の毒を取り除く。 | Cures yourself of any poisons. |
| 7 | 空腹充足 | Satisfy Hunger | 満腹にする。 | Satisfies hunger. |

### [上級祈祷] / [High Mass]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 8 | 解呪 | Remove Curse | アイテムにかかった弱い呪いを解除する。 | Removes normal curses from equipped items. |
| 9 | 重傷 | Cause Medium Wounds | 1体のモンスターに中ダメージを与える。抵抗されると無効。 | Wounds a monster unless resisted. |
| 10 | 致命傷の治癒 | Cure Critical Wounds | 体力を大幅に回復させ、負傷と朦朧状態も全快する。 | Heals HP greatly. Also cures cuts and being stunned. |
| 11 | 耐熱耐寒 | Resist Heat and Cold | 一定時間、火炎と冷気に対する耐性を得る。装備による耐性に累積する。 | Gives resistance to fire and cold. These resistances can be added to those from equipment for more powerful resistances |
| 12 | 周辺感知 | Sense Surroundings | 周辺の地形を感知する。 | Maps nearby area. |
| 13 | パニック・アンデッド | Turn Undead | 視界内のアンデッドを恐怖させる。抵抗されると無効。 | Attempts to scare undead monsters in sight. |
| 14 | 体力回復 | Healing | 極めて強力な回復呪文で、負傷と朦朧状態も全快する。 | Is very powerful healing magic. Also completely cures cuts and being stunned. |
| 15 | 結界の紋章 | Rune of Protection | 自分のいる床の上に、モンスターが通り抜けたり召喚されたりすることができなくなるルーンを描く。 | Sets a rune on the floor beneath you. If you are on a rune, monsters cannot attack you but can try to break the rune. |

### [一角獣の書] / [Book of the Unicorn]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 16 | *解呪* | Dispel Curse | アイテムにかかった強力な呪いを解除する。 | Removes normal and heavy curses from equipped items. |
| 17 | 鑑識 | Perception | アイテムを識別する。 | Identifies an item. |
| 18 | アンデッド退散 | Dispel Undead | 視界内の全てのアンデッドにダメージを与える。 | Damages all undead monsters in sight. |
| 19 | 凪の刻 | Day of the Dove | 視界内の全てのモンスターを魅了する。抵抗されると無効。 | Attempts to charm all monsters in sight. |
| 20 | 致命傷 | Cause Critical Wounds | 1体のモンスターに大ダメージを与える。抵抗されると無効。 | Wounds a monster critically unless resisted. |
| 21 | 帰還の詔 | Word of Recall | 地上にいるときはダンジョンの最深階へ、ダンジョンにいるときは地上へと移動する。 | Recalls player from dungeon to town or from town to the deepest level of dungeon. |
| 22 | 真実の祭壇 | Alter Reality | 現在の階を再構成する。 | Recreates current dungeon level. |
| 23 | 真・結界 | Warding True | 自分のいる床と周囲8マスの床の上に、モンスターが通り抜けたり召喚されたりすることができなくなるルーンを描く。 | Creates runes in all adjacent squares and under you. |

### [聖杯の加護] / [Blessings of the Grail]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 24 | 不毛化 | Sterilization | この階の増殖するモンスターが増殖できなくなる。 | Prevents any breeders on current level from breeding. |
| 25 | 全感知 | Detection | 近くの全てのモンスター、罠、扉、階段、財宝、そしてアイテムを感知する。 | Detects all monsters, traps, doors, stairs, treasures and items in your vicinity. |
| 26 | アンデッド消滅 | Annihilate Undead | 自分の周囲にいるアンデッドを現在の階から消し去る。抵抗されると無効。 | Eliminates all nearby undead monsters, exhausting you. Powerful or unique monsters may be able to resist. |
| 27 | 千里眼 | Clairvoyance | その階全体を永久に照らし、ダンジョン内すべてのアイテムを感知する。 | Maps and lights whole dungeon level. Knows all objects location. And gives telepathy for a while. |
| 28 | 全復活 | Restoration | すべてのステータスと経験値を回復する。 | Restores all stats and experience. |
| 29 | *体力回復* | Healing True | 最強の治癒の魔法で、負傷と朦朧状態も全快する。 | Is the greatest healing magic. Heals all HP, cuts and being stunned. |
| 30 | 聖なるビジョン | Holy Vision | アイテムの持つ能力を完全に知る。 | *Identifies* an item. |
| 31 | 究極の耐性 | Ultimate Resistance | 一定時間、あらゆる耐性を付け、ACと魔法防御能力を上昇させる。 | Gives ultimate resistance, bonus to AC and speed. |

## 仙術/Sorcery

### [入門書] / [Beginner's Handbook]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 0 | モンスター感知 | Detect Monsters | 近くの全ての見えるモンスターを感知する。 | Detects all monsters in your vicinity unless invisible. |
| 1 | ショート・テレポート | Phase Door | 近距離のテレポートをする。 | Teleports you a short distance. |
| 2 | 罠と扉感知 | Detect Doors and Traps | 近くの全ての扉と罠を感知する。 | Detects traps, doors, and stairs in your vicinity. |
| 3 | ライト・エリア | Light Area | 光源が照らしている範囲か部屋全体を永久に明るくする。 | Lights up nearby area and the inside of a room permanently. |
| 4 | パニック・モンスター | Confuse Monster | モンスター1体を混乱させる。抵抗されると無効。 | Attempts to confuse a monster. |
| 5 | テレポート | Teleport | 遠距離のテレポートをする。 | Teleports you a long distance. |
| 6 | スリープ・モンスター | Sleep Monster | モンスター1体を眠らせる。抵抗されると無効。 | Attempts to put a monster to sleep. |
| 7 | 魔力充填 | Recharging | 杖/魔法棒の充填回数を増やすか、充填中のロッドの充填時間を減らす。 | Recharges staffs, wands or rods. |

### [仙人の書] / [Master Sorcerer's Handbook]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 8 | 魔法の地図 | Magic Mapping | 周辺の地形を感知する。 | Maps nearby area. |
| 9 | 鑑定 | Identify | アイテムを識別する。 | Identifies an item. |
| 10 | スロウ・モンスター | Slow Monster | モンスター1体を減速させる。抵抗されると無効。 | Attempts to slow a monster. |
| 11 | 周辺スリープ | Mass Sleep | 視界内の全てのモンスターを眠らせる。抵抗されると無効。 | Attempts to put all monsters in sight to sleep. |
| 12 | テレポート・モンスター | Teleport Away | モンスターをテレポートさせるビームを放つ。抵抗されると無効。 | Teleports all monsters on the line away unless resisted. |
| 13 | スピード | Haste Self | 一定時間、加速する。 | Hastes you for a while. |
| 14 | 真・感知 | Detection True | 近くの全てのモンスター、罠、扉、階段、財宝、そしてアイテムを感知する。 | Detects all monsters, traps, doors, stairs, treasures and items in your vicinity. |
| 15 | 真・鑑定 | Identify True | アイテムの持つ能力を完全に知る。 | *Identifies* an item. |

### [紋様仙術] / [Pattern Sorcery]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 16 | 物体と財宝感知 | Detect items and Treasure | 近くの全てのアイテムと財宝を感知する。 | Detects all treasures and items in your vicinity. |
| 17 | チャーム・モンスター | Charm Monster | モンスター1体を魅了する。抵抗されると無効。 | Attempts to charm a monster. |
| 18 | 精神感知 | Sense Minds | 一定時間、テレパシー能力を得る。 | Gives telepathy for a while. |
| 19 | 街移動 | Teleport to town | 街へ移動する。地上にいるときしか使えない。 | Instantly teleports you to a town which you choose. Can only be used outdoors. |
| 20 | 自己分析 | Self Knowledge | 現在の自分の状態を完全に知る。 | Gives you useful info regarding your current resistances, the powers of your weapon and maximum limits of your stats. |
| 21 | テレポート・レベル | Teleport Level | 瞬時に上か下の階にテレポートする。 | Instantly teleports you up or down a level. |
| 22 | 帰還の呪文 | Word of Recall | 地上にいるときはダンジョンの最深階へ、ダンジョンにいるときは地上へと移動する。 | Recalls player from dungeon to town or from town to the deepest level of dungeon. |
| 23 | 次元の扉 | Dimension Door | 短距離内の指定した場所にテレポートする。 | Teleports you to a given location. |

### [力の魔道書] / [Grimoire of Power]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 24 | 調査 | Probing | モンスターの属性、残り体力、最大体力、スピード、正体を知る。 | Probes all monsters' alignment, HP, speed and their true character. |
| 25 | 爆発のルーン | Explosive Rune | 自分のいる床の上に、モンスターが通ると爆発してダメージを与えるルーンを描く。 | Sets a rune under you. The rune will explode when a monster moves on it. |
| 26 | 念動力 | Telekinesis | アイテムを自分の足元へ移動させる。 | Pulls a distant item close to you. |
| 27 | 千里眼 | Clairvoyance | その階全体を永久に照らし、ダンジョン内すべてのアイテムを感知する。さらに、一定時間テレパシー能力を得る。 | Maps and lights whole dungeon level. Knows all objects location. And gives telepathy for a while. |
| 28 | 魅了の視線 | Charm monsters | 視界内の全てのモンスターを魅了する。抵抗されると無効。 | Attempts to charm all monsters in sight. |
| 29 | 錬金術 | Alchemy | アイテム1つをお金に変える。 | Turns an item into 1/3 of its value in gold. |
| 30 | 怪物追放 | Banishment | 視界内の全てのモンスターをテレポートさせる。抵抗されると無効。 | Teleports all monsters in sight away unless resisted. |
| 31 | 無傷の球 | Globe of Invulnerability | 一定時間、ダメージを受けなくなるバリアを張る。切れた瞬間に少しターンを消費するので注意。 | Generates a barrier which completely protects you from almost all damage. Takes a few of your turns when the barrier breaks or duration time is exceeded. |

## 自然/Nature

### [野性の召喚] / [Call of the Wild]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 0 | モンスター感知 | Detect Creatures | 近くの全ての見えるモンスターを感知する。 | Detects all monsters in your vicinity unless invisible. |
| 1 | 稲妻 | Lightning | 電撃の短いビームを放つ。 | Fires a short beam of lightning. |
| 2 | 罠と扉感知 | Detect Doors and Traps | 近くの全ての罠と扉を感知する。 | Detects traps, doors, and stairs in your vicinity. |
| 3 | 食糧生成 | Produce Food | 食料を一つ作り出す。 | Produces a Ration of Food. |
| 4 | 日の光 | Daylight | 光源が照らしている範囲か部屋全体を永久に明るくする。 | Lights up nearby area and the inside of a room permanently. |
| 5 | 動物習し | Animal Taming | 動物1体を魅了する。抵抗されると無効。 | Attempts to charm an animal. |
| 6 | 環境への耐性 | Resist Environment | 一定時間、冷気、炎、電撃に対する耐性を得る。装備による耐性に累積する。 | Gives resistance to fire, cold and electricity for a while. These resistances can be added to those from equipment for more powerful resistances. |
| 7 | 傷と毒治療 | Cure Wounds & Poison | 怪我を全快させ、毒を体から完全に取り除き、体力を少し回復させる。 | Heals all cuts and poisons. Heals HP a little. |

### [自然の秘術] / [Nature Mastery]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 8 | 岩石溶解 | Stone to Mud | 壁を溶かして床にする。 | Turns one rock square to mud. |
| 9 | アイス・ボルト | Frost Bolt | 冷気のボルトもしくはビームを放つ。 | Fires a bolt or beam of cold. |
| 10 | 自然の覚醒 | Nature Awareness | 周辺の地形を感知し、近くの罠、扉、階段、全てのモンスターを感知する。 | Maps nearby area. Detects all monsters, traps, doors and stairs. |
| 11 | ファイア・ボルト | Fire Bolt | 火炎のボルトもしくはビームを放つ。 | Fires a bolt or beam of fire. |
| 12 | 太陽光線 | Ray of Sunlight | 光線を放つ。光りを嫌うモンスターに効果がある。 | Fires a beam of light which damages light-sensitive monsters. |
| 13 | 足かせ | Entangle | 視界内の全てのモンスターを減速させる。抵抗されると無効。 | Attempts to slow all monsters in sight. |
| 14 | 動物召喚 | Summon Animal | 動物を1体召喚する。 | Summons an animal. |
| 15 | 薬草治療 | Herbal Healing | 体力を大幅に回復させ、負傷、朦朧状態、毒から全快する。 | Heals HP greatly. Completely cures cuts, poisons and being stunned. |

### [自然の恵み] / [Nature's Gifts]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 16 | 階段生成 | Stair Building | 自分のいる位置に階段を作る。 | Creates a staircase which goes down or up. |
| 17 | 肌石化 | Stone Skin | 一定時間、ACを上昇させる。 | Gives a bonus to AC for a while. |
| 18 | 真・耐性 | Resistance True | 一定時間、酸、電撃、炎、冷気、毒に対する耐性を得る。装備による耐性に累積する。 | Gives resistance to fire, cold, electricity, acid and poison for a while. These resistances can be added to those from equipment for more powerful resistances. |
| 19 | 森林創造 | Forest Creation | 周囲に木を作り出す。 | Creates trees in all adjacent squares. |
| 20 | 動物友和 | Animal Friendship | 視界内の全ての動物を魅了する。抵抗されると無効。 | Attempts to charm all animals in sight. |
| 21 | 試金石 | Stone Tell | アイテムの持つ能力を完全に知る。 | *Identifies* an item. |
| 22 | 石の壁 | Wall of Stone | 自分の周囲に花崗岩の壁を作る。 | Creates granite walls in all adjacent squares. |
| 23 | 腐食防止 | Protect from Corrosion | アイテムを酸で傷つかないよう加工する。 | Makes a piece of equipment acid-proof. |

### [自然の脅威] / [Nature's Wrath]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 24 | 地震 | Earthquake | 周囲のダンジョンを揺らし、壁と床をランダムに入れ変える。 | Shakes dungeon structure, and results in random swapping of floors and walls. |
| 25 | カマイタチ | Whirlwind | 全方向に向かって攻撃する。 | Attacks all adjacent monsters. |
| 26 | ブリザード | Blizzard | 巨大な冷気の球を放つ。 | Fires a huge ball of cold. |
| 27 | 稲妻嵐 | Lightning Storm | 巨大な電撃の球を放つ。 | Fires a huge electric ball. |
| 28 | 渦潮 | Whirlpool | 巨大な水の球を放つ。 | Fires a huge ball of water. |
| 29 | 陽光召喚 | Call Sunlight | 自分を中心とした光の球を発生させる。さらに、その階全体を永久に照らし、ダンジョン内すべてのアイテムを感知する。 | Generates ball of light centered on you. Maps and lights whole dungeon level. Knows all objects location. |
| 30 | 精霊の刃 | Elemental Branding | 武器に炎か冷気の属性をつける。 | Brands current weapon with fire or frost. |
| 31 | 自然の脅威 | Nature's Wrath | 近くの全てのモンスターにダメージを与え、地震を起こし、自分を中心とした分解の球を発生させる。 | Damages all monsters in sight. Makes quake. Generates disintegration ball centered on you. |

## カオス/Chaos

### [カオスの徴] / [Sign of Chaos]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 0 | マジック・ミサイル | Magic Missile | 弱い魔法の矢を放つ。 | Fires a weak bolt of magic. |
| 1 | トラップ/ドア破壊 | Trap / Door Destruction | 隣接する罠と扉を破壊する。 | Destroys all doors and traps in adjacent squares. |
| 2 | 閃光 | Flash of Light | 光源が照らしている範囲か部屋全体を永久に明るくする。 | Lights up nearby area and the inside of a room permanently. |
| 3 | 混乱の手 | Touch of Confusion | 相手を混乱させる攻撃をできるようにする。 | Attempts to confuse the next monster that you hit. |
| 4 | 魔力炸裂 | Mana Burst | 魔法の球を放つ。 | Fires a ball of magic. |
| 5 | ファイア・ボルト | Fire Bolt | 炎のボルトもしくはビームを放つ。 | Fires a bolt or beam of fire. |
| 6 | 力の拳 | Fist of Force | ごく小さな分解の球を放つ。 | Fires a tiny ball of disintegration. |
| 7 | テレポート | Teleport Self | 遠距離のテレポートをする。 | Teleports you a long distance. |

### [カオス秘術] / [Chaos Mastery]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 8 | ワンダー | Wonder | モンスターにランダムな効果を与える。 | Fires something with random effects. |
| 9 | カオス・ボルト | Chaos Bolt | カオスのボルトもしくはビームを放つ。 | Fires a bolt or ball of chaos. |
| 10 | ソニック・ブーム | Sonic Boom | 自分を中心とした轟音の球を発生させる。 | Generates a ball of sound centered on you. |
| 11 | 破滅の矢 | Doom Bolt | 純粋な魔力のビームを放つ。 | Fires a beam of pure mana. |
| 12 | ファイア・ボール | Fire Ball | 炎の球を放つ。 | Fires a ball of fire. |
| 13 | テレポート・アウェイ | Teleport Other | モンスターをテレポートさせるビームを放つ。抵抗されると無効。 | Teleports all monsters on the line away unless resisted. |
| 14 | 破壊の言葉 | Word of Destruction | 周辺のアイテム、モンスター、地形を破壊する。 | Destroys everything in nearby area. |
| 15 | ログルス発動 | Invoke Logrus | 巨大なカオスの球を放つ。 | Fires a huge ball of chaos. |

### [カオス魔導] / [Chaos Channels]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 16 | 他者変容 | Polymorph Other | モンスター1体を変身させる。抵抗されると無効。 | Attempts to polymorph a monster. |
| 17 | 連鎖稲妻 | Chain Lightning | 全方向に対して電撃のビームを放つ。 | Fires lightning beams in all directions. |
| 18 | 魔力封入 | Arcane Binding | 杖/魔法棒の充填回数を増やすか、充填中のロッドの充填時間を減らす。 | Recharges staffs, wands or rods. |
| 19 | 原子分解 | Disintegrate | 巨大な分解の球を放つ。 | Fires a huge ball of disintegration. |
| 20 | 現実変容 | Alter Reality | 現在の階を再構成する。 | Recreates current dungeon level. |
| 21 | マジック・ロケット | Magic Rocket | ロケットを発射する。 | Fires a magic rocket. |
| 22 | 混沌の刃 | Chaos Branding | 武器にカオスの属性をつける。 | Makes current weapon a Chaotic weapon. |
| 23 | 悪魔召喚 | Summon Demon | 悪魔を1体召喚する。 | Summons a demon. |

### [ハルマゲドン大全] / [Armageddon Tome]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 24 | 重力光線 | Beam of Gravity | 重力のビームを放つ。 | Fires a beam of gravity. |
| 25 | 流星群 | Meteor Swarm | 自分の周辺に隕石を落とす。 | Causes meteorites to fall down on nearby random locations. |
| 26 | 焔の一撃 | Flame Strike | 自分を中心とした超巨大な炎の球を発生させる。 | Generates a huge ball of fire centered on you. |
| 27 | 混沌召来 | Call Chaos | ランダムな属性の球やビームを発生させる。 | Generates random kinds of balls or beams. |
| 28 | 自己変容 | Polymorph Self | 自分を変身させようとする。 | Polymorphs yourself. |
| 29 | 魔力の嵐 | Mana Storm | 非常に強力で巨大な純粋な魔力の球を放つ。 | Fires an extremely powerful huge ball of pure mana. |
| 30 | ログルスのブレス | Breathe Logrus | 非常に強力なカオスの球を放つ。 | Fires an extremely powerful ball of chaos. |
| 31 | 虚無召来 | Call the Void | 自分の周囲に向かって、ロケット、純粋な魔力の球、放射性廃棄物の球を放つ。ただし、壁に隣接して使用すると広範囲を破壊する。 | Fires rockets, mana balls and nuclear waste balls in all directions if you are not adjacent to any walls. Otherwise *destroys* huge area. |

## 暗黒/Death

### [暗黒祈祷] / [Black Prayers]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 0 | 無生命感知 | Detect Unlife | 近くの生命のないモンスターを感知する。 | Detects all nonliving monsters in your vicinity. |
| 1 | 呪殺弾 | Malediction | ごく小さな邪悪な力を持つボールを放つ。善良なモンスターには大きなダメージを与える。 | Fires a tiny ball of evil power which hurts good monsters greatly. |
| 2 | 邪悪感知 | Detect Evil | 近くの邪悪なモンスターを感知する。 | Detects all evil monsters in your vicinity. |
| 3 | 悪臭雲 | Stinking Cloud | 毒の球を放つ。 | Fires a ball of poison. |
| 4 | 黒い眠り | Black Sleep | 1体のモンスターを眠らせる。抵抗されると無効。 | Attempts to put a monster to sleep. |
| 5 | 耐毒 | Resist Poison | 一定時間、毒への耐性を得る。装備による耐性に累積する。 | Gives resistance to poison. This resistance can be added to that from equipment for more powerful resistance. |
| 6 | 恐慌 | Horrify | モンスター1体を恐怖させ、朦朧させる。抵抗されると無効。 | Attempts to scare and stun a monster. |
| 7 | アンデッド従属 | Enslave Undead | アンデッド1体を魅了する。抵抗されると無効。 | Attempts to charm an undead monster. |

### [暗黒大成] / [Black Mass]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 8 | エントロピーの球 | Orb of Entropy | 生命のある者のHPと最大HP双方にダメージを与える効果のある球を放つ。 | Fires a ball which reduces both HP and MaxHP of living monsters. |
| 9 | 地獄の矢 | Nether Bolt | 地獄のボルトもしくはビームを放つ。 | Fires a bolt or beam of nether. |
| 10 | 殺戮雲 | Cloud kill | 自分を中心とした毒の球を発生させる。 | Generates a ball of poison centered on you. |
| 11 | モンスター消滅 | Genocide One | モンスター1体を消し去る。経験値やアイテムは手に入らない。抵抗されると無効。 | Attempts to eradicate one monster. |
| 12 | 毒の刃 | Poison Branding | 武器に毒の属性をつける。 | Makes current weapon poison branded. |
| 13 | 吸血の矢 | Vampiric Bolt | ボルトによりモンスター1体から生命力を吸いとる。吸いとった生命力によって満腹度が上がる。 | Fires a bolt which transfers HP from a monster to you. You will also gain nutritional sustenance from this. |
| 14 | 反魂の術 | Animate dead | 周囲の死体や骨を生き返す。 | Resurrects nearby corpses and skeletons. And makes them your pets. |
| 15 | 抹殺 | Genocide | 指定した文字のモンスターを現在の階から消し去る。抵抗されると無効。 | Eliminates an entire class of monster, exhausting you. Powerful or unique monsters may resist. |

### [暗黒魔導] / [Black Channels]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 16 | 狂戦士化 | Berserk | 狂戦士化し、恐怖を除去する。 | Gives a bonus to hit and HP, immunity to fear for a while. But decreases AC. |
| 17 | 悪霊召喚 | Invoke Spirits | ランダムで様々な効果が起こる。 | Causes random effects. |
| 18 | 暗黒の矢 | Dark Bolt | 暗黒のボルトもしくはビームを放つ。 | Fires a bolt or beam of darkness. |
| 19 | 狂乱戦士 | Battle Frenzy | 狂戦士化し、恐怖を除去し、加速する。 | Gives another bonus to hit and HP, immunity to fear for a while. Hastes you. But decreases AC. |
| 20 | 吸血の刃 | Vampiric Branding | 武器に吸血の属性をつける。 | Makes current weapon Vampiric. |
| 21 | 吸血の連矢 | Vampiric Bolts | 3連射のボルトによりモンスター1体から生命力を吸いとる。吸いとった生命力によって体力が回復する。 | Fires 3 bolts. Each of the bolts absorbs some HP from a monster and gives them to you. |
| 22 | 死の言魂 | Nether Wave | 視界内の生命のあるモンスターにダメージを与える。 | Damages all living monsters in sight. |
| 23 | 暗黒の嵐 | Darkness Storm | 巨大な暗黒の球を放つ。 | Fires a huge ball of darkness. |

### [ネクロノミコン] / [Necronomicon]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 24 | 死の光線 | Death Ray | 死の光線を放つ。 | Fires a beam of death. |
| 25 | 死者召喚 | Raise the Dead | 1体のアンデッドを召喚する。 | Summons an undead monster. |
| 26 | 死者の秘伝 | Secrets of the Dead | アイテムを1つ識別する。レベルが高いとアイテムの能力を完全に知ることができる。 | Identifies or, at higher levels, *identifies* an item. |
| 27 | 吸血鬼変化 | Polymorph Vampire | 一定時間、吸血鬼に変化する。変化している間は本来の種族の能力を失い、代わりに吸血鬼としての能力を得る。 | Causes you to mimic a vampire for a while. You lose the abilities of your original race and get the abilities of a vampire for that time. |
| 28 | 経験値復活 | Restore Life | 失った経験値を回復する。 | Restores lost experience. |
| 29 | 周辺抹殺 | Mass Genocide | 自分の周囲にいるモンスターを現在の階から消し去る。抵抗されると無効。 | Eliminates all nearby monsters, exhausting you. Powerful or unique monsters may be able to resist. |
| 30 | 地獄の劫火 | Hellfire | 邪悪な力を持つ宝珠を放つ。善良なモンスターには大きなダメージを与える。 | Fires a powerful ball of evil power. Hurts good monsters greatly. |
| 31 | 幽体化 | Wraithform | 一定時間、壁を通り抜けることができ受けるダメージが軽減される幽体の状態に変身する。 | Causes you to be ghost-like for a while. That reduces the damage you take and allows you to pass through walls. |

## トランプ/Trump

### [召喚と奇術] / [Conjurings & Tricks]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 0 | ショート・テレポート | Phase Door | 近距離のテレポートをする。 | Teleports you a short distance. |
| 1 | 蜘蛛のカード | Trump Spiders | 蜘蛛を召喚する。 | Summons spiders. |
| 2 | シャッフル | Shuffle | カードの占いをする。 | Causes random effects. |
| 3 | フロア・リセット | Reset Recall | 最深階を変更する。 | Resets the 'deepest' level for recall spell. |
| 4 | テレポート | Teleport | 遠距離のテレポートをする。 | Teleports you a long distance. |
| 5 | 感知のカード | Trump Spying | 一定時間、テレパシー能力を得る。 | Gives telepathy for a while. |
| 6 | テレポート・モンスター | Teleport Away | モンスターをテレポートさせるビームを放つ。抵抗されると無効。 | Teleports all monsters on the line away unless resisted. |
| 7 | 動物のカード | Trump Animals | 1体の動物を召喚する。 | Summons an animal. |

### [万物のデッキ] / [Deck of Many Things]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 8 | 移動のカード | Trump Reach | アイテムを自分の足元へ移動させる。 | Pulls a distant item close to you. |
| 9 | カミカゼのカード | Trump Kamikaze | 複数の爆発するモンスターを召喚する。 | Summons multiple exploding monsters. |
| 10 | 幻霊召喚 | Phantasmal Servant | 1体の幽霊を召喚する。 | Summons a ghost. |
| 11 | スピード・モンスター | Haste Monster | モンスター1体を加速させる。 | Hastes a monster. |
| 12 | テレポート・レベル | Teleport Level | 瞬時に上か下の階にテレポートする。 | Instantly teleports you up or down a level. |
| 13 | 次元の扉 | Dimension Door | 短距離内の指定した場所にテレポートする。 | Teleports you to a given location. |
| 14 | 帰還の呪文 | Word of Recall | 地上にいるときはダンジョンの最深階へ、ダンジョンにいるときは地上へと移動する。 | Recalls player from dungeon to town or from town to the deepest level of dungeon. |
| 15 | 怪物追放 | Banish | 視界内の全てのモンスターをテレポートさせる。抵抗されると無効。 | Teleports all monsters in sight away unless resisted. |

### [運命の切札] / [Trumps of Doom]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 16 | 位置交換のカード | Swap Position | 1体のモンスターと位置を交換する。 | Swap positions of you and a monster. |
| 17 | アンデッドのカード | Trump Undead | 1体のアンデッドを召喚する。 | Summons an undead monster. |
| 18 | 爬虫類のカード | Trump Reptile | 1体のヒドラを召喚する。 | Summons a hydra. |
| 19 | モンスターのカード | Trump Monsters | 複数のモンスターを召喚する。 | Summons some monsters. |
| 20 | ハウンドのカード | Trump Hounds | 1グループのハウンドを召喚する。 | Summons a group of hounds. |
| 21 | トランプの刃 | Trump Branding | 武器にトランプの属性をつける。 | Makes current weapon a Trump weapon. |
| 22 | 人間トランプ | Living Trump | ランダムにテレポートする突然変異か、自分の意思でテレポートする突然変異が身につく。 | Gives mutation which makes you teleport randomly or makes you able to teleport at will. |
| 23 | サイバーデーモンのカード | Trump Cyberdemon | 1体のサイバーデーモンを召喚する。 | Summons a cyber demon. |

### [ファイブ・エース] / [Five Aces]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 24 | 予見のカード | Trump Divination | 近くの全てのモンスター、罠、扉、階段、財宝、そしてアイテムを感知する。 | Detects all monsters, traps, doors, stairs, treasures and items in your vicinity. |
| 25 | 知識のカード | Trump Lore | アイテムの持つ能力を完全に知る。 | *Identifies* an item. |
| 26 | 回復モンスター | Heal Monster | モンスター1体の体力を回復させる。 | Heals a monster. |
| 27 | ドラゴンのカード | Trump Dragon | 1体のドラゴンを召喚する。 | Summons a dragon. |
| 28 | 隕石のカード | Trump Meteor | 自分の周辺に隕石を落とす。 | Causes meteorites to fall down on nearby random locations. |
| 29 | デーモンのカード | Trump Demon | 1体の悪魔を召喚する。 | Summons a demon. |
| 30 | 地獄のカード | Trump Greater Undead | 1体の上級アンデッドを召喚する。 | Summons a greater undead. |
| 31 | 古代ドラゴンのカード | Trump Ancient Dragon | 1体の古代ドラゴンを召喚する。 | Summons an ancient dragon. |

## 秘術/Arcane

### [初心者教本] / [Cantrips for Beginners]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 0 | 電撃 | Zap | 電撃のボルトもしくはビームを放つ。 | Fires a bolt or beam of lightning. |
| 1 | 魔法の施錠 | Wizard Lock | 扉に鍵をかける。 | Locks a door. |
| 2 | 透明体感知 | Detect Invisibility | 近くの透明なモンスターを感知する。 | Detects all invisible monsters in your vicinity. |
| 3 | モンスター感知 | Detect Monsters | 近くの全ての見えるモンスターを感知する。 | Detects all monsters in your vicinity unless invisible. |
| 4 | ショート・テレポート | Blink | 近距離のテレポートをする。 | Teleports you a short distance. |
| 5 | ライト・エリア | Light Area | 光源が照らしている範囲か部屋全体を永久に明るくする。 | Lights up nearby area and the inside of a room permanently. |
| 6 | 罠と扉 破壊 | Trap & Door Destruction | 一直線上の全ての罠と扉を破壊する。 | Fires a beam which destroys traps and doors. |
| 7 | 軽傷の治癒 | Cure Light Wounds | 怪我と体力を少し回復させる。 | Heals cuts and HP a little. |

### [小秘術] / [Minor Arcana]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 8 | 罠と扉 感知 | Detect Doors & Traps | 近くの全ての罠と扉と階段を感知する。 | Detects traps, doors, and stairs in your vicinity. |
| 9 | 燃素 | Phlogiston | 光源に燃料を補給する。 | Adds more turns of light to a lantern or torch. |
| 10 | 財宝感知 | Detect Treasure | 近くの財宝を感知する。 | Detects all treasures in your vicinity. |
| 11 | 魔法 感知 | Detect Enchantment | 近くの魔法がかかったアイテムを感知する。 | Detects all magical items in your vicinity. |
| 12 | アイテム感知 | Detect Objects | 近くの全てのアイテムを感知する。 | Detects all items in your vicinity. |
| 13 | 解毒 | Cure Poison | 毒を体内から完全に取り除く。 | Cures yourself of any poisons. |
| 14 | 耐冷 | Resist Cold | 一定時間、冷気への耐性を得る。装備による耐性に累積する。 | Gives resistance to cold. This resistance can be added to that from equipment for more powerful resistance. |
| 15 | 耐火 | Resist Fire | 一定時間、炎への耐性を得る。装備による耐性に累積する。 | Gives resistance to fire. This resistance can be added to that from equipment for more powerful resistance. |

### [大秘術] / [Major Arcana]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 16 | 耐電 | Resist Lightning | 一定時間、電撃への耐性を得る。装備による耐性に累積する。 | Gives resistance to electricity. This resistance can be added to that from equipment for more powerful resistance. |
| 17 | 耐酸 | Resist Acid | 一定時間、酸への耐性を得る。装備による耐性に累積する。 | Gives resistance to acid. This resistance can be added to that from equipment for more powerful resistance. |
| 18 | 重傷の治癒 | Cure Medium Wounds | 怪我と体力を中程度回復させる。 | Heals cuts and HP. |
| 19 | テレポート | Teleport | 遠距離のテレポートをする。 | Teleports you a long distance. |
| 20 | 鑑定 | Identify | アイテムを識別する。 | Identifies an item. |
| 21 | 岩石溶解 | Stone to Mud | 壁を溶かして床にする。 | Turns one rock square to mud. |
| 22 | 閃光 | Ray of Light | 光線を放つ。光りを嫌うモンスターに効果がある。 | Fires a beam of light which damages to light-sensitive monsters. |
| 23 | 空腹充足 | Satisfy Hunger | 満腹にする。 | Satisfies hunger. |

### [秘術大全] / [Manual of Mastery]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 24 | 透明視認 | See Invisible | 一定時間、透明なものが見えるようになる。 | Gives see invisible for a while. |
| 25 | エレメンタル召喚 | Conjure Elemental | 1体のエレメンタルを召喚する。 | Summons an elemental. |
| 26 | テレポート・レベル | Teleport Level | 瞬時に上か下の階にテレポートする。 | Instantly teleports you up or down a level. |
| 27 | テレポート・モンスター | Teleport Away | モンスターをテレポートさせるビームを放つ。抵抗されると無効。 | Teleports all monsters on the line away unless resisted. |
| 28 | 元素の球 | Elemental Ball | 炎、電撃、冷気、酸のどれかの球を放つ。 | Fires a ball of some elements. |
| 29 | 全感知 | Detection | 近くの全てのモンスター、罠、扉、階段、財宝、そしてアイテムを感知する。 | Detects all monsters, traps, doors, stairs, treasures and items in your vicinity. |
| 30 | 帰還の呪文 | Word of Recall | 地上にいるときはダンジョンの最深階へ、ダンジョンにいるときは地上へと移動する。 | Recalls player from dungeon to town or from town to the deepest level of dungeon. |
| 31 | 千里眼 | Clairvoyance | その階全体を永久に照らし、ダンジョン内すべてのアイテムを感知する。さらに、一定時間テレパシー能力を得る。 | Maps and lights whole dungeon level. Reveals locations of all objects. Gives telepathy for a while. |

## 匠/Craft

### [新弟子用教本] / [Handbook for Pupils]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 0 | 赤外線視力 | Infravision | 一定時間、赤外線視力が増強される。 | Gives infravision for a while. |
| 1 | 回復力強化 | Regeneration | 一定時間、回復力が増強される。 | Gives regeneration ability for a while. |
| 2 | 空腹充足 | Satisfy Hunger | 満腹になる。 | Satisfies hunger. |
| 3 | 耐冷気 | Resist Cold | 一定時間、冷気への耐性を得る。装備による耐性に累積する。 | Gives resistance to cold. This resistance can be added to that from equipment for more powerful resistance. |
| 4 | 耐火炎 | Resist Fire | 一定時間、炎への耐性を得る。装備による耐性に累積する。 | Gives resistance to fire. This resistance can be added to that from equipment for more powerful resistance. |
| 5 | 士気高揚 | Heroism | 一定時間、ヒーロー気分になる。 | Removes fear. Gives a bonus to hit for a while. Heals you for 10 HP. |
| 6 | 耐電撃 | Resist Lightning | 一定時間、電撃への耐性を得る。装備による耐性に累積する。 | Gives resistance to electricity. This resistance can be added to that from equipment for more powerful resistance. |
| 7 | 耐酸 | Resist Acid | 一定時間、酸への耐性を得る。装備による耐性に累積する。 | Gives resistance to acid. This resistance can be added to that from equipment for more powerful resistance. |

### [有段者への道] / [Grade Holder's Book]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 8 | 透明視認 | See Invisibility | 一定時間、透明なものが見えるようになる。 | Gives see invisible for a while. |
| 9 | 解呪 | Remove Curse | アイテムにかかった弱い呪いを解除する。 | Removes normal curses from equipped items. |
| 10 | 耐毒 | Resist Poison | 一定時間、毒への耐性を得る。装備による耐性に累積する。 | Gives resistance to poison. This resistance can be added to that from equipment for more powerful resistance. |
| 11 | 狂戦士化 | Berserk | 狂戦士化し、恐怖を除去する。 | Gives a bonus to hit and HP, immunity to fear for a while. But decreases AC. |
| 12 | 自己分析 | Self Knowledge | 現在の自分の状態を完全に知る。 | Gives you useful info regarding your current resistances, the powers of your weapon and maximum limits of your stats. |
| 13 | 対邪悪結界 | Protection from Evil | 邪悪なモンスターの攻撃を防ぐバリアを張る。 | Gives aura which protect you from evil monsters' physical attack. |
| 14 | 癒し | Cure | 毒、朦朧状態、負傷を全快させ、幻覚を直す。 | Completely heals poisons, cuts, hallucination and being stunned. |
| 15 | 魔法剣 | Mana Branding | 一定時間、武器に冷気、炎、電撃、酸、毒のいずれかの属性をつける。武器を持たないと使えない。 | Causes current weapon to temporarily do additional damage from cold, fire, lightning, acid or poison. You must be wielding one or more weapons. |

### [師範代の書] / [Note of Acting Master]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 16 | テレパシー | Telepathy | 一定時間、テレパシー能力を得る。 | Gives telepathy for a while. |
| 17 | 肌石化 | Stone Skin | 一定時間、ACを上昇させる。 | Gives a bonus to AC for a while. |
| 18 | 全耐性 | Resistance | 一定時間、酸、電撃、炎、冷気、毒に対する耐性を得る。装備による耐性に累積する。 | Gives resistance to fire, cold, electricity, acid and poison for a while. These resistances can be added to those from equipment for more powerful resistances. |
| 19 | スピード | Haste Self | 一定時間、加速する。 | Hastes you for a while. |
| 20 | 壁抜け | Walk through Wall | 一定時間、半物質化し壁を通り抜けられるようになる。 | Gives ability to pass walls for a while. |
| 21 | 盾磨き | Polish Shield | 盾に反射の属性をつける。 | Makes a shield a shield of reflection. |
| 22 | ゴーレム製造 | Create Golem | 1体のゴーレムを製造する。 | Creates a golem. |
| 23 | 魔法の鎧 | Magical armor | 一定時間、魔法防御力とACが上がり、混乱と盲目の耐性、反射能力、麻痺知らず、浮遊を得る。 | Gives resistance to magic, bonus to AC, resistance to confusion, blindness, reflection, free action and levitation for a while. |

### [悟りの書] / [Spiritual Enlightenment]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 24 | 装備無力化 | Remove Enchantment | 武器・防具にかけられたあらゆる魔力を完全に解除する。 | Completely removes all magics from any weapon or armor. |
| 25 | 呪い粉砕 | Remove All Curse | アイテムにかかった強力な呪いを解除する。 | Removes normal and heavy curses from equipped items. |
| 26 | 完全なる知識 | Knowledge True | アイテムの持つ能力を完全に知る。 | *Identifies* an item. |
| 27 | 武器強化 | Enchant Weapon | 武器の命中率修正とダメージ修正を強化する。 | Attempts to increase +to-hit, +to-dam of a weapon. |
| 28 | 防具強化 | Enchant Armor | 鎧の防御修正を強化する。 | Attempts to increase +AC of an armor. |
| 29 | 武器属性付与 | Brand Weapon | 武器にランダムに属性をつける。 | Makes current weapon a random ego weapon. |
| 30 | 人間トランプ | Living Trump | ランダムにテレポートする突然変異か、自分の意思でテレポートする突然変異が身につく。 | Gives mutation which makes you teleport randomly or makes you able to teleport at will. |
| 31 | 属性への免疫 | Immunity | 一定時間、冷気、炎、電撃、酸のいずれかに対する免疫を得る。 | Gives an immunity to fire, cold, electricity or acid for a while. |

## 悪魔/Daemon

### [闇夜の呪い] / [Dark Incantations]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 0 | マジック・ミサイル | Magic Missile | 弱い魔法の矢を放つ。 | Fires a weak bolt of magic. |
| 1 | 無生命感知 | Detect Unlife | 近くの生命のないモンスターを感知する。 | Detects all nonliving monsters in your vicinity. |
| 2 | 邪なる祝福 | Evil Bless | 一定時間、命中率とACにボーナスを得る。 | Gives a bonus to hit and AC for a few turns. |
| 3 | 耐火炎 | Resist Fire | 一定時間、炎への耐性を得る。装備による耐性に累積する。 | Gives resistance to fire, cold and electricity for a while. These resistances can be added to those from equipment for more powerful resistances. |
| 4 | ファイア・ボルト | Fire Bolt | 炎のボルトもしくはビームを放つ。 | Fires a bolt or beam of fire. |
| 5 | 古代の死霊召喚 | Summon Manes | 古代の死霊を召喚する。 | Summons one or more Manes. |
| 6 | 地獄球 | Nether Ball | 地獄の球を放つ。 | Fires a ball of nether. |
| 7 | 士気高揚 | Raise the Morale | 一定時間、ヒーロー気分になる。 | Removes fear. Gives a bonus to hit for a while. Heals you for 10 HP. |

### [不朽の儀式] / [Immortal Rituals]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 8 | ビジョン | Vision | 周辺の地形を感知する。 | Maps nearby area. |
| 9 | 耐地獄 | Resist Nether | 一定時間、地獄への耐性を得る。 | Gives resistance to nether for a while. |
| 10 | プラズマ・ボルト | Plasma bolt | プラズマのボルトもしくはビームを放つ。 | Fires a bolt or beam of plasma. |
| 11 | ファイア・ボール | Fire Ball | 炎の球を放つ。 | Fires a ball of fire. |
| 12 | 炎の刃 | Fire Branding | 武器に炎の属性をつける。 | Makes current weapon fire branded. |
| 13 | 地獄の波動 | Nether Wave | 視界内の全てのモンスターにダメージを与える。善良なモンスターに特に大きなダメージを与える。 | Damages all monsters in sight. Hurts good monsters greatly. |
| 14 | 堕落 | Corrupt | 強力な深淵のボルトを放つ。 | Fires a powerful bolt of abyss. |
| 15 | デーモン召喚 | Summon Demon | 悪魔1体を召喚する。 | Summons a demon. |

### [悪魔の叡知] / [Demonthoughts]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 16 | 悪魔の目 | Devilish Eye | 一定時間、テレパシー能力を得る。 | Gives telepathy for a while. |
| 17 | 悪魔のクローク | Devil Cloak | 恐怖を取り除き、一定時間、炎と冷気の耐性、炎のオーラを得る。耐性は装備による耐性に累積する。 | Removes fear. Gives resistance to fire and cold, and aura of fire. These resistances can be added to those from equipment for more powerful resistances. |
| 18 | 溶岩流 | Lava Flow | 自分を中心とした炎の球を作り出し、床を溶岩に変える。 | Generates a ball of fire centered on you which transforms floors to magma. |
| 19 | プラズマ球 | Plasma Ball | プラズマの球を放つ。 | Fires a ball of plasma. |
| 20 | 悪魔変化 | Polymorph Demon | 一定時間、悪魔に変化する。変化している間は本来の種族の能力を失い、代わりに悪魔としての能力を得る。 | Causes you to mimic a demon for a while. You lose the abilities of your original race and get the abilities of a demon for that time. |
| 21 | 火炎破 | Fireblast | 大きな炎の球を放つ。 | Fires a huge ball of fire. |
| 22 | サキュバスの接吻 | Succubus's Kiss | 因果混乱の球を放つ。 | Fires a ball of nexus. |
| 23 | 破滅の手 | Doom Hand | 破滅の手を放つ。食らったモンスターはそのときのHPの半分前後のダメージを受ける。 | Attempts to cut a monster's HP roughly in half. |

### [劫火の魔書] / [Hellfire Tome]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 24 | 不滅の肉体 | Immortal Body | 一定時間、時間逆転への耐性を得る。 | Gives resistance to time for a while. |
| 25 | 狂気の円環 | Insanity Circle | 自分を中心としたカオスの球、混乱の球を発生させ、近くのモンスターを魅了する。 | Generates balls of chaos, confusion and charm centered on you. |
| 26 | ペット爆破 | Explode Pets | 全てのペットを強制的に爆破させる。 | Makes all pets explode. |
| 27 | グレーターデーモン召喚 | Summon Greater Demon | 上級デーモンを召喚する。召喚するには人間('p','h','t'で表されるモンスター)の死体を捧げなければならない。 | Summons greater demon. Requires the sacrifice of a human corpse ('p', 'h' or 't'). |
| 28 | 炎の嵐 | Fire Storm | 超巨大な炎の球を放つ。 | Generates a huge ball of fire. |
| 29 | 地獄嵐 | Nether Storm | 超巨大な地獄の球を放つ。 | Generates a huge ball of nether. |
| 30 | 深淵招来 | Call the Abyss | 非常に強力な極小の深淵の球を放つ。 | Fires an extremely powerful tiny ball of abyss. |
| 31 | 魔王変化 | Polymorph Demonlord | 悪魔の王に変化する。変化している間は本来の種族の能力を失い、代わりに悪魔の王としての能力を得、壁を破壊しながら歩く。 | Causes you to mimic a demon lord for a while. You lose the abilities of your original race and get the great abilities of a demon lord for that time. Even hard walls can't stop your walking. |

## 破邪/Crusade

### [徒弟読本] / [Rites of Initiation]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 0 | 光のしずく | Drip of Light | 閃光のボルトもしくはビームを放つ。 | Fires a bolt or beam of light. |
| 1 | 邪悪存在感知 | Detect Evil | 近くの邪悪なモンスターを感知する。 | Detects all evil monsters in your vicinity. |
| 2 | 開かれた道 | Unbarring Ways | 一直線上の全ての罠と扉を破壊する。 | Fires a beam which destroys traps and doors. |
| 3 | 耐光耐暗 | Resist Lite and Dark | 一定時間、閃光と暗黒に対する耐性を得る。 | Gives resistance to lite and darkness for a while. |
| 4 | 懲罰 | Punishment | 電撃のボルトもしくはビームを放つ。 | Fires a bolt or beam of lightning. |
| 5 | 入口 | Portal | 中距離のテレポートをする。 | Teleports you a medium distance. |
| 6 | 身体浄化 | Purify | 傷、毒、朦朧から全快する。 | Heals all cuts, poisons and being stunned. |
| 7 | 解呪 | Remove Curse | アイテムにかかった弱い呪いを解除する。 | Removes normal curses from equipped items. |

### [戦術指南] / [Ways of War]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 8 | 士気高揚 | Heroism | 一定時間、ヒーロー気分になる。 | Removes fear. Gives a bonus to hit for a while. Heals you for 10 HP. |
| 9 | 邪悪飛ばし | Scatter Evil | 邪悪なモンスター1体をテレポートさせる。抵抗されると無効。 | Attempts to teleport an evil monster away. |
| 10 | 聖なる光球 | Holy Orb | 聖なる力をもつ宝珠を放つ。邪悪なモンスターに対して大きなダメージを与えるが、善良なモンスターには効果がない。 | Fires a ball with holy power. Hurts evil monsters greatly but doesn't affect good monsters. |
| 11 | 啓明 | Revelation | 一定時間、光源範囲を増やす。 | Lights up the area more. |
| 12 | 対邪悪結界 | Protection from Evil | 邪悪なモンスターの攻撃を防ぐバリアを張る。 | Gives aura which protects you from evil monsters' physical attack. |
| 13 | 呪い退散 | Dispel Curse | アイテムにかかった強力な呪いを解除する。 | Removes normal and heavy curses from equipped items. |
| 14 | 太陽の槍 | Sunlance | 強力な閃光のボルトを放つ。 | Fires a powerful bolt of light. |
| 15 | 聖なる御言葉 | Holy Word | 視界内の邪悪な存在に大きなダメージを与え、体力を回復し、毒、恐怖、朦朧状態、負傷から全快する。 | Damages all evil monsters in sight, heals HP somewhat and completely cures fear, poisons, cuts and being stunned. |

### [退魔払邪] / [Exorcism and Dispelling]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 16 | 聖なるオーラ | Holy Aura | 一定時間、邪悪なモンスターを傷つける聖なるオーラを得る。 | Gives a temporary aura of holy power that injures evil monsters which attack you. |
| 17 | 悪魔祓い | Exorcism | 攻撃したアンデッド及び悪魔に驚異的な力を発揮する。 | Deals powerful damage to undead and demons, while draining their HP. |
| 18 | 聖なる刃 | Holy Blade | 通常の武器に滅邪の属性をつける。 | Makes current weapon especially deadly against evil monsters. |
| 19 | 熾天使の抱擁 | Seraph's Embrace | 一定時間、天使に変化する。変化している間は本来の種族の能力を失い、代わりに天使としての能力を得る。 | Causes you to mimic an angel for a while. You lose the abilities of your original race and get the abilities of an angel for that time. |
| 20 | 裁きの雷 | Judgment Thunder | 大きな雷の球を放つ。 | Fires a huge ball of lightning. |
| 21 | 太陽降下 | Sunfall | 巨大な閃光の球を放つ。 | Fires a huge ball of powerful light. |
| 22 | 魔力消去 | Dispel Magic | モンスターにかかっている魔法を打ち消す。 | Dispels magic affecting target monster. |
| 23 | 天使召喚 | Summon Angel | 天使を1体召喚する。 | Summons an angel. |

### [天神怒罰] / [Wrath of God]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 24 | 邪悪追放 | Banish Evil | 視界内の全ての邪悪なモンスターをテレポートさせる。抵抗されると無効。 | Teleports all evil monsters in sight away unless resisted. |
| 25 | ハルマゲドン | Armageddon | 周辺のアイテム、モンスター、地形を破壊する。 | Destroys everything in nearby area. |
| 26 | 目には目を | An Eye for an Eye | 一定時間、自分がダメージを受けたときに攻撃を行ったモンスターに対して同等のダメージを与える。 | Gives special aura for a while. When you are attacked by a monster, the monster is injured with same amount of damage as you took. |
| 27 | 黒の防御円 | Circle of Protection Black | 一定時間、暗黒に対する免疫を得る。 | Gives an immunity to darkness for a while. |
| 28 | 神の怒り | Wrath of the God | 超巨大な分解の球を放つ。 | Fires a huge ball of disintegration. |
| 29 | 神雷 | Divine Thunder | 超巨大な雷の球を放つ。 | Generates a huge ball of lightning. |
| 30 | 神威 | Divine Intervention | 隣接するモンスターに聖なるダメージを与え、視界内のモンスターにダメージ、減速、朦朧、混乱、恐怖、眠りを与える。さらに体力を回復する。 | Damages all adjacent monsters with holy power. Damages and attempt to slow, stun, confuse, scare and freeze all monsters in sight. And heals HP. |
| 31 | 神性変異 | Divine Transformation | 半神に変化する。変化している間は本来の種族の能力を失い、代わりに半神としての能力を得る。 | Causes you to mimic a demigod for a while. You lose the abilities of your original race and get the abilities of a demigod for that time. |

## 歌/Music

### [見習い教本] / [Apprentice Handbook]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 0 | 遅鈍の歌 | Song of Holding | 視界内の全てのモンスターを減速させる。抵抗されると無効。 | Attempts to slow all monsters in sight. |
| 1 | 祝福の歌 | Song of Blessing | 命中率とACのボーナスを得る。 | Gives a bonus to hit and AC for a few turns. |
| 2 | 崩壊の音色 | Wrecking Note | 轟音のボルトを放つ。 | Fires a bolt of sound. |
| 3 | 朦朧の旋律 | Stun Pattern | 視界内の全てのモンスターを朦朧させる。抵抗されると無効。 | Attempts to stun all monsters in sight. |
| 4 | 生命の流れ | Flow of Life | 体力を少し回復させる。 | Heals HP a little. |
| 5 | 太陽の歌 | Song of the Sun | 光源が照らしている範囲か部屋全体を永久に明るくする。 | Lights up nearby area and the inside of a room permanently. |
| 6 | 恐怖の歌 | Song of Fear | 視界内の全てのモンスターを恐怖させる。抵抗されると無効。 | Attempts to scare all monsters in sight. |
| 7 | 戦いの歌 | Heroic Ballad | ヒーロー気分になる。 | Removes fear. Gives a bonus to hit for a while. Heals you for 10 HP. |

### [詩人楽曲集] / [Minstrel's Music]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 8 | 霊的知覚 | Clairaudience | 近くの罠/扉/階段を感知する。レベル15で全てのモンスター、20で財宝とアイテムを感知できるようになる。レベル25で周辺の地形を感知し、40でその階全体を永久に照らし、ダンジョン内のすべてのアイテムを感知する。この効果は歌い続けることで順に起こる。 | Detects traps, doors and stairs in your vicinity. And detects all monsters at level 15, treasures and items at level 20. Maps nearby area at level 25. Lights and know the whole level at level 40. These effects accumulate as the song continues. |
| 9 | 魂の歌 | Soul Shriek | 視界内の全てのモンスターに対して精神攻撃を行う。 | Damages all monsters in sight with PSI damages. |
| 10 | 知識の歌 | Song of Lore | 自分のいるマスと隣りのマスに落ちているアイテムを鑑定する。 | Identifies all items which are in the adjacent squares. |
| 11 | 隠遁の歌 | Hiding Tune | 隠密行動能力を上昇させる。 | Gives improved stealth. |
| 12 | 幻影の旋律 | Illusion Pattern | 視界内の全てのモンスターを混乱させる。抵抗されると無効。 | Attempts to confuse all monsters in sight. |
| 13 | 破滅の叫び | Doomcall | 視界内の全てのモンスターに対して轟音攻撃を行う。 | Damages all monsters in sight with booming sound. |
| 14 | フィリエルの歌 | Firiel's Song | 周囲の死体や骨を生き返す。 | Resurrects nearby corpses and skeletons. And makes them your pets. |
| 15 | 旅の仲間 | Fellowship Chant | 視界内の全てのモンスターを魅了する。抵抗されると無効。 | Attempts to charm all monsters in sight. |

### [リヴェンデルの竪琴] / [Harps of Rivendell]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 16 | フルゥの行進曲 | Hru's March | 壁を掘り進む。自分の足元のアイテムは蒸発する。 | Makes you be able to burrow into walls. Objects under your feet evaporate. |
| 17 | フィンロドの護り | Finrod's Resistance | 酸、電撃、炎、冷気、毒に対する耐性を得る。装備による耐性に累積する。 | Gives resistance to fire, cold, electricity, acid and poison. These resistances can be added to those from equipment for more powerful resistances. |
| 18 | ホビットのメロディ | Hobbit Melodies | 加速する。 | Hastes you. |
| 19 | 歪んだ世界 | World Contortion | 近くのモンスターをテレポートさせる。抵抗されると無効。 | Teleports all nearby monsters away unless resisted. |
| 20 | 退散の歌 | Dispelling Chant | 視界内の全てのモンスターにダメージを与える。邪悪なモンスターに特に大きなダメージを与える。 | Damages all monsters in sight. Hurts evil monsters greatly. |
| 21 | サルマンの甘言 | The Voice of Saruman | 視界内の全てのモンスターを減速させ、眠らせようとする。抵抗されると無効。 | Attempts to slow and put to sleep all monsters in sight. |
| 22 | 嵐の音色 | Song of the Tempest | 轟音のビームを放つ。 | Fires a beam of sound. |
| 23 | もう一つの世界 | Ambarkanta | 現在の階を再構成する。 | Recreates current dungeon level. |

### [ベレリアンドの詩] / [Lays of Beleriand]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 24 | 破壊の旋律 | Wrecking Pattern | 周囲のダンジョンを揺らし、壁と床をランダムに入れ変える。 | Shakes dungeon structure, and results in random swapping of floors and walls. |
| 25 | 停滞の歌 | Stationary Shriek | 視界内の全てのモンスターを麻痺させようとする。抵抗されると無効。 | Attempts to freeze all monsters in sight. |
| 26 | エルベレスの聖歌 | Elbereth's Chant | 自分のいる床の上に、モンスターが通り抜けたり召喚されたりすることができなくなるルーンを描く。 | Sets a rune on the floor beneath you. If you are on a rune, monsters cannot attack you but can try to break the rune. |
| 27 | 英雄の詩 | The Hero's Poem | 加速し、ヒーロー気分になり、視界内の全てのモンスターにダメージを与える。 | Hastes you. Gives heroism. Damages all monsters in sight. |
| 28 | ヤヴァンナの助け | Relief of Yavanna | 強力な回復の歌で、負傷と朦朧状態も全快する。 | Powerful healing song. Also completely heals cuts and being stunned. |
| 29 | 再生の歌 | Goddess's rebirth | すべてのステータスと経験値を回復する。 | Restores all stats and experience. |
| 30 | サウロンの魔術 | Wizardry of Sauron | 非常に強力でごく小さい轟音の球を放つ。 | Fires an extremely powerful tiny ball of sound. |
| 31 | フィンゴルフィンの挑戦 | Fingolfin's Challenge | ダメージを受けなくなるバリアを張る。 | Generates a barrier which completely protects you from almost all damage. |

## 武芸/Kendo (Hissatsu)

### [武芸諸譜] / [Bugei Shofu]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 0 | 飛飯綱 | Tobi-Izuna | 2マス離れたところにいるモンスターを攻撃する。 | Attacks a monster two squares away. |
| 1 | 五月雨斬り | 3-Way Attack | 3方向に対して攻撃する。 | Attacks in 3 directions at one time. |
| 2 | ブーメラン | Boomerang | 武器を手元に戻ってくるように投げる。戻ってこないこともある。 | Throws current weapon. It'll return to your hand unless the action failed. |
| 3 | 焔霊 | Burning Strike | 火炎耐性のないモンスターに大ダメージを与える。 | Attacks a monster with more damage unless it has resistance to fire. |
| 4 | 殺気感知 | Detect Ferocity | 近くの思考することができるモンスターを感知する。 | Detects all monsters except the mindless in your vicinity. |
| 5 | みね打ち | Strike to Stun | 相手にダメージを与えないが、朦朧とさせる。 | Attempts to stun a monster next to you. |
| 6 | カウンター | Counter | 相手に攻撃されたときに反撃する。反撃するたびにMPを消費。 | Prepares to counterattack. When attacked by a monster, strikes back using SP each time. |
| 7 | 払い抜け | Harainuke | 攻撃した後、反対側に抜ける。 | In one action, attacks a monster with your weapons normally and then moves to the space beyond the monster if that space is not blocked. |

### [柳生武芸帳] / [Yagyuu Bugeichou]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 8 | サーペンツタン | Serpent's Tongue | 毒耐性のないモンスターに大ダメージを与える。 | Attacks a monster with more damage unless it has resistance to poison. |
| 9 | 斬魔剣弐の太刀 | Zammaken | 生命のない邪悪なモンスターに大ダメージを与えるが、他のモンスターには全く効果がない。 | Attacks an evil unliving monster with great damage. Has no effect on other monsters. |
| 10 | 裂風剣 | Wind Blast | 攻撃した相手を後方へ吹き飛ばす。 | Attacks an adjacent monster and blows it away. |
| 11 | 刀匠の目利き | Judge | 武器・防具を1つ識別する。レベル45以上で武器・防具の能力を完全に知ることができる。 | Identifies a weapon or armor. *Identifies* the item at level 45. |
| 12 | 破岩斬 | Rock Smash | 岩を壊し、岩石系のモンスターに大ダメージを与える。 | Breaks rock or greatly damages a monster made of rocks. |
| 13 | 乱れ雪月花 | Midare-Setsugekka | 攻撃回数が増え、冷気耐性のないモンスターに大ダメージを与える。 | Attacks a monster with an increased number of attacks and more damage unless it has resistance to cold. |
| 14 | 急所突き | Spot Aiming | モンスターを一撃で倒す攻撃を繰り出す。失敗すると1点しかダメージを与えられない。 | Attempts to kill a monster instantly. If that fails, causes only 1HP of damage. |
| 15 | 魔神斬り | Majingiri | 会心の一撃で攻撃する。攻撃がかわされやすい。 | Attempts to attack with a critical hit, but this attack is easy to evade for a monster. |

### [五輪書] / [Gorinnosho]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 16 | 捨て身 | Desperate Attack | 強力な攻撃を繰り出す。次のターンまでの間、食らうダメージが増える。 | Attacks with all of your power, but all damage you take will be doubled for one turn. |
| 17 | 雷撃鷲爪斬 | Lightning Eagle | 電撃耐性のないモンスターに非常に大きいダメージを与える。 | Attacks a monster with more damage unless it has resistance to electricity. |
| 18 | 入身 | Rush Attack | 素早く相手に近寄り攻撃する。 | Steps close to a monster and attacks at the same time. |
| 19 | 赤流渦 | Bloody Maelstrom | 自分自身も傷を作りつつ、その傷が深いほど大きい威力で全方向の敵を攻撃できる。生きていないモンスターには効果がない。 | Attacks all adjacent monsters with power corresponding to your cuts. Then increases your cuts. Has no effect on unliving monsters. |
| 20 | 激震撃 | Earthquake Blow | 地震を起こす。 | Shakes dungeon structure, and results in random swapping of floors and walls. |
| 21 | 地走り | Crack | 衝撃波のビームを放つ。 | Fires a shock wave as a beam. |
| 22 | 気迫の雄叫び | War Cry | 視界内の全モンスターに対して轟音の攻撃を行う。さらに、近くにいるモンスターを怒らせる。 | Damages all monsters in sight with sound. Aggravates nearby monsters. |
| 23 | 無双三段 | Musou-Sandan | 強力な3段攻撃を繰り出す。 | Attacks with three powerful strikes. |

### [北辰一刀流皆伝] / [Hokusin Ittouryuu Kaiden]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 24 | 吸血鬼の牙 | Vampire's Fang | 攻撃した相手の体力を吸いとり、自分の体力を回復させる。生命を持たないモンスターには通じない。 | Attacks with vampiric strikes which absorb HP from a monster and heal you. Has no effect on unliving monsters. |
| 25 | 幻惑 | Moon Dazzling | 視界内の起きている全モンスターに朦朧、混乱、眠りを与えようとする。 | Attempts to stun, confuse and put to sleep all waking monsters. |
| 26 | 百人斬り | Hundred Slaughter | 連続して入身でモンスターを攻撃する。攻撃するたびにMPを消費。MPがなくなるか、モンスターを倒せなかったら百人斬りは終了する。 | Performs a series of rush attacks. The series continues as long as the attacked monster dies and you have sufficient SP. |
| 27 | 天翔龍閃 | Dragonic Flash | 視界内の場所を指定して、その場所と自分の間にいる全モンスターを攻撃し、その場所に移動する。 | Runs toward given location while attacking all monsters on the path. |
| 28 | 二重の剣撃 | Twin Slash | 1ターンで2度攻撃を行う。 | Attack twice in one turn. |
| 29 | 虎伏絶刀勢 | Kofuku-Zettousei | 強力な攻撃を行い、近くの場所にも効果が及ぶ。 | Performs a powerful attack which even affects nearby monsters. |
| 30 | 慶雲鬼忍剣 | Keiun-Kininken | 自分もダメージをくらうが、相手に非常に大きなダメージを与える。アンデッドには特に効果がある。 | Attacks a monster with extremely powerful damage, but you also take some damage. Hurts an undead monster greatly. |
| 31 | 切腹 | Harakiri | 「武士道とは、死ぬことと見つけたり。」 | 'Bushido, the way of warriors, is found in death' |

## 呪術/Hex

### [呪術入門] / [Handbook of Hex]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 0 | 邪なる祝福 | Evily blessing | 祝福により攻撃精度と防御力が上がる。 | Attempts to increase +to_hit of a weapon and AC |
| 1 | 軽傷の治癒 | Cure light wounds | HPや傷を少し回復させる。 | Heals cuts and HP a little. |
| 2 | 悪魔のオーラ | Demonic aura | 炎のオーラを身にまとい、回復速度が速くなる。 | Gives fire aura and regeneration. |
| 3 | 悪臭霧 | Stinking mist | 視界内のモンスターに微弱量の毒のダメージを与える。 | Deals a little poison damage to all monsters in your sight. |
| 4 | 腕力強化 | Extra might | 術者の腕力を上昇させる。 | Attempts to increase your strength. |
| 5 | 武器呪縛 | Curse weapon | 装備している武器を呪う。 | Curses your weapon. |
| 6 | 邪悪感知 | Evil detection | 周囲の邪悪なモンスターを感知する。 | Detects evil monsters. |
| 7 | 我慢 | Patience | 数ターン攻撃を耐えた後、受けたダメージを地獄の業火として周囲に放出する。 | Bursts hell fire strongly after enduring damage for a few turns. |

### [上級呪法] / [High Curse]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 8 | 氷の鎧 | Armor of ice | 氷のオーラを身にまとい、防御力が上昇する。 | Surrounds you with an icy aura and gives a bonus to AC. |
| 9 | 重傷の治癒 | Cure serious wounds | 体力や傷を多少回復させる。 | Heals cuts and HP. |
| 10 | 薬品吸入 | Inhale potion | 呪文詠唱を中止することなく、薬の効果を得ることができる。 | Quaffs a potion without canceling spell casting. |
| 11 | 衰弱の霧 | Hypodynamic mist | 視界内のモンスターに微弱量の衰弱属性のダメージを与える。 | Deals a little life-draining damage to all monsters in your sight. |
| 12 | 魔剣化 | Swords to runeswords | 武器の攻撃力を上げる。切れ味を得、呪いに応じて与えるダメージが上昇し、善良なモンスターに対するダメージが2倍になる。 | Gives vorpal ability to your weapon. Increases damage from your weapon acccording to curse of your weapon. |
| 13 | 混乱の手 | Touch of confusion | 攻撃した際モンスターを混乱させる。 | Confuses a monster when you attack. |
| 14 | 肉体強化 | Building up | 術者の腕力、器用さ、耐久力を上昇させる。攻撃回数の上限を 1 増加させる。 | Attempts to increases your strength, dexterity and constitusion. |
| 15 | 反テレポート結界 | Anti teleport barrier | 視界内のモンスターのテレポートを阻害するバリアを張る。 | Obstructs all teleportations by monsters in your sight. |

### [怨恨呪縛] / [Curse and Spelling]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 16 | 衝撃のクローク | Cloak of shock | 電気のオーラを身にまとい、動きが速くなる。 | Gives lightning aura and a bonus to speed. |
| 17 | 致命傷の治癒 | Cure critical wounds | 体力や傷を回復させる。 | Heals cuts and HP greatly. |
| 18 | 呪力封入 | Recharging | 魔法の道具に魔力を再充填する。 | Recharges a magic device. |
| 19 | 死者復活 | Animate Dead | 死体を蘇らせてペットにする。 | Raises corpses and skeletons from dead. |
| 20 | 防具呪縛 | Curse armor | 装備している防具に呪いをかける。 | Curse a piece of armour that you are wielding. |
| 21 | 影のクローク | Cloak of shadow | 影のオーラを身にまとい、敵に影のダメージを与える。 | Gives aura of shadow. |
| 22 | 苦痛を魔力に | Pain to mana | 視界内のモンスターに精神ダメージ与え、魔力を吸い取る。 | Deals psychic damage to all monsters in sight and drains some mana. |
| 23 | 目には目を | Eye for an eye | 打撃や魔法で受けたダメージを、攻撃元のモンスターにも与える。 | Returns same damage which you got to the monster which damaged you. |

### [禁呪法大全] / [Forbidden Cursebook]

| 番号 / ID | 呪文名 / Spell (JA) | Spell (EN) | 効果 / Effect (JA) | Effect (EN) |
| --- | --- | --- | --- | --- |
| 24 | 反増殖結界 | Anti multiply barrier | その階の増殖するモンスターの増殖を阻止する。 | Obstructs all multiplying by monsters on entire floor. |
| 25 | 全復活 | Restoration | 経験値を徐々に復活し、減少した能力値を回復させる。 | Restores experience and status. |
| 26 | 呪力吸収 | Drain curse power | 呪われた装備品の呪いを吸収して魔力を回復する。 | Drains curse on your equipment and heals SP a little. |
| 27 | 吸血の刃 | Swords to vampires | 吸血属性で攻撃する。 | Gives vampiric ability to your weapon. |
| 28 | 朦朧の言葉 | Word of stun | 視界内のモンスターを朦朧とさせる。 | Stuns all monsters in your sight. |
| 29 | 影移動 | Moving into shadow | モンスターの隣のマスに瞬間移動する。 | Teleports you close to a monster. |
| 30 | 反魔法結界 | Anti magic barrier | 視界内のモンスターの魔法を阻害するバリアを張る。 | Obstructs all magic spells of monsters in your sight. |
| 31 | 復讐の宣告 | Revenge sentence | 数ターン後にそれまで受けたダメージに応じた威力の地獄の劫火の弾を放つ。 | Fires a ball of hell fire to try avenging damage from a few turns. |

---

### 凡例 / Legend

<details>
<summary>魔法領域 / Magic Realm (13)</summary>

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
| `MUSIC` | 歌 | Music |
| `HISSATSU` | 武芸 | Kendo (Hissatsu) |
| `HEX` | 呪術 | Hex |

</details>

---

> 🤖 このページは `lib/edit/SpellDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/SpellDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-07-03 23:28 UTC · hengband `5ebae9734` · `tools/generate-wiki.mjs`
