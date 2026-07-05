# トランプ領域の呪文 / Trump Realm Spells

トランプ領域（Trump）の呪文書と呪文一覧。「詳細効果」はゲームのソースコードから導出したレベル依存の効果値です（Lv=プレイヤーレベル）。

Spellbooks and spells of the Trump realm.

[← 呪文領域 一覧 / All realms](Spells) · [🏠 ホーム / Home](Home)

## [召喚と奇術] / [Conjurings & Tricks]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 0 | ショート・テレポート<br>Phase Door | 近距離のテレポートをする。<br>Teleports you a short distance. | 最大10マスの短距離テレポート。 |
| 1 | 蜘蛛のカード<br>Trump Spiders | 蜘蛛を召喚する。<br>Summons spiders. | 蜘蛛を召喚する（味方。失敗すると敵対）。 |
| 2 | シャッフル<br>Shuffle | カードの占いをする。<br>Causes random effects. | タロットを1枚引く（盗賊・ハイメイジ・魔術師は 1d110+Lv/5 で有利、他職は 1d120）。凶札→死＝強力な召喚を1〜3回(<7)、悪魔＝敵対デーモン召喚(<14)、吊られた男＝TY呪い(<18)、不調和の剣＝周囲を苛立たせる(<22)、愚者＝INT・WIS低下(<26)、敵対ユニーク召喚(<30)、月＝周囲を暗くする(<33)。運命の輪＝ワイルドマジック(<38)。テレポート/塔＝破壊・地震など(<80)。吉札→友好モンスター召喚(<88)、恋人＝魅了、隠者＝石化、審判＝HP再判定+突然変異消去(<111)、太陽＝魔法の地図(<120)、世界＝経験値獲得。 |
| 3 | フロア・リセット<br>Reset Recall | 最深階を変更する。<br>Resets the 'deepest' level for recall spell. | 帰還先の階層を設定し直す。 |
| 4 | テレポート<br>Teleport | 遠距離のテレポートをする。<br>Teleports you a long distance. | 遠距離テレポート。移動距離 Lv×4。 |
| 5 | 感知のカード<br>Trump Spying | 一定時間、テレパシー能力を得る。<br>Gives telepathy for a while. | 一定時間、テレパシーを得る。期間 25+1d30 ターン。 |
| 6 | テレポート・モンスター<br>Teleport Away | モンスターをテレポートさせるビームを放つ。抵抗されると無効。<br>Teleports all monsters on the line away unless resisted. | ビームで対象モンスターを遠くへテレポートさせる。威力 Lv。 |
| 7 | 動物のカード<br>Trump Animals | 1体の動物を召喚する。<br>Summons an animal. | 動物を召喚する（味方。失敗すると敵対）。 |

## [万物のデッキ] / [Deck of Many Things]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 8 | 移動のカード<br>Trump Reach | アイテムを自分の足元へ移動させる。<br>Pulls a distant item close to you. | 指定方向のアイテムを引き寄せる。運べる重量 Lv×15（0.1ポンド単位）。 |
| 9 | カミカゼのカード<br>Trump Kamikaze | 複数の爆発するモンスターを召喚する。<br>Summons multiple exploding monsters. | 対象地点に自爆モンスターを 2〜(1+Lv/7) 体召喚する（味方。失敗すると敵対）。 |
| 10 | 幻霊召喚<br>Phantasmal Servant | 1体の幽霊を召喚する。<br>Summons a ghost. | 幻霊の従者を召喚する（常に味方、敵対なし）。召喚Lv Lv×2/3 + 1d(Lv/2)。 |
| 11 | スピード・モンスター<br>Haste Monster | モンスター1体を加速させる。<br>Hastes a monster. | 味方モンスター1体を加速させる。威力 Lv。 |
| 12 | テレポート・レベル<br>Teleport Level | 瞬時に上か下の階にテレポートする。<br>Instantly teleports you up or down a level. | 一つ上か下の階へ移動する（確認あり）。 |
| 13 | 次元の扉<br>Dimension Door | 短距離内の指定した場所にテレポートする。<br>Teleports you to a given location. | 視界内の指定地点へテレポートする。射程 Lv/2+10。 |
| 14 | 帰還の呪文<br>Word of Recall | 地上にいるときはダンジョンの最深階へ、ダンジョンにいるときは地上へと移動する。<br>Recalls player from dungeon to town or from town to the deepest level of dungeon. | 街と最深到達階の間を往復する。発動まで 15+1d20 ターン。 |
| 15 | 怪物追放<br>Banish | 視界内の全てのモンスターをテレポートさせる。抵抗されると無効。<br>Teleports all monsters in sight away unless resisted. | 視界内の全モンスターをテレポートさせて遠ざける（AWAY_ALL＝テレポート・アウェイ）。テレポート距離 Lv×4。テレポート耐性を持つモンスターには無効。相手は同じ階のランダムな地点へ移動するだけで、階から除去（抹殺）されるわけではない。 |

## [運命の切札] / [Trumps of Doom]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 16 | 位置交換のカード<br>Swap Position | 1体のモンスターと位置を交換する。<br>Swap positions of you and a monster. | 対象モンスターと位置を入れ替える（射程無制限）。 |
| 17 | アンデッドのカード<br>Trump Undead | 1体のアンデッドを召喚する。<br>Summons an undead monster. | アンデッドを召喚する（味方。失敗すると敵対）。 |
| 18 | 爬虫類のカード<br>Trump Reptile | 1体のヒドラを召喚する。<br>Summons a hydra. | 爬虫類（ヒドラ）を召喚する（味方。失敗すると敵対）。 |
| 19 | モンスターのカード<br>Trump Monsters | 複数のモンスターを召喚する。<br>Summons some monsters. | モンスターを 1+(Lv-15)/10 体召喚する（味方。失敗すると敵対）。 |
| 20 | ハウンドのカード<br>Trump Hounds | 1グループのハウンドを召喚する。<br>Summons a group of hounds. | ハウンドの群れを召喚する（味方。失敗すると敵対）。 |
| 21 | トランプの刃<br>Trump Branding | 武器にトランプの属性をつける。<br>Makes current weapon a Trump weapon. | 武器にトランプ（テレポート）の属性を付与する。 |
| 22 | 人間トランプ<br>Living Trump | ランダムにテレポートする突然変異か、自分の意思でテレポートする突然変異が身につく。<br>Gives mutation which makes you teleport randomly or makes you able to teleport at will. | 突然変異を得て「生けるトランプ」になる（テレポート能力等）。 |
| 23 | サイバーデーモンのカード<br>Trump Cyberdemon | 1体のサイバーデーモンを召喚する。<br>Summons a cyber demon. | サイバーデーモンを召喚する（味方。失敗すると敵対）。 |

## [ファイブ・エース] / [Five Aces]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 24 | 予見のカード<br>Trump Divination | 近くの全てのモンスター、罠、扉、階段、財宝、そしてアイテムを感知する。<br>Detects all monsters, traps, doors, stairs, treasures and items in your vicinity. | 半径30以内の全て（モンスター・アイテム・罠・扉・階段・財宝）を感知する。 |
| 25 | 知識のカード<br>Trump Lore | アイテムの持つ能力を完全に知る。<br>\*Identifies\* an item. | アイテム1つを完全に鑑定する（＊鑑定＊）。 |
| 26 | 回復モンスター<br>Heal Monster | モンスター1体の体力を回復させる。<br>Heals a monster. | 味方モンスター1体の体力を Lv×10+200 回復する。 |
| 27 | ドラゴンのカード<br>Trump Dragon | 1体のドラゴンを召喚する。<br>Summons a dragon. | ドラゴンを召喚する（味方。失敗すると敵対）。 |
| 28 | 隕石のカード<br>Trump Meteor | 自分の周辺に隕石を落とす。<br>Causes meteorites to fall down on nearby random locations. | 隕石を降らせる。1発ダメージ Lv×2、半径2。 |
| 29 | デーモンのカード<br>Trump Demon | 1体の悪魔を召喚する。<br>Summons a demon. | デーモンを召喚する（味方。失敗すると敵対）。 |
| 30 | 地獄のカード<br>Trump Greater Undead | 1体の上級アンデッドを召喚する。<br>Summons a greater undead. | 上級アンデッドを召喚する（味方。ユニークの可能性。失敗すると敵対）。 |
| 31 | 古代ドラゴンのカード<br>Trump Ancient Dragon | 1体の古代ドラゴンを召喚する。<br>Summons an ancient dragon. | 古代ドラゴンを召喚する（ユニークの可能性。常に味方、敵対なし）。 |

---

> 🤖 このページは `lib/edit/SpellDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/SpellDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-07-05 00:03 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
