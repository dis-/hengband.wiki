# 生命領域の呪文 / Life Realm Spells

生命領域（Life）の呪文書と呪文一覧。「詳細効果」はゲームのソースコードから導出したレベル依存の効果値です（Lv=プレイヤーレベル）。

Spellbooks and spells of the Life realm.

[← 呪文領域 一覧 / All realms](Spells) · [🏠 ホーム / Home](Home)

## [一般祈祷] / [Book of Common Prayer]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 0 | 軽傷の治癒<br>Cure Light Wounds | 怪我と体力を少し回復させる。<br>Heals cuts and HP a little. | 体力を 2d10 回復し、軽い切り傷を治す。 |
| 1 | 祝福<br>Bless | 一定時間、命中率とACにボーナスを得る。<br>Gives a bonus to hit and AC for a few turns. | 一定時間、命中率とACにボーナス。期間 12+1d12 ターン。 |
| 2 | 軽傷<br>Cause Light Wounds | 1体のモンスターに小ダメージを与える。抵抗されると無効。<br>Wounds a monster a little unless resisted. | 対象1体に (3+(Lv-1)/5)d4 の傷ダメージ（抵抗で無効）。 |
| 3 | 光の召喚<br>Call Light | 光源が照らしている範囲か部屋全体を永久に明るくする。<br>Lights up nearby area and the inside of a room permanently. | 周囲を照らす。照明半径 Lv/10+1。範囲内の敵に 2d(Lv/2) ダメージ。 |
| 4 | 罠 & 隠し扉感知<br>Detect Doors & Traps | 近くの全ての罠と扉と階段を感知する。<br>Detects traps, doors, and stairs in your vicinity. | 半径30以内の罠・扉・階段を感知する。 |
| 5 | 重傷の治癒<br>Cure Medium Wounds | 怪我と体力を中程度回復させる。<br>Heals cuts and HP more. | 体力を 4d10 回復し、切り傷を軽減する。 |
| 6 | 解毒<br>Cure Poison | 体内の毒を取り除く。<br>Cures yourself of any poisons. | 体内の毒を取り除く。 |
| 7 | 空腹充足<br>Satisfy Hunger | 満腹にする。<br>Satisfies hunger. | 満腹にする。 |

## [上級祈祷] / [High Mass]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 8 | 解呪<br>Remove Curse | アイテムにかかった弱い呪いを解除する。<br>Removes normal curses from equipped items. | 装備品にかかった弱い呪いを解く。 |
| 9 | 重傷<br>Cause Medium Wounds | 1体のモンスターに中ダメージを与える。抵抗されると無効。<br>Wounds a monster unless resisted. | 対象1体に (8+(Lv-5)/4)d8 の傷ダメージ（抵抗で無効）。 |
| 10 | 致命傷の治癒<br>Cure Critical Wounds | 体力を大幅に回復させ、負傷と朦朧状態も全快する。<br>Heals HP greatly. Also cures cuts and being stunned. | 体力を 8d10 回復し、切り傷・朦朧などを治す。 |
| 11 | 耐熱耐寒<br>Resist Heat and Cold | 一定時間、火炎と冷気に対する耐性を得る。装備による耐性に累積する。<br>Gives resistance to fire and cold. These resistances can be added to those from equipment for more powerful resistances | 一定時間、火炎と冷気への耐性。期間 各 20+1d20 ターン。 |
| 12 | 周辺感知<br>Sense Surroundings | 周辺の地形を感知する。<br>Maps nearby area. | 周辺の地形を感知する（マップ）。 |
| 13 | パニック・アンデッド<br>Turn Undead | 視界内のアンデッドを恐怖させる。抵抗されると無効。<br>Attempts to scare undead monsters in sight. | 視界内のアンデッドを恐怖させ退散させる。 |
| 14 | 体力回復<br>Healing | 極めて強力な回復呪文で、負傷と朦朧状態も全快する。<br>Is very powerful healing magic. Also completely cures cuts and being stunned. | 体力を 300 回復し、切り傷・朦朧を治す。 |
| 15 | 結界の紋章<br>Rune of Protection | 自分のいる床の上に、モンスターが通り抜けたり召喚されたりすることができなくなるルーンを描く。<br>Sets a rune on the floor beneath you. If you are on a rune, monsters cannot attack you but can try to break the rune. | 足元に守りのルーンを1つ設置する。 |

## [一角獣の書] / [Book of the Unicorn]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 16 | \*解呪\*<br>Dispel Curse | アイテムにかかった強力な呪いを解除する。<br>Removes normal and heavy curses from equipped items. | 装備品の強力な呪いを含め、すべての呪いを解く。 |
| 17 | 鑑識<br>Perception | アイテムを識別する。<br>Identifies an item. | アイテム1つを鑑定する。 |
| 18 | アンデッド退散<br>Dispel Undead | 視界内の全てのアンデッドにダメージを与える。<br>Damages all undead monsters in sight. | 視界内の全アンデッドに 1d(Lv×5) ダメージ。 |
| 19 | 凪の刻<br>Day of the Dove | 視界内の全てのモンスターを魅了する。抵抗されると無効。<br>Attempts to charm all monsters in sight. | 視界内のモンスターを魅了する。威力 Lv×2。 |
| 20 | 致命傷<br>Cause Critical Wounds | 1体のモンスターに大ダメージを与える。抵抗されると無効。<br>Wounds a monster critically unless resisted. | 対象1体に (5+(Lv-5)/3)d15 の傷ダメージ（抵抗で無効）。 |
| 21 | 帰還の詔<br>Word of Recall | 地上にいるときはダンジョンの最深階へ、ダンジョンにいるときは地上へと移動する。<br>Recalls player from dungeon to town or from town to the deepest level of dungeon. | 街と最深到達階の間を往復する。発動まで 15+1d20 ターン。 |
| 22 | 真実の祭壇<br>Alter Reality | 現在の階を再構成する。<br>Recreates current dungeon level. | 現在の階を再生成する。発動まで 15+1d20 ターン。 |
| 23 | 真・結界<br>Warding True | 自分のいる床と周囲8マスの床の上に、モンスターが通り抜けたり召喚されたりすることができなくなるルーンを描く。<br>Creates runes in all adjacent squares and under you. | 足元と周囲（半径1）に守りのルーンを設置する。 |

## [聖杯の加護] / [Blessings of the Grail]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 24 | 不毛化<br>Sterilization | この階の増殖するモンスターが増殖できなくなる。<br>Prevents any breeders on current level from breeding. | このフロアでのモンスターの増殖を一定回数抑制する。 |
| 25 | 全感知<br>Detection | 近くの全てのモンスター、罠、扉、階段、財宝、そしてアイテムを感知する。<br>Detects all monsters, traps, doors, stairs, treasures and items in your vicinity. | 半径30以内の全て（モンスター・アイテム・罠・扉・階段・財宝）を感知する。 |
| 26 | アンデッド消滅<br>Annihilate Undead | 自分の周囲にいるアンデッドを現在の階から消し去る。抵抗されると無効。<br>Eliminates all nearby undead monsters, exhausting you. Powerful or unique monsters may be able to resist. | 周囲のアンデッドを抹殺する。威力 Lv+50。 |
| 27 | 千里眼<br>Clairvoyance | その階全体を永久に照らし、ダンジョン内すべてのアイテムを感知する。<br>Maps and lights whole dungeon level. Knows all objects location. And gives telepathy for a while. | フロア全体を照らして感知する。 |
| 28 | 全復活<br>Restoration | すべてのステータスと経験値を回復する。<br>Restores all stats and experience. | 低下した全能力値と経験値（レベル）を回復する。 |
| 29 | \*体力回復\*<br>Healing True | 最強の治癒の魔法で、負傷と朦朧状態も全快する。<br>Is the greatest healing magic. Heals all HP, cuts and being stunned. | 体力を 2000 回復し、切り傷・朦朧を治す。 |
| 30 | 聖なるビジョン<br>Holy Vision | アイテムの持つ能力を完全に知る。<br>\*Identifies\* an item. | アイテム1つを完全に鑑定する（＊鑑定＊）。 |
| 31 | 究極の耐性<br>Ultimate Resistance | 一定時間、あらゆる耐性を付け、ACと魔法防御能力を上昇させる。<br>Gives ultimate resistance, bonus to AC and speed. | 一定時間、加速・全元素耐性・究極の耐性を得る。期間 Lv/2 + 1d(Lv/2) ターン。 |

---

> 🤖 このページは `lib/edit/SpellDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/SpellDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
