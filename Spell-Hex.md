# 呪術領域の呪文 / Hex Realm Spells

呪術領域（Hex）の呪文書と呪文一覧。「詳細効果」はゲームのソースコードから導出したレベル依存の効果値です（Lv=プレイヤーレベル）。

Spellbooks and spells of the Hex realm.

[← 呪文領域 一覧 / All realms](Spells) · [🏠 ホーム / Home](Home)

## [呪術入門] / [Handbook of Hex]

| No. | 呪文名 / Spell | 習得Lv | 消費MP | 失率% | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 邪なる祝福<br>Evily blessing | 1 | 2 | 20 | 祝福により攻撃精度と防御力が上がる。<br>Attempts to increase +to_hit of a weapon and AC | 【呪術】かけ続ける間、邪悪な祝福（命中率・ACにボーナス）を得る。 |
| 1 | 軽傷の治癒<br>Cure light wounds | 1 | 2 | 20 | HPや傷を少し回復させる。<br>Heals cuts and HP a little. | 【呪術】かけ続ける間、毎ターン体力を 1d10 回復し、軽い切り傷を治す。 |
| 2 | 悪魔のオーラ<br>Demonic aura | 3 | 2 | 30 | 炎のオーラを身にまとい、回復速度が速くなる。<br>Gives fire aura and regeneration. | 【呪術】かけ続ける間、炎のオーラを纏う（触れた敵に火炎、体力の急速回復）。 |
| 3 | 悪臭霧<br>Stinking mist | 5 | 3 | 30 | 視界内のモンスターに微弱量の毒のダメージを与える。<br>Deals a little poison damage to all monsters in your sight. | 【呪術】かけ続ける間、毎ターン視界内の敵に毒。ダメージ 1d(Lv/2+5)。 |
| 4 | 腕力強化<br>Extra might | 7 | 3 | 40 | 術者の腕力を上昇させる。<br>Attempts to increase your strength. | 【呪術】かけ続ける間、腕力が増す。 |
| 5 | 武器呪縛<br>Curse weapon | 8 | 10 | 60 | 装備している武器を呪う。<br>Curses your weapon. | 【単発】装備中の武器を呪う（呪いを付与し、稀に強い呪い）。 |
| 6 | 邪悪感知<br>Evil detection | 9 | 3 | 30 | 周囲の邪悪なモンスターを感知する。<br>Detects evil monsters. | 視界の範囲内にいる邪悪なモンスターの存在を感知する。 |
| 7 | 我慢<br>Patience | 10 | 5 | 40 | 数ターン攻撃を耐えた後、受けたダメージを地獄の業火として周囲に放出する。<br>Bursts hell fire strongly after enduring damage for a few turns. | 【呪術】受けたダメージを溜め、解除時（または上限200）にまとめて地獄の火で反射する。半径 2+溜め/50。 |

## [上級呪法] / [High Curse]

| No. | 呪文名 / Spell | 習得Lv | 消費MP | 失率% | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- | --- | --- | --- |
| 8 | 氷の鎧<br>Armor of ice | 12 | 8 | 40 | 氷のオーラを身にまとい、防御力が上昇する。<br>Surrounds you with an icy aura and gives a bonus to AC. | 【呪術】かけ続ける間、氷の鎧を纏う（AC上昇・冷気オーラ）。 |
| 9 | 重傷の治癒<br>Cure serious wounds | 12 | 9 | 35 | 体力や傷を多少回復させる。<br>Heals cuts and HP. | 【呪術】かけ続ける間、毎ターン体力を 2d10 回復し、切り傷を治す。 |
| 10 | 薬品吸入<br>Inhale potion | 15 | 10 | 50 | 呪文詠唱を中止することなく、薬の効果を得ることができる。<br>Quaffs a potion without canceling spell casting. | 【単発】呪術の詠唱を続けたまま素早く薬を飲む。 |
| 11 | 衰弱の霧<br>Hypodynamic mist | 20 | 12 | 45 | 視界内のモンスターに微弱量の衰弱属性のダメージを与える。<br>Deals a little life-draining damage to all monsters in your sight. | 【呪術】かけ続ける間、毎ターン視界内の敵の生命力を吸収する。ダメージ 1d(Lv/2+5)。 |
| 12 | 魔剣化<br>Swords to runeswords | 25 | 15 | 50 | 武器の攻撃力を上げる。切れ味を得、呪いに応じて与えるダメージが上昇し、善良なモンスターに対するダメージが2倍になる。<br>Gives vorpal ability to your weapon. Increases damage from your weapon acccording to curse of your weapon. | 【呪術】かけ続ける間、武器を魔剣化する（威力上昇）。 |
| 13 | 混乱の手<br>Touch of confusion | 30 | 12 | 60 | 攻撃した際モンスターを混乱させる。<br>Confuses a monster when you attack. | 【呪術】かけ続ける間、近接攻撃に混乱効果を付与する。 |
| 14 | 肉体強化<br>Building up | 35 | 10 | 60 | 術者の腕力、器用さ、耐久力を上昇させる。攻撃回数の上限を 1 増加させる。<br>Attempts to increases your strength, dexterity and constitusion. | 【呪術】かけ続ける間、肉体を鍛える（腕力・器用さ・耐久が上昇）。 |
| 15 | 反テレポート結界<br>Anti teleport barrier | 40 | 16 | 70 | 視界内のモンスターのテレポートを阻害するバリアを張る。<br>Obstructs all teleportations by monsters in your sight. | 【呪術】かけ続ける間、敵のテレポートを封じる。威力 Lv×3/2。 |

## [怨恨呪縛] / [Curse and Spelling]

| No. | 呪文名 / Spell | 習得Lv | 消費MP | 失率% | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- | --- | --- | --- |
| 16 | 衝撃のクローク<br>Cloak of shock | 15 | 8 | 20 | 電気のオーラを身にまとい、動きが速くなる。<br>Gives lightning aura and a bonus to speed. | 【呪術】かけ続ける間、稲妻のオーラを纏う（触れた敵に電撃・加速）。 |
| 17 | 致命傷の治癒<br>Cure critical wounds | 18 | 15 | 50 | 体力や傷を回復させる。<br>Heals cuts and HP greatly. | 【呪術】かけ続ける間、毎ターン体力を 4d10 回復し、傷を治す。 |
| 18 | 呪力封入<br>Recharging | 22 | 10 | 65 | 魔法の道具に魔力を再充填する。<br>Recharges a magic device. | 【単発】魔法棒・杖・ロッドに充填する。威力 Lv×2。 |
| 19 | 死者復活<br>Animate Dead | 25 | 28 | 70 | 死体を蘇らせてペットにする。<br>Raises corpses and skeletons from dead. | 【呪術】かけ続ける間、毎ターン周囲の死体・骨を蘇らせる（常に味方、敵対なし）。 |
| 20 | 防具呪縛<br>Curse armor | 28 | 10 | 70 | 装備している防具に呪いをかける。<br>Curse a piece of armour that you are wielding. | 【単発】装備中の防具を呪う（呪いを付与し、稀に強い呪い）。 |
| 21 | 影のクローク<br>Cloak of shadow | 30 | 20 | 60 | 影のオーラを身にまとい、敵に影のダメージを与える。<br>Gives aura of shadow. | 【呪術】呪われたクロークを装備中、影のオーラを纏う。 |
| 22 | 苦痛を魔力に<br>Pain to mana | 36 | 22 | 70 | 視界内のモンスターに精神ダメージ与え、魔力を吸い取る。<br>Deals psychic damage to all monsters in sight and drains some mana. | 【呪術】かけ続ける間、毎ターン視界内の敵の精神を削り、自分のMPに変換する。ダメージ 1d(Lv×3/2)。 |
| 23 | 目には目を<br>Eye for an eye | 40 | 28 | 70 | 打撃や魔法で受けたダメージを、攻撃元のモンスターにも与える。<br>Returns same damage which you got to the monster which damaged you. | 【呪術】かけ続ける間、受けたダメージを与えてきた相手に返す。 |

## [禁呪法大全] / [Forbidden Cursebook]

| No. | 呪文名 / Spell | 習得Lv | 消費MP | 失率% | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- | --- | --- | --- |
| 24 | 反増殖結界<br>Anti multiply barrier | 5 | 6 | 35 | その階の増殖するモンスターの増殖を阻止する。<br>Obstructs all multiplying by monsters on entire floor. | 【呪術】かけ続ける間、モンスターの増殖を阻止する。 |
| 25 | 全復活<br>Restoration | 22 | 24 | 70 | 経験値を徐々に復活し、減少した能力値を回復させる。<br>Restores experience and status. | 【呪術】かけ続ける間、毎ターン低下した能力値と経験値を回復する（全回復で自動終了）。 |
| 26 | 呪力吸収<br>Drain curse power | 25 | 2 | 65 | 呪われた装備品の呪いを吸収して魔力を回復する。<br>Drains curse on your equipment and heals SP a little. | 【単発】呪われた装備から魔力を吸収してMPを回復する（装備の呪いが解ける場合あり）。 |
| 27 | 吸血の刃<br>Swords to vampires | 32 | 20 | 50 | 吸血属性で攻撃する。<br>Gives vampiric ability to your weapon. | 【呪術】かけ続ける間、武器に吸血能力を付与する。 |
| 28 | 朦朧の言葉<br>Word of stun | 35 | 35 | 70 | 視界内のモンスターを朦朧とさせる。<br>Stuns all monsters in your sight. | 【呪術】かけ続ける間、毎ターン視界内の敵を朦朧させる。威力 Lv×4。 |
| 29 | 影移動<br>Moving into shadow | 38 | 32 | 70 | モンスターの隣のマスに瞬間移動する。<br>Teleports you close to a monster. | 【単発】敵に隣接する地点へ影移動（テレポート）する。失敗すると近距離テレポート。 |
| 30 | 反魔法結界<br>Anti magic barrier | 42 | 24 | 70 | 視界内のモンスターの魔法を阻害するバリアを張る。<br>Obstructs all magic spells of monsters in your sight. | 【呪術】かけ続ける間、敵の魔法詠唱を封じる。威力 Lv×3/2。 |
| 31 | 復讐の宣告<br>Revenge sentence | 46 | 45 | 80 | 数ターン後にそれまで受けたダメージに応じた威力の地獄の劫火の弾を放つ。<br>Fires a ball of hell fire to try avenging damage from a few turns. | 【呪術】復讐を宣告し、数ターン後に溜めたダメージを地獄の火で反射する（半径1）。 |

---

> 🤖 このページは `lib/edit/SpellDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/SpellDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-07-04 19:24 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
