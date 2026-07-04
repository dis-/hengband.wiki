# 歌領域の呪文 / Music Realm Spells

歌領域（Music）の呪文書と呪文一覧。「詳細効果」はゲームのソースコードから導出したレベル依存の効果値です（Lv=プレイヤーレベル）。

Spellbooks and spells of the Music realm.

[← 呪文領域 一覧 / All realms](Spells) · [🏠 ホーム / Home](Home)

## [見習い教本] / [Apprentice Handbook]

| No. | 呪文名 / Spell | 習得Lv | 消費MP | 失率% | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 遅鈍の歌<br>Song of Holding | 1 | 1 | 10 | 視界内の全てのモンスターを減速させる。抵抗されると無効。<br>Attempts to slow all monsters in sight. | 【歌】歌い続ける間、視界内の敵を毎ターン減速させる。威力 Lv。 |
| 1 | 祝福の歌<br>Song of Blessing | 2 | 1 | 10 | 命中率とACのボーナスを得る。<br>Gives a bonus to hit and AC for a few turns. | 【歌】歌い続ける間、祝福（命中率・ACにボーナス）を得る。 |
| 2 | 崩壊の音色<br>Wrecking Note | 3 | 2 | 20 | 轟音のボルトを放つ。<br>Fires a bolt of sound. | 【単発】轟音のボルト。ダメージ (4+(Lv-1)/5)d4。 |
| 3 | 朦朧の旋律<br>Stun Pattern | 4 | 2 | 20 | 視界内の全てのモンスターを朦朧させる。抵抗されると無効。<br>Attempts to stun all monsters in sight. | 【歌】歌い続ける間、視界内の敵を毎ターン朦朧させる。威力 (Lv/10)d2。 |
| 4 | 生命の流れ<br>Flow of Life | 5 | 2 | 20 | 体力を少し回復させる。<br>Heals HP a little. | 【歌】歌い続ける間、毎ターン体力を 2d6 回復する。 |
| 5 | 太陽の歌<br>Song of the Sun | 7 | 4 | 30 | 光源が照らしている範囲か部屋全体を永久に明るくする。<br>Lights up nearby area and the inside of a room permanently. | 【単発】周囲を照らす。照明半径 Lv/10+1。範囲内の敵に 2d(Lv/2) ダメージ。 |
| 6 | 恐怖の歌<br>Song of Fear | 9 | 3 | 30 | 視界内の全てのモンスターを恐怖させる。抵抗されると無効。<br>Attempts to scare all monsters in sight. | 【歌】歌い続ける間、視界内の敵を毎ターン恐怖させる。威力 Lv。 |
| 7 | 戦いの歌<br>Heroic Ballad | 10 | 2 | 30 | ヒーロー気分になる。<br>Removes fear. Gives a bonus to hit for a while. Heals you for 10 HP. | 【歌】即座に体力10回復・恐怖を治し、歌う間 士気高揚する。 |

## [詩人楽曲集] / [Minstrel's Music]

| No. | 呪文名 / Spell | 習得Lv | 消費MP | 失率% | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- | --- | --- | --- |
| 8 | 霊的知覚<br>Clairaudience | 12 | 3 | 40 | 近くの罠/扉/階段を感知する。レベル15で全てのモンスター、20で財宝とアイテムを感知できるようになる。レベル25で周辺の地形を感知し、40でその階全体を永久に照らし、ダンジョン内のすべてのアイテムを感知する。この効果は歌い続けることで順に起こる。<br>Detects traps, doors and stairs in your vicinity. And detects all monsters at level 15, treasures and items at level 20. Maps nearby area at level 25. Lights and know the whole level at level 40. These effects accumulate as the song continues. | 【歌】歌い続けるほど感知範囲が拡大。半径30の罠・扉・階段感知から始まり、継続で敵・アイテム・地形・千里眼まで広がる。 |
| 9 | 魂の歌<br>Soul Shriek | 15 | 16 | 42 | 視界内の全てのモンスターに対して精神攻撃を行う。<br>Damages all monsters in sight with PSI damages. | 【歌】歌い続ける間、視界内の敵に毎ターン精神攻撃。ダメージ 1d(Lv×3/2)。 |
| 10 | 知識の歌<br>Song of Lore | 17 | 18 | 40 | 自分のいるマスと隣りのマスに落ちているアイテムを鑑定する。<br>Identifies all items which are in the adjacent squares. | 【歌】歌う間、足元と周囲（半径1）のアイテムを鑑定し続ける。 |
| 11 | 隠遁の歌<br>Hiding Tune | 18 | 2 | 45 | 隠密行動能力を上昇させる。<br>Gives improved stealth. | 【歌】歌い続ける間、隠密力が上昇する。 |
| 12 | 幻影の旋律<br>Illusion Pattern | 23 | 8 | 50 | 視界内の全てのモンスターを混乱させる。抵抗されると無効。<br>Attempts to confuse all monsters in sight. | 【歌】歌い続ける間、視界内の敵を毎ターン混乱させる。威力 Lv×2。 |
| 13 | 破滅の叫び<br>Doomcall | 28 | 30 | 50 | 視界内の全てのモンスターに対して轟音攻撃を行う。<br>Damages all monsters in sight with booming sound. | 【歌】歌い続ける間、視界内の敵に毎ターン轟音ダメージ (10+Lv/5)d7。 |
| 14 | フィリエルの歌<br>Firiel's Song | 33 | 35 | 60 | 周囲の死体や骨を生き返す。<br>Resurrects nearby corpses and skeletons. And makes them your pets. | 【単発】周囲の死体・骨を蘇らせる（常に味方、敵対なし）。 |
| 15 | 旅の仲間<br>Fellowship Chant | 38 | 35 | 70 | 視界内の全てのモンスターを魅了する。抵抗されると無効。<br>Attempts to charm all monsters in sight. | 【歌】歌い続ける間、視界内の敵を毎ターン魅了する。威力 (10+Lv/15)d6。 |

## [リヴェンデルの竪琴] / [Harps of Rivendell]

| No. | 呪文名 / Spell | 習得Lv | 消費MP | 失率% | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- | --- | --- | --- |
| 16 | フルゥの行進曲<br>Hru's March | 10 | 4 | 20 | 壁を掘り進む。自分の足元のアイテムは蒸発する。<br>Makes you be able to burrow into walls. Objects under your feet evaporate. | 【歌】歌い続ける間、自分の周囲の壁を毎ターン分解する。 |
| 17 | フィンロドの護り<br>Finrod's Resistance | 22 | 5 | 30 | 酸、電撃、炎、冷気、毒に対する耐性を得る。装備による耐性に累積する。<br>Gives resistance to fire, cold, electricity, acid and poison. These resistances can be added to those from equipment for more powerful resistances. | 【歌】歌い続ける間、酸・電撃・火炎・冷気・毒の全耐性を得る。 |
| 18 | ホビットのメロディ<br>Hobbit Melodies | 23 | 3 | 35 | 加速する。<br>Hastes you. | 【歌】歌い続ける間、加速する。 |
| 19 | 歪んだ世界<br>World Contortion | 26 | 28 | 37 | 近くのモンスターをテレポートさせる。抵抗されると無効。<br>Teleports all nearby monsters away unless resisted. | 【単発】自分中心のモンスターをテレポートで飛ばす。半径 Lv/15+1、威力 Lv×3+1。 |
| 20 | 退散の歌<br>Dispelling Chant | 32 | 37 | 41 | 視界内の全てのモンスターにダメージを与える。邪悪なモンスターに特に大きなダメージを与える。<br>Damages all monsters in sight. Hurts evil monsters greatly. | 【歌】歌い続ける間、視界内の敵に 1d(Lv×3)、邪悪にはさらに 1d(Lv×3) ダメージ。 |
| 21 | サルマンの甘言<br>The Voice of Saruman | 33 | 22 | 43 | 視界内の全てのモンスターを減速させ、眠らせようとする。抵抗されると無効。<br>Attempts to slow and put to sleep all monsters in sight. | 【歌】歌い続ける間、視界内の敵を毎ターン減速・催眠する。威力 Lv。 |
| 22 | 嵐の音色<br>Song of the Tempest | 37 | 35 | 46 | 轟音のビームを放つ。<br>Fires a beam of sound. | 【単発】轟音のビーム。ダメージ (15+(Lv-1)/2)d10。 |
| 23 | もう一つの世界<br>Ambarkanta | 45 | 60 | 50 | 現在の階を再構成する。<br>Recreates current dungeon level. | 【単発】現在の階を再生成する。発動まで 15+1d20 ターン。 |

## [ベレリアンドの詩] / [Lays of Beleriand]

| No. | 呪文名 / Spell | 習得Lv | 消費MP | 失率% | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- | --- | --- | --- |
| 24 | 破壊の旋律<br>Wrecking Pattern | 23 | 18 | 20 | 周囲のダンジョンを揺らし、壁と床をランダムに入れ変える。<br>Shakes dungeon structure, and results in random swapping of floors and walls. | 【歌】歌い続ける間、毎ターン周囲に地震を起こす（半径10）。 |
| 25 | 停滞の歌<br>Stationary Shriek | 30 | 30 | 30 | 視界内の全てのモンスターを麻痺させようとする。抵抗されると無効。<br>Attempts to freeze all monsters in sight. | 【歌】歌い続ける間、視界内の敵を毎ターン拘束（麻痺）する。威力 Lv×4。 |
| 26 | エルベレスの聖歌<br>Elbereth's Chant | 33 | 65 | 41 | 自分のいる床の上に、モンスターが通り抜けたり召喚されたりすることができなくなるルーンを描く。<br>Sets a rune on the floor beneath you. If you are on a rune, monsters cannot attack you but can try to break the rune. | 【単発】足元に守りのルーンを設置する。 |
| 27 | 英雄の詩<br>The Hero's Poem | 37 | 35 | 43 | 加速し、ヒーロー気分になり、視界内の全てのモンスターにダメージを与える。<br>Hastes you. Gives heroism. Damages all monsters in sight. | 【歌】即座に体力10回復・恐怖を治し、歌う間 士気高揚＋加速し、視界内の敵に毎ターン 1d(Lv×3) ダメージ。 |
| 28 | ヤヴァンナの助け<br>Relief of Yavanna | 40 | 30 | 46 | 強力な回復の歌で、負傷と朦朧状態も全快する。<br>Powerful healing song. Also completely heals cuts and being stunned. | 【歌】歌い続ける間、毎ターン体力を 15d10 回復し、朦朧・切り傷を治す。 |
| 29 | 再生の歌<br>Goddess's rebirth | 42 | 75 | 50 | すべてのステータスと経験値を回復する。<br>Restores all stats and experience. | 【単発】低下した全能力値と経験値（レベル）を回復する。 |
| 30 | サウロンの魔術<br>Wizardry of Sauron | 45 | 58 | 62 | 非常に強力でごく小さい轟音の球を放つ。<br>Fires an extremely powerful tiny ball of sound. | 【単発】轟音のボール（半径0＝単体）。ダメージ (50+Lv)d10。 |
| 31 | フィンゴルフィンの挑戦<br>Fingolfin's Challenge | 49 | 48 | 70 | ダメージを受けなくなるバリアを張る。<br>Generates a barrier which completely protects you from almost all damage. | 【歌】歌い続ける間、無敵になる。 |

---

> 🤖 このページは `lib/edit/SpellDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/SpellDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-07-04 19:24 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
