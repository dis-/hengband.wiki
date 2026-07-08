# 悪魔領域の呪文 / Daemon Realm Spells

悪魔領域（Daemon）の呪文書と呪文一覧。「詳細効果」はゲームのソースコードから導出したレベル依存の効果値です（Lv=プレイヤーレベル）。

Spellbooks and spells of the Daemon realm.

[← 呪文領域 一覧 / All realms](Spells) · [🏠 ホーム / Home](Home)

## [闇夜の呪い] / [Dark Incantations]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 0 | マジック・ミサイル<br>Magic Missile | 弱い魔法の矢を放つ。<br>Fires a weak bolt of magic. | マジックミサイルのボルト（またはビーム）。ダメージ (3+(Lv-1)/5)d4。 |
| 1 | 無生命感知<br>Detect Unlife | 近くの生命のないモンスターを感知する。<br>Detects all nonliving monsters in your vicinity. | 半径30以内の生命を持たないもの（アンデッド等）を感知する。 |
| 2 | 邪なる祝福<br>Evil Bless | 一定時間、命中率とACにボーナスを得る。<br>Gives a bonus to hit and AC for a few turns. | 一定時間、命中率とACにボーナス。期間 12+1d12 ターン。 |
| 3 | 耐火炎<br>Resist Fire | 一定時間、炎への耐性を得る。装備による耐性に累積する。<br>Gives resistance to fire, cold and electricity for a while. These resistances can be added to those from equipment for more powerful resistances. | 一定時間、火炎への耐性。期間 20+1d20 ターン。 |
| 4 | ファイア・ボルト<br>Fire Bolt | 炎のボルトもしくはビームを放つ。<br>Fires a bolt or beam of fire. | 火炎のボルト（またはビーム）。ダメージ (6+(Lv-5)/4)d8。 |
| 5 | 古代の死霊召喚<br>Summon Manes | 古代の死霊を召喚する。<br>Summons one or more Manes. | 古代の死霊（マーネス）を群れで召喚する（常に味方、敵対なし）。 |
| 6 | 地獄球<br>Nether Ball | 地獄の球を放つ。<br>Fires a ball of nether. | 地獄のボール。ダメージ 6d6 + (Lv×3〈魔法職〉または Lv×2+Lv/2)。半径2（Lv30以上で3）。 |
| 7 | 士気高揚<br>Raise the Morale | 一定時間、ヒーロー気分になる。<br>Removes fear. Gives a bonus to hit for a while. Heals you for 10 HP. | 一定時間、士気高揚（命中上昇・恐怖無効）。期間 25+1d25 ターン。 |

## [不朽の儀式] / [Immortal Rituals]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 8 | ビジョン<br>Vision | 周辺の地形を感知する。<br>Maps nearby area. | 周辺の地形を感知する（マップ）。 |
| 9 | 耐地獄<br>Resist Nether | 一定時間、地獄への耐性を得る。<br>Gives resistance to nether for a while. | 一定時間、地獄への耐性。期間 20+1d20 ターン。 |
| 10 | プラズマ・ボルト<br>Plasma bolt | プラズマのボルトもしくはビームを放つ。<br>Fires a bolt or beam of plasma. | プラズマのボルト（またはビーム）。ダメージ (11+(Lv-5)/4)d8。 |
| 11 | ファイア・ボール<br>Fire Ball | 炎の球を放つ。<br>Fires a ball of fire. | 火炎のボール。ダメージ Lv+55、半径2。 |
| 12 | 炎の刃<br>Fire Branding | 武器に炎の属性をつける。<br>Makes current weapon fire branded. | 武器に火炎の属性を付与する。 |
| 13 | 地獄の波動<br>Nether Wave | 視界内の全てのモンスターにダメージを与える。善良なモンスターに特に大きなダメージを与える。<br>Damages all monsters in sight. Hurts good monsters greatly. | 視界内のモンスターに 1d(Lv×2)、善なる者にはさらに 1d(Lv×2) ダメージ。 |
| 14 | 堕落<br>Corrupt | 強力な深淵のボルトを放つ。<br>Fires a powerful bolt of abyss. | 深淵のボルト。ダメージ Lv×3。 |
| 15 | デーモン召喚<br>Summon Demon | 悪魔1体を召喚する。<br>Summons a demon. | 悪魔を召喚する（2/3で味方、1/3で敵対）。召喚Lv Lv×2/3 + 1d(Lv/2)。 |

## [悪魔の叡知] / [Demonthoughts]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 16 | 悪魔の目<br>Devilish Eye | 一定時間、テレパシー能力を得る。<br>Gives telepathy for a while. | 一定時間、テレパシーを得る。期間 30+1d25 ターン。 |
| 17 | 悪魔のクローク<br>Devil Cloak | 恐怖を取り除き、一定時間、炎と冷気の耐性、炎のオーラを得る。耐性は装備による耐性に累積する。<br>Removes fear. Gives resistance to fire and cold, and aura of fire. These resistances can be added to those from equipment for more powerful resistances. | 一定時間、火炎＆冷気耐性・火炎オーラを得て恐怖を治す。期間 20+1d20 ターン。 |
| 18 | 溶岩流<br>Lava Flow | 自分を中心とした炎の球を作り出し、床を溶岩に変える。<br>Generates a ball of fire centered on you which transforms floors to magma. | 自分中心に火炎のボールと溶岩流。ダメージ (55+Lv)×2、半径3。 |
| 19 | プラズマ球<br>Plasma Ball | プラズマの球を放つ。<br>Fires a ball of plasma. | プラズマのボール。ダメージ Lv×3/2+80、半径 2+Lv/40。 |
| 20 | 悪魔変化<br>Polymorph Demon | 一定時間、悪魔に変化する。変化している間は本来の種族の能力を失い、代わりに悪魔としての能力を得る。<br>Causes you to mimic a demon for a while. You lose the abilities of your original race and get the abilities of a demon for that time. | 一定時間、悪魔（MimicKindType::DEMON）に変身する。期間 (10+Lv/2) + 1d(10+Lv/2) ターン。変身中は 腕力+5・知能+3・賢さ+2・器用+3・耐久+4・魅力-6、AC+10、火炎・地獄・カオス耐性、透明視認、経験値維持、加速+3を得る。生命形態は悪魔、食料は死体になる。 |
| 21 | 火炎破<br>Fireblast | 大きな炎の球を放つ。<br>Fires a huge ball of fire. | 火炎のボール。ダメージ 200+Lv×2、半径4。 |
| 22 | サキュバスの接吻<br>Succubus's Kiss | 因果混乱の球を放つ。<br>Fires a ball of nexus. | 因果混乱（ネクサス）のボール。ダメージ 100+Lv×2、半径4。 |
| 23 | 破滅の手<br>Doom Hand | 破滅の手を放つ。食らったモンスターはそのときのHPの半分前後のダメージを受ける。<br>Attempts to cut a monster's HP roughly in half. | 対象1体に破滅の手（現在HPの割合ダメージ）。威力 Lv×2。 |

## [劫火の魔書] / [Hellfire Tome]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 24 | 不滅の肉体<br>Immortal Body | 一定時間、時間逆転への耐性を得る。<br>Gives resistance to time for a while. | 一定時間、時間逆転への耐性。期間 20+1d20 ターン。 |
| 25 | 狂気の円環<br>Insanity Circle | 自分を中心としたカオスの球、混乱の球を発生させ、近くのモンスターを魅了する。<br>Generates balls of chaos, confusion and charm centered on you. | 自分中心にカオス＋混乱のボール（ダメージ 50+Lv）と魅了（威力 20+Lv）。半径 3+Lv/20。 |
| 26 | ペット爆破<br>Explode Pets | 全てのペットを強制的に爆破させる。<br>Makes all pets explode. | 自分の使い魔をすべて爆発させる。 |
| 27 | グレーターデーモン召喚<br>Summon Greater Demon | 上級デーモンを召喚する。召喚するには人間('p','h','t'で表されるモンスター)の死体を捧げなければならない。<br>Summons greater demon. Requires the sacrifice of a human corpse ('p', 'h' or 't'). | 上級デーモンを召喚する（人間の死体を生贄に要求。常に味方、敵対なし）。 |
| 28 | 炎の嵐<br>Fire Storm | 超巨大な炎の球を放つ。<br>Generates a huge ball of fire. | 火炎のボール。ダメージ Lv×15、半径 Lv/5。 |
| 29 | 地獄嵐<br>Nether Storm | 超巨大な地獄の球を放つ。<br>Generates a huge ball of nether. | 地獄のボール。ダメージ Lv×15、半径 Lv/5。 |
| 30 | 深淵招来<br>Call the Abyss | 非常に強力な極小の深淵の球を放つ。<br>Fires an extremely powerful tiny ball of abyss. | 深淵のボール（半径0＝単体）。ダメージ 300+Lv×4。 |
| 31 | 魔王変化<br>Polymorph Demonlord | 悪魔の王に変化する。変化している間は本来の種族の能力を失い、代わりに悪魔の王としての能力を得、壁を破壊しながら歩く。<br>Causes you to mimic a demon lord for a while. You lose the abilities of your original race and get the great abilities of a demon lord for that time. Even hard walls can't stop your walking. | 一定時間、魔王（MimicKindType::DEMON_LORD）に変身する。期間 15+1d15 ターン。変身中は 全能力値+20、AC+20、火炎免疫、冷気・電撃・酸・毒・混乱・地獄・因果混乱・カオス・劣化・恐怖耐性、火炎オーラ、透明視認、テレパシー、浮遊、経験値維持、加速+5を得る。生命形態は悪魔、食料は死体になる。 |

---

> 🤖 このページは `lib/edit/SpellDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/SpellDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
