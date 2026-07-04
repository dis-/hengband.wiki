# カオス領域の呪文 / Chaos Realm Spells

カオス領域（Chaos）の呪文書と呪文一覧。「詳細効果」はゲームのソースコードから導出したレベル依存の効果値です（Lv=プレイヤーレベル）。

Spellbooks and spells of the Chaos realm.

[← 呪文領域 一覧 / All realms](Spells) · [🏠 ホーム / Home](Home)

## [カオスの徴] / [Sign of Chaos]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 0 | マジック・ミサイル<br>Magic Missile | 弱い魔法の矢を放つ。<br>Fires a weak bolt of magic. | マジックミサイルのボルト（またはビーム）。ダメージ (3+(Lv-1)/5)d4。 |
| 1 | トラップ/ドア破壊<br>Trap / Door Destruction | 隣接する罠と扉を破壊する。<br>Destroys all doors and traps in adjacent squares. | 隣接する罠と扉を破壊する（半径1）。 |
| 2 | 閃光<br>Flash of Light | 光源が照らしている範囲か部屋全体を永久に明るくする。<br>Lights up nearby area and the inside of a room permanently. | 周囲を照らす。照明半径 Lv/10+1。範囲内の敵に 2d(Lv/2) ダメージ。 |
| 3 | 混乱の手<br>Touch of Confusion | 相手を混乱させる攻撃をできるようにする。<br>Attempts to confuse the next monster that you hit. | 次の近接攻撃に混乱効果を付与する。 |
| 4 | 魔力炸裂<br>Mana Burst | 魔法の球を放つ。<br>Fires a ball of magic. | 魔力のボール。ダメージ 3d5 + (Lv+Lv/2〈魔法職〉または Lv+Lv/4)。半径2（Lv30以上で3）。 |
| 5 | ファイア・ボルト<br>Fire Bolt | 炎のボルトもしくはビームを放つ。<br>Fires a bolt or beam of fire. | 火炎のボルト（またはビーム）。ダメージ (8+(Lv-5)/4)d8。 |
| 6 | 力の拳<br>Fist of Force | ごく小さな分解の球を放つ。<br>Fires a tiny ball of disintegration. | 分解のボール（半径0＝単体）。ダメージ (8+(Lv-5)/4)d8。 |
| 7 | テレポート<br>Teleport Self | 遠距離のテレポートをする。<br>Teleports you a long distance. | 遠距離テレポート。移動距離 Lv×5。 |

## [カオス秘術] / [Chaos Mastery]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 8 | ワンダー<br>Wonder | モンスターにランダムな効果を与える。<br>Fires something with random effects. | ランダムな効果を発生させる。判定値=1d100+Lv/5（幸運の徳で増減）。低い順に、モンスター増殖(<8)／加速(<14)／敵を回復4d6(<26)／変身(<31)／魔力の矢(<36)／混乱(<41)／毒球20+Lv/2(<46)／光の線(<51)／電撃・冷気・酸・火炎のボルト(<71)／吸収75(<76)／電撃球(<81)・酸球(<86)・氷球(<91)・火炎球(<96)／吸収100+Lv(<101)／地震(<104)／周辺破壊(<106)／シンボル抹殺(<108)／全体退散120(<110)／退散150+減速+睡眠+HP300回復。低い目は無害〜敵を強化する事もあり、高い目ほど強力。 |
| 9 | カオス・ボルト<br>Chaos Bolt | カオスのボルトもしくはビームを放つ。<br>Fires a bolt or ball of chaos. | カオスのボルト（またはビーム）。ダメージ (10+(Lv-5)/4)d8。 |
| 10 | ソニック・ブーム<br>Sonic Boom | 自分を中心とした轟音の球を発生させる。<br>Generates a ball of sound centered on you. | 自分中心に轟音のボール。ダメージ 60+Lv、半径 Lv/10+2。 |
| 11 | 破滅の矢<br>Doom Bolt | 純粋な魔力のビームを放つ。<br>Fires a beam of pure mana. | 魔力のビーム。ダメージ (11+(Lv-5)/4)d8。 |
| 12 | ファイア・ボール<br>Fire Ball | 炎の球を放つ。<br>Fires a ball of fire. | 火炎のボール。ダメージ Lv+55、半径2。 |
| 13 | テレポート・アウェイ<br>Teleport Other | モンスターをテレポートさせるビームを放つ。抵抗されると無効。<br>Teleports all monsters on the line away unless resisted. | ビームで対象モンスターを遠くへテレポートさせる。威力 Lv。 |
| 14 | 破壊の言葉<br>Word of Destruction | 周辺のアイテム、モンスター、地形を破壊する。<br>Destroys everything in nearby area. | 周囲一帯を破壊する。半径 12+1d4。 |
| 15 | ログルス発動<br>Invoke Logrus | 巨大なカオスの球を放つ。<br>Fires a huge ball of chaos. | カオスのボール。ダメージ Lv×2+99、半径 Lv/5。 |

## [カオス魔導] / [Chaos Channels]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 16 | 他者変容<br>Polymorph Other | モンスター1体を変身させる。抵抗されると無効。<br>Attempts to polymorph a monster. | 対象1体を別のモンスターに変身させる。威力 Lv。 |
| 17 | 連鎖稲妻<br>Chain Lightning | 全方向に対して電撃のビームを放つ。<br>Fires lightning beams in all directions. | 全方向へ電撃のビーム。各ダメージ (5+Lv/10)d8。 |
| 18 | 魔力封入<br>Arcane Binding | 杖/魔法棒の充填回数を増やすか、充填中のロッドの充填時間を減らす。<br>Recharges staffs, wands or rods. | 魔法棒・杖・ロッドに充填する。威力 90。 |
| 19 | 原子分解<br>Disintegrate | 巨大な分解の球を放つ。<br>Fires a huge ball of disintegration. | 分解のボール。ダメージ Lv+70、半径 3+Lv/40。 |
| 20 | 現実変容<br>Alter Reality | 現在の階を再構成する。<br>Recreates current dungeon level. | 現在の階を再生成する。発動まで 15+1d20 ターン。 |
| 21 | マジック・ロケット<br>Magic Rocket | ロケットを発射する。<br>Fires a magic rocket. | ロケットを発射する。ダメージ 120+Lv×2、半径2。 |
| 22 | 混沌の刃<br>Chaos Branding | 武器にカオスの属性をつける。<br>Makes current weapon a Chaotic weapon. | 武器にカオスの属性を付与する。 |
| 23 | 悪魔召喚<br>Summon Demon | 悪魔を1体召喚する。<br>Summons a demon. | 悪魔を召喚する（2/3で味方、1/3で敵対）。召喚Lv Lv×3/2。 |

## [ハルマゲドン大全] / [Armageddon Tome]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 24 | 重力光線<br>Beam of Gravity | 重力のビームを放つ。<br>Fires a beam of gravity. | 重力のビーム。ダメージ (9+(Lv-5)/4)d8。 |
| 25 | 流星群<br>Meteor Swarm | 自分の周辺に隕石を落とす。<br>Causes meteorites to fall down on nearby random locations. | 隕石を降らせる。1発ダメージ Lv×2、半径2。 |
| 26 | 焔の一撃<br>Flame Strike | 自分を中心とした超巨大な炎の球を発生させる。<br>Generates a huge ball of fire centered on you. | 自分中心に火炎のボール。ダメージ 300+3×Lv、半径8。 |
| 27 | 混沌召来<br>Call Chaos | ランダムな属性の球やビームを発生させる。<br>Generates random kinds of balls or beams. | 32属性（電撃・毒・酸・冷気・火炎・魔力の矢・プラズマ・聖なる火・水・光・闇・フォース・慣性・魔力・隕石・氷・カオス・地獄・劣化・破片・轟音・因果混乱・混乱・時間逆転・重力・ロケット・放射性廃棄物・地獄の劫火・分解・光の剣・虚無・深淵）から1つをランダムに選択。1/4でビーム化。1/6で全8方向へ威力150、さらに1/3で自己中心の威力500（半径8）、それ以外は指定方向へ威力250（半径3+Lv/35）。 |
| 28 | 自己変容<br>Polymorph Self | 自分を変身させようとする。<br>Polymorphs yourself. | 自分自身を変身させる（確認あり・危険）。 |
| 29 | 魔力の嵐<br>Mana Storm | 非常に強力で巨大な純粋な魔力の球を放つ。<br>Fires an extremely powerful huge ball of pure mana. | 巨大な魔力のボール。ダメージ 300+Lv×4、半径4。 |
| 30 | ログルスのブレス<br>Breathe Logrus | 非常に強力なカオスの球を放つ。<br>Fires an extremely powerful ball of chaos. | カオスのボール。ダメージ＝現在HP、半径2。 |
| 31 | 虚無召来<br>Call the Void | 自分の周囲に向かって、ロケット、純粋な魔力の球、放射性廃棄物の球を放つ。ただし、壁に隣接して使用すると広範囲を破壊する。<br>Fires rockets, mana balls and nuclear waste balls in all directions if you are not adjacent to any walls. Otherwise \*destroys\* huge area. | 周囲8マスのいずれにも射線を通さない壁が隣接していなければ（永久壁は壁として扱わない）、全8方向へ3巡してボールを放つ: ロケット（威力175・半径2）×8、純粋な魔力（MANA、威力175・半径3）×8、放射性廃棄物（NUKE、威力175・半径4）×8の計24発。壁に隣接して唱えると暴発し、地上または固定クエスト階では「地面が揺れた」だけで不発。通常の階では大爆発を起こし、1/666でダンジョンそのものが消滅（vanish_dungeon）、それ以外は半径 15+Lv+randint0(11)（＝15+Lv〜25+Lv）を破壊（destroy_area）する。暴発時はいずれの場合も自分が 100+randint1(150)（＝101〜250）の回避不能ダメージ（「自殺的な虚無招来」）を受ける。 |

---

> 🤖 このページは `lib/edit/SpellDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/SpellDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-07-04 23:58 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
