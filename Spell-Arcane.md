# 秘術領域の呪文 / Arcane Realm Spells

秘術領域（Arcane）の呪文書と呪文一覧。「詳細効果」はゲームのソースコードから導出したレベル依存の効果値です（Lv=プレイヤーレベル）。

Spellbooks and spells of the Arcane realm.

[← 呪文領域 一覧 / All realms](Spells) · [🏠 ホーム / Home](Home)

## [初心者教本] / [Cantrips for Beginners]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 0 | 電撃<br>Zap | 電撃のボルトもしくはビームを放つ。<br>Fires a bolt or beam of lightning. | 電撃のボルト（またはビーム）を放つ。ダメージ (3+(Lv-1)/5)d3。 |
| 1 | 魔法の施錠<br>Wizard Lock | 扉に鍵をかける。<br>Locks a door. | 指定方向の扉を魔法で施錠する。 |
| 2 | 透明体感知<br>Detect Invisibility | 近くの透明なモンスターを感知する。<br>Detects all invisible monsters in your vicinity. | 半径30以内の透明なモンスターを感知する。 |
| 3 | モンスター感知<br>Detect Monsters | 近くの全ての見えるモンスターを感知する。<br>Detects all monsters in your vicinity unless invisible. | 半径30以内の（透明でない）モンスターを感知する。 |
| 4 | ショート・テレポート<br>Blink | 近距離のテレポートをする。<br>Teleports you a short distance. | 最大10マスの短距離テレポート。 |
| 5 | ライト・エリア<br>Light Area | 光源が照らしている範囲か部屋全体を永久に明るくする。<br>Lights up nearby area and the inside of a room permanently. | 周囲を照らす。照明半径 Lv/10+1。範囲内の敵に 2d(Lv/2) ダメージ。 |
| 6 | 罠と扉 破壊<br>Trap & Door Destruction | 一直線上の全ての罠と扉を破壊する。<br>Fires a beam which destroys traps and doors. | 指定方向の罠と扉を破壊する。 |
| 7 | 軽傷の治癒<br>Cure Light Wounds | 怪我と体力を少し回復させる。<br>Heals cuts and HP a little. | 体力を 2d8 回復し、軽い切り傷を治す。 |

## [小秘術] / [Minor Arcana]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 8 | 罠と扉 感知<br>Detect Doors & Traps | 近くの全ての罠と扉と階段を感知する。<br>Detects traps, doors, and stairs in your vicinity. | 半径30以内の罠・扉・階段を感知する。 |
| 9 | 燃素<br>Phlogiston | 光源に燃料を補給する。<br>Adds more turns of light to a lantern or torch. | 手持ちの光源（松明・ランタン）に燃料を補充する。 |
| 10 | 財宝感知<br>Detect Treasure | 近くの財宝を感知する。<br>Detects all treasures in your vicinity. | 半径30以内の財宝と落ちている金を感知する。 |
| 11 | 魔法 感知<br>Detect Enchantment | 近くの魔法がかかったアイテムを感知する。<br>Detects all magical items in your vicinity. | 半径30以内の魔法がかかったアイテムを感知する。 |
| 12 | アイテム感知<br>Detect Objects | 近くの全てのアイテムを感知する。<br>Detects all items in your vicinity. | 半径30以内のアイテムを感知する。 |
| 13 | 解毒<br>Cure Poison | 毒を体内から完全に取り除く。<br>Cures yourself of any poisons. | 体内の毒を取り除く。 |
| 14 | 耐冷<br>Resist Cold | 一定時間、冷気への耐性を得る。装備による耐性に累積する。<br>Gives resistance to cold. This resistance can be added to that from equipment for more powerful resistance. | 一定時間、冷気耐性を得る。期間 20+1d20 ターン。 |
| 15 | 耐火<br>Resist Fire | 一定時間、炎への耐性を得る。装備による耐性に累積する。<br>Gives resistance to fire. This resistance can be added to that from equipment for more powerful resistance. | 一定時間、火炎耐性を得る。期間 20+1d20 ターン。 |

## [大秘術] / [Major Arcana]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 16 | 耐電<br>Resist Lightning | 一定時間、電撃への耐性を得る。装備による耐性に累積する。<br>Gives resistance to electricity. This resistance can be added to that from equipment for more powerful resistance. | 一定時間、電撃耐性を得る。期間 20+1d20 ターン。 |
| 17 | 耐酸<br>Resist Acid | 一定時間、酸への耐性を得る。装備による耐性に累積する。<br>Gives resistance to acid. This resistance can be added to that from equipment for more powerful resistance. | 一定時間、酸耐性を得る。期間 20+1d20 ターン。 |
| 18 | 重傷の治癒<br>Cure Medium Wounds | 怪我と体力を中程度回復させる。<br>Heals cuts and HP. | 体力を 4d8 回復し、切り傷を軽減する。 |
| 19 | テレポート<br>Teleport | 遠距離のテレポートをする。<br>Teleports you a long distance. | 遠距離テレポート。移動距離 Lv×5。 |
| 20 | 鑑定<br>Identify | アイテムを識別する。<br>Identifies an item. | アイテム1つを鑑定する。 |
| 21 | 岩石溶解<br>Stone to Mud | 壁を溶かして床にする。<br>Turns one rock square to mud. | 指定方向の壁を溶かして通路にする。ダメージ 20+1d30。 |
| 22 | 閃光<br>Ray of Light | 光線を放つ。光りを嫌うモンスターに効果がある。<br>Fires a beam of light which damages to light-sensitive monsters. | 光線を放つ。ダメージ 6d8。通路を照らし、光に弱い敵に有効。 |
| 23 | 空腹充足<br>Satisfy Hunger | 満腹にする。<br>Satisfies hunger. | 満腹にする。 |

## [秘術大全] / [Manual of Mastery]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 24 | 透明視認<br>See Invisible | 一定時間、透明なものが見えるようになる。<br>Gives see invisible for a while. | 一定時間、透明なものを見られるようになる。期間 24+1d24 ターン。 |
| 25 | エレメンタル召喚<br>Conjure Elemental | 1体のエレメンタルを召喚する。<br>Summons an elemental. | エレメンタルを1体召喚する（常に味方、敵対なし）。 |
| 26 | テレポート・レベル<br>Teleport Level | 瞬時に上か下の階にテレポートする。<br>Instantly teleports you up or down a level. | 一つ上か下の階へ移動する（確認あり）。 |
| 27 | テレポート・モンスター<br>Teleport Away | モンスターをテレポートさせるビームを放つ。抵抗されると無効。<br>Teleports all monsters on the line away unless resisted. | ビームで対象モンスターを遠くへテレポートさせる。抵抗判定の威力 Lv。 |
| 28 | 元素の球<br>Elemental Ball | 炎、電撃、冷気、酸のどれかの球を放つ。<br>Fires a ball of some elements. | 火・電撃・冷気・酸のいずれか（ランダム）のボール。ダメージ 75+Lv、半径2。 |
| 29 | 全感知<br>Detection | 近くの全てのモンスター、罠、扉、階段、財宝、そしてアイテムを感知する。<br>Detects all monsters, traps, doors, stairs, treasures and items in your vicinity. | 半径30以内の全て（モンスター・アイテム・罠・扉・階段・財宝）を感知する。 |
| 30 | 帰還の呪文<br>Word of Recall | 地上にいるときはダンジョンの最深階へ、ダンジョンにいるときは地上へと移動する。<br>Recalls player from dungeon to town or from town to the deepest level of dungeon. | 街と最深到達階の間を往復する。発動まで 15+1d20 ターン。 |
| 31 | 千里眼<br>Clairvoyance | その階全体を永久に照らし、ダンジョン内すべてのアイテムを感知する。さらに、一定時間テレパシー能力を得る。<br>Maps and lights whole dungeon level. Reveals locations of all objects. Gives telepathy for a while. | フロア全体を照らして感知する。テレパシー未所持なら一定時間ESP（期間 25+1d30 ターン）。 |

---

> 🤖 このページは `lib/edit/SpellDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/SpellDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
