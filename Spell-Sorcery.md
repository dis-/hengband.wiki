# 仙術領域の呪文 / Sorcery Realm Spells

仙術領域（Sorcery）の呪文書と呪文一覧。「詳細効果」はゲームのソースコードから導出したレベル依存の効果値です（Lv=プレイヤーレベル）。

Spellbooks and spells of the Sorcery realm.

[← 呪文領域 一覧 / All realms](Spells) · [🏠 ホーム / Home](Home)

## [入門書] / [Beginner's Handbook]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 0 | モンスター感知<br>Detect Monsters | 近くの全ての見えるモンスターを感知する。<br>Detects all monsters in your vicinity unless invisible. | 半径30以内の（透明でない）モンスターを感知する。 |
| 1 | ショート・テレポート<br>Phase Door | 近距離のテレポートをする。<br>Teleports you a short distance. | 最大10マスの短距離テレポート。 |
| 2 | 罠と扉感知<br>Detect Doors and Traps | 近くの全ての扉と罠を感知する。<br>Detects traps, doors, and stairs in your vicinity. | 半径30以内の罠・扉・階段を感知する。 |
| 3 | ライト・エリア<br>Light Area | 光源が照らしている範囲か部屋全体を永久に明るくする。<br>Lights up nearby area and the inside of a room permanently. | 周囲を照らす。照明半径 Lv/10+1。範囲内の敵に 2d(Lv/2) ダメージ。 |
| 4 | パニック・モンスター<br>Confuse Monster | モンスター1体を混乱させる。抵抗されると無効。<br>Attempts to confuse a monster. | 対象1体を混乱させる。威力 Lv×3/2。 |
| 5 | テレポート<br>Teleport | 遠距離のテレポートをする。<br>Teleports you a long distance. | 遠距離テレポート。移動距離 Lv×5。 |
| 6 | スリープ・モンスター<br>Sleep Monster | モンスター1体を眠らせる。抵抗されると無効。<br>Attempts to put a monster to sleep. | 対象1体を眠らせる。威力 Lv。 |
| 7 | 魔力充填<br>Recharging | 杖/魔法棒の充填回数を増やすか、充填中のロッドの充填時間を減らす。<br>Recharges staffs, wands or rods. | 魔法棒・杖・ロッドに充填する。威力 Lv×4。 |

## [仙人の書] / [Master Sorcerer's Handbook]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 8 | 魔法の地図<br>Magic Mapping | 周辺の地形を感知する。<br>Maps nearby area. | 周辺の地形を感知する（マップ）。 |
| 9 | 鑑定<br>Identify | アイテムを識別する。<br>Identifies an item. | アイテム1つを鑑定する。 |
| 10 | スロウ・モンスター<br>Slow Monster | モンスター1体を減速させる。抵抗されると無効。<br>Attempts to slow a monster. | 対象1体を減速させる。威力 Lv。 |
| 11 | 周辺スリープ<br>Mass Sleep | 視界内の全てのモンスターを眠らせる。抵抗されると無効。<br>Attempts to put all monsters in sight to sleep. | 視界内の全モンスターを眠らせる。威力 Lv。 |
| 12 | テレポート・モンスター<br>Teleport Away | モンスターをテレポートさせるビームを放つ。抵抗されると無効。<br>Teleports all monsters on the line away unless resisted. | ビームで対象モンスターを遠くへテレポートさせる。威力 Lv。 |
| 13 | スピード<br>Haste Self | 一定時間、加速する。<br>Hastes you for a while. | 一定時間、加速する。期間 Lv + 1d(20+Lv) ターン。 |
| 14 | 真・感知<br>Detection True | 近くの全てのモンスター、罠、扉、階段、財宝、そしてアイテムを感知する。<br>Detects all monsters, traps, doors, stairs, treasures and items in your vicinity. | 半径30以内の全て（モンスター・アイテム・罠・扉・階段・財宝）を感知する。 |
| 15 | 真・鑑定<br>Identify True | アイテムの持つ能力を完全に知る。<br>\*Identifies\* an item. | アイテム1つを完全に鑑定する（＊鑑定＊）。 |

## [紋様仙術] / [Pattern Sorcery]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 16 | 物体と財宝感知<br>Detect items and Treasure | 近くの全てのアイテムと財宝を感知する。<br>Detects all treasures and items in your vicinity. | 半径30以内のアイテムと財宝・金を感知する。 |
| 17 | チャーム・モンスター<br>Charm Monster | モンスター1体を魅了する。抵抗されると無効。<br>Attempts to charm a monster. | 対象1体を魅了する。威力 Lv。 |
| 18 | 精神感知<br>Sense Minds | 一定時間、テレパシー能力を得る。<br>Gives telepathy for a while. | 一定時間、テレパシーを得る。期間 25+1d30 ターン。 |
| 19 | 街移動<br>Teleport to town | 街へ移動する。地上にいるときしか使えない。<br>Instantly teleports you to a town which you choose. Can only be used outdoors. | 訪れたことのある街へテレポートする。 |
| 20 | 自己分析<br>Self Knowledge | 現在の自分の状態を完全に知る。<br>Gives you useful info regarding your current resistances, the powers of your weapon and maximum limits of your stats. | 自分の現在の能力・耐性・特性を把握する。 |
| 21 | テレポート・レベル<br>Teleport Level | 瞬時に上か下の階にテレポートする。<br>Instantly teleports you up or down a level. | 一つ上か下の階へ移動する（確認あり）。 |
| 22 | 帰還の呪文<br>Word of Recall | 地上にいるときはダンジョンの最深階へ、ダンジョンにいるときは地上へと移動する。<br>Recalls player from dungeon to town or from town to the deepest level of dungeon. | 街と最深到達階の間を往復する。発動まで 15+1d20 ターン。 |
| 23 | 次元の扉<br>Dimension Door | 短距離内の指定した場所にテレポートする。<br>Teleports you to a given location. | 視界内の指定地点へテレポートする。射程 Lv/2+10。 |

## [力の魔道書] / [Grimoire of Power]

| No. | 呪文名 / Spell | 効果 / Effect | 詳細効果（ソース準拠） |
| --- | --- | --- | --- |
| 24 | 調査<br>Probing | モンスターの属性、残り体力、最大体力、スピード、正体を知る。<br>Probes all monsters' alignment, HP, speed and their true character. | 視界内のモンスターの能力・思考を調べる。 |
| 25 | 爆発のルーン<br>Explosive Rune | 自分のいる床の上に、モンスターが通ると爆発してダメージを与えるルーンを描く。<br>Sets a rune under you. The rune will explode when a monster moves on it. | 足元に爆発のルーンを設置する。威力 Lv+7d7。 |
| 26 | 念動力<br>Telekinesis | アイテムを自分の足元へ移動させる。<br>Pulls a distant item close to you. | 指定方向のアイテムを引き寄せる。運べる重量 Lv×15（0.1ポンド単位）。 |
| 27 | 千里眼<br>Clairvoyance | その階全体を永久に照らし、ダンジョン内すべてのアイテムを感知する。さらに、一定時間テレパシー能力を得る。<br>Maps and lights whole dungeon level. Knows all objects location. And gives telepathy for a while. | フロア全体を照らして感知する。テレパシー未所持なら一定時間ESP（期間 25+1d30 ターン）。 |
| 28 | 魅了の視線<br>Charm monsters | 視界内の全てのモンスターを魅了する。抵抗されると無効。<br>Attempts to charm all monsters in sight. | 視界内のモンスターを魅了する。威力 Lv×2。 |
| 29 | 錬金術<br>Alchemy | アイテム1つをお金に変える。<br>Turns an item into 1/3 of its value in gold. | アイテムを金（ゴールド）に変える。 |
| 30 | 怪物追放<br>Banishment | 視界内の全てのモンスターをテレポートさせる。抵抗されると無効。<br>Teleports all monsters in sight away unless resisted. | 視界内の全モンスターをテレポートさせて遠ざける（AWAY_ALL＝テレポート・アウェイ）。テレポート距離 Lv×4。テレポート耐性を持つモンスターには無効。相手は同じ階のランダムな地点へ移動するだけで、階から除去（抹殺）されるわけではない。 |
| 31 | 無傷の球<br>Globe of Invulnerability | 一定時間、ダメージを受けなくなるバリアを張る。切れた瞬間に少しターンを消費するので注意。<br>Generates a barrier which completely protects you from almost all damage. Takes a few of your turns when the barrier breaks or duration time is exceeded. | 一定時間、無敵になる。期間 4+1d4 ターン。 |

---

> 🤖 このページは `lib/edit/SpellDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/SpellDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
