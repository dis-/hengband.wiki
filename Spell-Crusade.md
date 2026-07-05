# 破邪領域の呪文 / Crusade Realm Spells

破邪領域（Crusade）の呪文書と呪文一覧。「詳細効果」はゲームのソースコードから導出したレベル依存の効果値です（Lv=プレイヤーレベル）。

Spellbooks and spells of the Crusade realm.

[← 呪文領域 一覧 / All realms](Spells) · [🏠 ホーム / Home](Home)

## [徒弟読本] / [Rites of Initiation]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 0 | 光のしずく<br>Drip of Light | 閃光のボルトもしくはビームを放つ。<br>Fires a bolt or beam of light. | 閃光のボルト（またはビーム）。ダメージ (3+(Lv-1)/5)d4。 |
| 1 | 邪悪存在感知<br>Detect Evil | 近くの邪悪なモンスターを感知する。<br>Detects all evil monsters in your vicinity. | 半径30以内の邪悪なモンスターを感知する。 |
| 2 | 開かれた道<br>Unbarring Ways | 一直線上の全ての罠と扉を破壊する。<br>Fires a beam which destroys traps and doors. | 指定方向の罠と扉を破壊する。 |
| 3 | 耐光耐暗<br>Resist Lite and Dark | 一定時間、閃光と暗黒に対する耐性を得る。<br>Gives resistance to lite and darkness for a while. | 一定時間、閃光と暗黒への耐性。期間 各 20+1d20 ターン。 |
| 4 | 懲罰<br>Punishment | 電撃のボルトもしくはビームを放つ。<br>Fires a bolt or beam of lightning. | 電撃のボルト（またはビーム）。ダメージ (6+(Lv-5)/4)d8。 |
| 5 | 入口<br>Portal | 中距離のテレポートをする。<br>Teleports you a medium distance. | 中距離テレポート。移動距離 25+Lv/2。 |
| 6 | 身体浄化<br>Purify | 傷、毒、朦朧から全快する。<br>Heals all cuts, poisons and being stunned. | 切り傷・毒・朦朧を治す。 |
| 7 | 解呪<br>Remove Curse | アイテムにかかった弱い呪いを解除する。<br>Removes normal curses from equipped items. | 装備品にかかった弱い呪いを解く。 |

## [戦術指南] / [Ways of War]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 8 | 士気高揚<br>Heroism | 一定時間、ヒーロー気分になる。<br>Removes fear. Gives a bonus to hit for a while. Heals you for 10 HP. | 一定時間、士気高揚（命中上昇・恐怖無効）と体力回復。期間 25+1d25 ターン。 |
| 9 | 邪悪飛ばし<br>Scatter Evil | 邪悪なモンスター1体をテレポートさせる。抵抗されると無効。<br>Attempts to teleport an evil monster away. | 邪悪なモンスターを対邪悪テレポートで吹き飛ばす。威力 視界×5。 |
| 10 | 聖なる光球<br>Holy Orb | 聖なる力をもつ宝珠を放つ。邪悪なモンスターに対して大きなダメージを与えるが、善良なモンスターには効果がない。<br>Fires a ball with holy power. Hurts evil monsters greatly but doesn't affect good monsters. | 聖なる火のボール。ダメージ 3d6 + (Lv+Lv/2〈僧侶・ハイメイジ・スペルマスター〉または Lv+Lv/4)。半径2（Lv30以上で3）。 |
| 11 | 啓明<br>Revelation | 一定時間、光源範囲を増やす。<br>Lights up the area more. | 一定時間、光源範囲を Lv/5 拡大する（set_tim_emission、期間 20+1d20 ターン）。効果中は毎ターン、レベルに応じて現在の光源半径と同じ範囲を自動で感知する: Lv20以上で邪悪なモンスター(detect_monsters_evil)、Lv25以上で罠(detect_traps)、Lv30以上で周辺地形の地図化(map_area)。 |
| 12 | 対邪悪結界<br>Protection from Evil | 邪悪なモンスターの攻撃を防ぐバリアを張る。<br>Gives aura which protects you from evil monsters' physical attack. | 一定時間、対邪悪の結界を張る。期間 25 + 1d(3×Lv) ターン。 |
| 13 | 呪い退散<br>Dispel Curse | アイテムにかかった強力な呪いを解除する。<br>Removes normal and heavy curses from equipped items. | 装備品の強力な呪いを含め、すべての呪いを解く。 |
| 14 | 太陽の槍<br>Sunlance | 強力な閃光のボルトを放つ。<br>Fires a powerful bolt of light. | 閃光のボルト。ダメージ Lv×3。 |
| 15 | 聖なる御言葉<br>Holy Word | 視界内の邪悪な存在に大きなダメージを与え、体力を回復し、毒、恐怖、朦朧状態、負傷から全快する。<br>Damages all evil monsters in sight, heals HP somewhat and completely cures fear, poisons, cuts and being stunned. | 視界内の邪悪に 1d(Lv×6) ダメージ。体力100回復し、恐怖・毒・朦朧・切り傷を治す。 |

## [退魔払邪] / [Exorcism and Dispelling]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 16 | 聖なるオーラ<br>Holy Aura | 一定時間、邪悪なモンスターを傷つける聖なるオーラを得る。<br>Gives a temporary aura of holy power that injures evil monsters which attack you. | 一定時間、聖なるオーラを纏う（触れた敵を浄化）。期間 20+1d20 ターン。 |
| 17 | 悪魔祓い<br>Exorcism | 攻撃したアンデッド及び悪魔に驚異的な力を発揮する。<br>Deals powerful damage to undead and demons, while draining their HP. | 一定時間、除霊（エクソシズム）の力を得る。期間 20+1d20 ターン。 |
| 18 | 聖なる刃<br>Holy Blade | 通常の武器に滅邪の属性をつける。<br>Makes current weapon especially deadly against evil monsters. | 武器に聖なる（対邪悪）属性を付与する。 |
| 19 | 熾天使の抱擁<br>Seraph's Embrace | 一定時間、天使に変化する。変化している間は本来の種族の能力を失い、代わりに天使としての能力を得る。<br>Causes you to mimic an angel for a while. You lose the abilities of your original race and get the abilities of an angel for that time. | 一定時間、熾天使（MimicKindType::ANGEL）に変身する。期間 (10+Lv/2) + 1d(10+Lv/2) ターン。変身中は 腕力+5・知能+2・賢さ+6・器用+3・耐久+4・魅力+10、AC+10、閃光・水・時間逆転耐性、浮遊、加速+3、光源半径+3（装備の光源に加算）を得る。 |
| 20 | 裁きの雷<br>Judgment Thunder | 大きな雷の球を放つ。<br>Fires a huge ball of lightning. | 電撃のボール。ダメージ 200+Lv×2、半径4。 |
| 21 | 太陽降下<br>Sunfall | 巨大な閃光の球を放つ。<br>Fires a huge ball of powerful light. | 閃光のボール。ダメージ 100+Lv×2、半径4。 |
| 22 | 魔力消去<br>Dispel Magic | モンスターにかかっている魔法を打ち消す。<br>Dispels magic affecting target monster. | 対象モンスターにかかった魔法（加速など）を打ち消す。 |
| 23 | 天使召喚<br>Summon Angel | 天使を1体召喚する。<br>Summons an angel. | 天使を召喚する（2/3で味方、1/3で敵対）。 |

## [天神怒罰] / [Wrath of God]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 24 | 邪悪追放<br>Banish Evil | 視界内の全ての邪悪なモンスターをテレポートさせる。抵抗されると無効。<br>Teleports all evil monsters in sight away unless resisted. | 視界内の邪悪なモンスターをテレポートさせて遠ざける（AWAY_EVIL）。テレポート距離 100。テレポート耐性を持つ邪悪モンスターには無効。同じ階のランダムな地点へ移動するだけで、階から除去（抹殺）されるわけではない。 |
| 25 | ハルマゲドン<br>Armageddon | 周辺のアイテム、モンスター、地形を破壊する。<br>Destroys everything in nearby area. | 周囲一帯を破壊する。半径 12+1d4。 |
| 26 | 目には目を<br>An Eye for an Eye | 一定時間、自分がダメージを受けたときに攻撃を行ったモンスターに対して同等のダメージを与える。<br>Gives special aura for a while. When you are attacked by a monster, the monster is injured with same amount of damage as you took. | 一定時間、受けたダメージを相手に反射する。期間 10+1d10 ターン。 |
| 27 | 黒の防御円<br>Circle of Protection Black | 一定時間、暗黒に対する免疫を得る。<br>Gives an immunity to darkness for a while. | 一定時間、暗黒への完全免疫。期間 20+1d20 ターン。 |
| 28 | 神の怒り<br>Wrath of the God | 超巨大な分解の球を放つ。<br>Fires a huge ball of disintegration. | 分解のボール。ダメージ (Lv×3+25)×16/7、半径7。 |
| 29 | 神雷<br>Divine Thunder | 超巨大な雷の球を放つ。<br>Generates a huge ball of lightning. | 電撃のボール。ダメージ Lv×15、半径 Lv/5。 |
| 30 | 神威<br>Divine Intervention | 隣接するモンスターに聖なるダメージを与え、視界内のモンスターにダメージ、減速、朦朧、混乱、恐怖、眠りを与える。さらに体力を回復する。<br>Damages all adjacent monsters with holy power. Damages and attempt to slow, stun, confuse, scare and freeze all monsters in sight. And heals HP. | 自分を中心に聖なる火（HOLY_FIRE、半径1＝隣接するモンスター、威力 Lv×11）を放つ。さらに視界内の全モンスターを退散させ（dispel_monsters、威力 Lv×4）、減速（威力 Lv）、朦朧・混乱・恐怖・麻痺（停止、いずれも威力 Lv×4）を与え、自分の体力を100回復する。 |
| 31 | 神性変異<br>Divine Transformation | 半神に変化する。変化している間は本来の種族の能力を失い、代わりに半神としての能力を得る。<br>Causes you to mimic a demigod for a while. You lose the abilities of your original race and get the abilities of a demigod for that time. | 一定時間、半神（MimicKindType::DEMIGOD）に変身する。期間 (10+Lv/2) + 1d(10+Lv/2) ターン。変身中は 全能力値+20、AC+20、火炎・冷気・電撃・酸・毒・轟音・因果混乱・地獄・劣化・水・時間逆転耐性、閃光免疫、全能力値維持、浮遊、加速+5、光源半径+6（装備の光源に加算）、テレパシー、経験値維持を得る。さらに変身中は毎ターン、視界内の邪悪なモンスターへ自動で邪悪退散を発動する（dispel_evil、威力 1d(Lv×4)）。 |

---

> 🤖 このページは `lib/edit/SpellDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/SpellDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-07-05 00:03 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
