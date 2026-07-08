# 暗黒領域の呪文 / Death Realm Spells

暗黒領域（Death）の呪文書と呪文一覧。「詳細効果」はゲームのソースコードから導出したレベル依存の効果値です（Lv=プレイヤーレベル）。

Spellbooks and spells of the Death realm.

[← 呪文領域 一覧 / All realms](Spells) · [🏠 ホーム / Home](Home)

## [暗黒祈祷] / [Black Prayers]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 0 | 無生命感知<br>Detect Unlife | 近くの生命のないモンスターを感知する。<br>Detects all nonliving monsters in your vicinity. | 半径30以内の生命を持たないもの（アンデッド等）を感知する。 |
| 1 | 呪殺弾<br>Malediction | ごく小さな邪悪な力を持つボールを放つ。善良なモンスターには大きなダメージを与える。<br>Fires a tiny ball of evil power which hurts good monsters greatly. | 地獄の火のボール（半径0＝単体）。ダメージ (3+(Lv-1)/5)d4。1/5で追加効果（恐怖・混乱・朦朧、ごく稀に即死級）。 |
| 2 | 邪悪感知<br>Detect Evil | 近くの邪悪なモンスターを感知する。<br>Detects all evil monsters in your vicinity. | 半径30以内の邪悪なモンスターを感知する。 |
| 3 | 悪臭雲<br>Stinking Cloud | 毒の球を放つ。<br>Fires a ball of poison. | 毒のボール。ダメージ 10+Lv/2、半径2。 |
| 4 | 黒い眠り<br>Black Sleep | 1体のモンスターを眠らせる。抵抗されると無効。<br>Attempts to put a monster to sleep. | 対象1体を眠らせる。威力 Lv。 |
| 5 | 耐毒<br>Resist Poison | 一定時間、毒への耐性を得る。装備による耐性に累積する。<br>Gives resistance to poison. This resistance can be added to that from equipment for more powerful resistance. | 一定時間、毒への耐性。期間 20+1d20 ターン。 |
| 6 | 恐慌<br>Horrify | モンスター1体を恐怖させ、朦朧させる。抵抗されると無効。<br>Attempts to scare and stun a monster. | 対象1体を恐怖させ、朦朧させる。威力 Lv。 |
| 7 | アンデッド従属<br>Enslave Undead | アンデッド1体を魅了する。抵抗されると無効。<br>Attempts to charm an undead monster. | 対象のアンデッド1体を支配して使い魔にする。威力 Lv。 |

## [暗黒大成] / [Black Mass]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 8 | エントロピーの球<br>Orb of Entropy | 生命のある者のHPと最大HP双方にダメージを与える効果のある球を放つ。<br>Fires a ball which reduces both HP and MaxHP of living monsters. | 生命力吸収のボール。ダメージ 3d6 + (Lv+Lv/2〈魔法職〉または Lv+Lv/4)。半径2（Lv30以上で3）。 |
| 9 | 地獄の矢<br>Nether Bolt | 地獄のボルトもしくはビームを放つ。<br>Fires a bolt or beam of nether. | 地獄のボルト（またはビーム）。ダメージ (8+(Lv-5)/4)d8。 |
| 10 | 殺戮雲<br>Cloud kill | 自分を中心とした毒の球を発生させる。<br>Generates a ball of poison centered on you. | 自分中心に毒のボール。ダメージ (30+Lv)×2、半径 Lv/10+2。 |
| 11 | モンスター消滅<br>Genocide One | モンスター1体を消し去る。経験値やアイテムは手に入らない。抵抗されると無効。<br>Attempts to eradicate one monster. | 対象1体を抹殺する。威力 Lv+50。 |
| 12 | 毒の刃<br>Poison Branding | 武器に毒の属性をつける。<br>Makes current weapon poison branded. | 武器に毒の属性を付与する。 |
| 13 | 吸血の矢<br>Vampiric Bolt | ボルトによりモンスター1体から生命力を吸いとる。吸いとった生命力によって満腹度が上がる。<br>Fires a bolt which transfers HP from a monster to you. You will also gain nutritional sustenance from this. | 生命力吸収のボルト。ダメージ Lv×2 + 1d(Lv×2)。与えたダメージ分だけHP回復＋満腹。 |
| 14 | 反魂の術<br>Animate dead | 周囲の死体や骨を生き返す。<br>Resurrects nearby corpses and skeletons. And makes them your pets. | 周囲(半径5)の死体・骨を蘇らせる（常に味方、敵対なし）。死体は約80%、骨格は約60%で復活。 |
| 15 | 抹殺<br>Genocide | 指定した文字のモンスターを現在の階から消し去る。抵抗されると無効。<br>Eliminates an entire class of monster, exhausting you. Powerful or unique monsters may resist. | 指定した文字（シンボル）のモンスターを抹殺する。威力 Lv+50。 |

## [暗黒魔導] / [Black Channels]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 16 | 狂戦士化<br>Berserk | 狂戦士化し、恐怖を除去する。<br>Gives a bonus to hit and HP, immunity to fear for a while. But decreases AC. | 狂戦士化して体力を回復する。期間 25+1d25 ターン。 |
| 17 | 悪霊召喚<br>Invoke Spirits | ランダムで様々な効果が起こる。<br>Causes random effects. | 死者の力を招集し、ランダムな効果を起こす。判定値=1d100+Lv/5。低い目は術者に不利：敵対アンデッド召喚(<8)／恐怖4+1d4(<14)／混乱4+1d4(<26)。以降はワンダーと同様の攻撃：変身(<31)／魔力の矢〜各種ボルト・ボール／地震(<104)／周辺破壊(<106)／シンボル抹殺(<108)／全体退散(<110)／退散150+減速+睡眠+HP300回復。高い目ほど強力。 |
| 18 | 暗黒の矢<br>Dark Bolt | 暗黒のボルトもしくはビームを放つ。<br>Fires a bolt or beam of darkness. | 暗黒のボルト（またはビーム）。ダメージ (4+(Lv-5)/4)d8。 |
| 19 | 狂乱戦士<br>Battle Frenzy | 狂戦士化し、恐怖を除去し、加速する。<br>Gives another bonus to hit and HP, immunity to fear for a while. Hastes you. But decreases AC. | 狂戦士化（期間 25+1d25）と加速（期間 Lv/2 + 1d(20+Lv/2)）。 |
| 20 | 吸血の刃<br>Vampiric Branding | 武器に吸血の属性をつける。<br>Makes current weapon Vampiric. | 武器に吸血の属性を付与する。 |
| 21 | 吸血の連矢<br>Vampiric Bolts | 3連射のボルトによりモンスター1体から生命力を吸いとる。吸いとった生命力によって体力が回復する。<br>Fires 3 bolts. Each of the bolts absorbs some HP from a monster and gives them to you. | 生命力吸収のボルトを3連射。各ダメージ 100、与えた分HP回復。 |
| 22 | 死の言魂<br>Nether Wave | 視界内の生命のあるモンスターにダメージを与える。<br>Damages all living monsters in sight. | 視界内の生命あるものに 1d(Lv×3) ダメージ。 |
| 23 | 暗黒の嵐<br>Darkness Storm | 巨大な暗黒の球を放つ。<br>Fires a huge ball of darkness. | 暗黒のボール。ダメージ 100+Lv×2、半径4。 |

## [ネクロノミコン] / [Necronomicon]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 24 | 死の光線<br>Death Ray | 死の光線を放つ。<br>Fires a beam of death. | 対象1体にデス・レイ（即死級）。威力 Lv。 |
| 25 | 死者召喚<br>Raise the Dead | 1体のアンデッドを召喚する。<br>Summons an undead monster. | アンデッドを召喚する（1/3で味方、2/3で敵対。敵対時はユニークの可能性）。召喚Lv Lv×3/2。Lv48以上で上級アンデッド。 |
| 26 | 死者の秘伝<br>Secrets of the Dead | アイテムを1つ識別する。レベルが高いとアイテムの能力を完全に知ることができる。<br>Identifies or, at higher levels, \*identifies\* an item. | アイテムを鑑定する（Lvが高いほど＊鑑定＊になりやすい）。 |
| 27 | 吸血鬼変化<br>Polymorph Vampire | 一定時間、吸血鬼に変化する。変化している間は本来の種族の能力を失い、代わりに吸血鬼としての能力を得る。<br>Causes you to mimic a vampire for a while. You lose the abilities of your original race and get the abilities of a vampire for that time. | 一定時間、吸血鬼（MimicKindType::VAMPIRE）に変身する。期間 (10+Lv/2) + 1d(10+Lv/2) ターン。変身中は 腕力+4・知能+4・賢さ+1・器用+1・耐久+2・魅力+3、AC+10、冷気・毒・地獄耐性、暗黒免疫、透明視認、経験値維持、加速を得るが、閃光に弱くなる（閃光弱点）。生命形態はアンデッド、食料は血になる。 |
| 28 | 経験値復活<br>Restore Life | 失った経験値を回復する。<br>Restores lost experience. | 失った経験値（レベル）を回復する。 |
| 29 | 周辺抹殺<br>Mass Genocide | 自分の周囲にいるモンスターを現在の階から消し去る。抵抗されると無効。<br>Eliminates all nearby monsters, exhausting you. Powerful or unique monsters may be able to resist. | 周囲のモンスターを抹殺する。威力 Lv+50。 |
| 30 | 地獄の劫火<br>Hellfire | 邪悪な力を持つ宝珠を放つ。善良なモンスターには大きなダメージを与える。<br>Fires a powerful ball of evil power. Hurts good monsters greatly. | 地獄の劫火のボール。ダメージ 666、半径3。反動で自分も 20+1d30 ダメージ。 |
| 31 | 幽体化<br>Wraithform | 一定時間、壁を通り抜けることができ受けるダメージが軽減される幽体の状態に変身する。<br>Causes you to be ghost-like for a while. That reduces the damage you take and allows you to pass through walls. | 一定時間、幽体化する（壁抜け・物理ダメージ軽減）。期間 Lv/2 + 1d(Lv/2) ターン。 |

---

> 🤖 このページは `lib/edit/SpellDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/SpellDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
