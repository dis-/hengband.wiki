# 下水道 / The Sewer

固定クエスト「下水道」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "The Sewer": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | テルモラ（`BUILDING_1`） |
| 種別 | 全滅 |
| 対象Lv（危険度） | 15 |
| 目標 | エリア内の全モンスターを撃破 |
| 前提クエスト | — |
| 報酬 | フェアノールのランプ / Feanorian Lamp |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- フェアノールのランプ / Feanorian Lamp

## クエストメッセージ / Messages

**依頼時**

> 街の地下の下水道の様子が最近おかしいです。この素晴らしい<br>街の地下に怪物が棲んでいると言う噂が流れています。どうか<br>害虫どもを駆除し、下水道を（汚くても）もとの状態に<br>戻して下さい。

**達成（報酬）時**

> お見事です。お礼を外に用意しておきました。

**失敗時**

> あなたが下水道を一掃するのに失敗したので、<br>地元のドルイド教会に応援を頼む羽目になりましたよ。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `g` | S（Gray） | [大蜘蛛 / Giant spider](Monster-175-giant-spider) | 6 |
| `l` | ~（Light Blue） | [浅い水たまり / Shallow puddle](Monster-885-shallow-puddle) | 5 |
| `a` | r（Light Gray） | [巨大白ネズミ / Giant white rat](Monster-86-giant-white-rat) | 3 |
| `b` | j（Brown） | [死体の塊 / Undead mass](Monster-202-undead-mass) | 3 |
| `d` | l（Violet） | [チョウチンアンコウ / Devilfish](Monster-918-devilfish) | 2 |
| `k` | ~（Blue） | [深い水たまり / Deep puddle](Monster-944-deep-puddle) | 2 |
| `i` | c（Light Green） | [銀緑ムカデ / Metallic green centipede](Monster-42-metallic-green-centipede) | 1 |
| `c` | w（Light Brown） | [巨大ナメクジ / Giant slug](Monster-120-giant-slug) | 1 |
| `h` | u（Brown） | [グレムリン / Gremlin](Monster-153-gremlin) | 1 |
| `j` | w（Dark Gray） | [冥界イモムシの大群 / Nether worm mass](Monster-213-nether-worm-mass) | 1 |
| `f` | i（Blue） | [青ベトベト / Blue icky thing](Monster-252-blue-icky-thing) | 1 |
| `e` | r（Dark Gray） | [ワーラット / Wererat](Monster-270-wererat) | 1 |
| `m` | R（White） | [白ワニ / White crocodile](Monster-1044-white-crocodile) | 1 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-2.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
Xa..<.............%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%X
XVlVVVlVVVVVVVVVV.........%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%X
Xa.....a........VVVVVVVVV.....................%%%%%%%%%%%%%%%%%%%%%%X
X%%%%%%%%%%%%%%.........VVVVVVVVVVVVVVVVVVVVV...........WWWWW%%%%%%%X
X%%%%%%%%%%%%%%%%%%%%%%..V.%................VVVVVVVV...WWWWWWW%%%%%%X
X%%%%%%%%%%%%%%%%%%%%%%%.V.%%%%%%%%%%%%%%%%........VVVVWWWWWWW%%%%%%X
X%%%%%%%%%%%%%%%%%%%%%%%.V.........bb%%%%%%%%%%%%%h....WWWWWWW%%%%%%X
X%%%%%%%%%%%%%%%%%%%%%%%.VVVVVVVVVVVb%%%%%%%%%%%%%%%%%%kWWWW%%%%%%%%X
X%%%%%%%%%%%%%%%%%%%%%%%.......WWWWV.%%%%%%WWWWW%%%%%%%%%%%%%%%%W%%%X
X%%%%%dVd%%%%%%%%%%%%%i........WWWWV.%%%%%%WWWWW%%%%%%%%%%%%..WWW.%%X
X%%%%%.V.%%%%%%%%%%%%%.VVVVVVVVVVVVV.%%%%%%%WWWW%%%%%%%%%%%%j..WW.%%X
X%%%%%.V.%%%%%%%%%%%%..V.............%%%%%%%.WWf%%%%%%%%%%%.....k.%%X
X%%%%%%V%%%%%%%%%%%%%.VV.%%%%%%%%%%%%%%%%%%%%...%%%%%%%%%%%%.%%.%%%%X
X%%%%%%V%%%%%%%%%%%...V..%%%%%%%%%%%%%%%%%%%%%.%%%%%%%%%%%%%%%%.%%%%X
X%%%%%%V%%%%%%%%%%%.VVV.%%%%%%%%%%%%%%%%%%%%%%.%%%%%%%%%%%%%%%%.%%%%X
X%%%%%%lVVVVVVcVVVVVV....e..........%%%%%%%%%%.%%%%%%%%%%%%%%%%.%%%%X
X%%%%%%%%%%%%%%%%%%.VVVVVVVVVVVVVVV..................%%%%%%%%%%.%%%%X
X%%%%%%%%%%%%%%%%%%..V............VVVVVVVVVVVVlVVVVV.%%%%%%%%%%.%%%%X
X%%%%%%%%%%mW%%%%%%%%V%%%%%%%%%%%..................V............%%%%X
X%%%%%%%%%%WW%%%%%%%%V%%%%%%%%%%%%%%%%%%%%%%%%%%%%.VVVVVVVVVVVl.....X
X%%%%%%%%%%VVVVVVVVVVV%%%%%%%%%%%%%%%%%%%%%%%%%%%%gggggg......VVVVV.X
X%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%.......X
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `.` | .（White） | 床 |
| `<` | <（White） | 上り階段 |
| `%` | #（White） | 花崗岩の壁 |
| `V` | ~（Light Blue） | 浅い水の流れ |
| `W` | ~（Blue） | 深い水 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
