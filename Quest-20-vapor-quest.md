# 謎の障気 / Vapor Quest

固定クエスト「謎の障気」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Vapor Quest": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | モリバント（`BUILDING_1`） |
| 種別 | 全滅 |
| 対象Lv（危険度） | 25 |
| 目標 | エリア内の全モンスターを撃破 |
| 前提クエスト | — |
| 報酬 | 全感知のロッド / Rod of Detection |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- 全感知のロッド / Rod of Detection

## クエストメッセージ / Messages

**依頼時**

> 何か奇妙なことが宿屋の地下で起こっているようです。<br>宿屋の主人ケレボールは、地下室の中の奇妙な蒸気とオーラが<br>生きているもの全てを追い出したと言っています。カナリアを<br>鳥カゴに入れて置いてみたところ、ものの数分で死んでしまいました。<br>奇妙な臭いは調査員が戻った時には消えてしまいましたが、その時突然<br>あたかも空気そのものが襲ってきたと感じたそうです！どうか、何が起<br>きているのか確かめてきて下さい。

**達成（報酬）時**

> 全く奇妙な話です。おどろおどろしい気が集まる場所には、更に恐ろしい<br>魔物がいるものです。おそらく今回の件は来たるべき危機の凶兆なので<br>しょう。あなたの助けが再び必要となる日がそのうち来ると思います。<br>外に置いてあるお礼は、この地に広がろうとしている邪悪なものを見つける<br>のに役立つでしょう。

**失敗時**

> 既に他の者に仕事を任せてあります。しばらく私を一人にさせてください！

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `b` | ,（White） | [透明おばけキノコ / Clear mushroom patch](Monster-184-clear-mushroom-patch) | 26 |
| `f` | #（Light Gray） | [スタンウォール / Stunwall](Monster-326-stunwall) | 19 |
| `h` | #（Dark Gray） | [吸血霧 / Vampiric mist](Monster-365-vampiric-mist) | 18 |
| `e` | Z（Light Blue） | [クリア・ハウンド / Clear hound](Monster-282-clear-hound) | 16 |
| `a` | .（Black） | [スペース・モンスター / Space monster](Monster-144-space-monster) | 14 |
| `i` | j（Black） | [黒 / Black](Monster-402-black) | 11 |
| `c` | E（Light Blue） | [風のスピリット / Air spirit](Monster-227-air-spirit) | 8 |
| `d` | .（White） | [ラーカー / Lurker](Monster-247-lurker) | 5 |
| `g` | .（White） | [地雷 / Landmine](Monster-333-landmine) | 4 |
| `j` | #（Violet） | [不可解な煙霧 / Weird fume](Monster-625-weird-fume) | 3 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-20.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
X.T...........T.%T.....%.....T..D....%..D..%.jX
X..haiahaiahai..%%.....%.hhhh..%%i...%..%.TD.TX
X................%%...j%.hhhh.%%.....%.%%%%%%%X
X%%%D%%%%%%%%D%%%%%%...%...g.%%..Ti..%.%hhhhhhX
X.................%%%D%%%%%D%%%i..i..%.%%%%%D%X
X..............j..%...........%i...i.%g%......X
X.................%...........%..i...%.%..T...X
X%%%%%%%gg%%%%%%%%%......a....%%%%%%%%.%%%D%%%X
X%%%%%%%..%....c.....................%.D......X
X%%TT%%%..%............fff...........%.%%%%%%%X
X%%dd%%%T.%......d..d..%%f..a..e.e...%.%......X
X%....%%..%....a.......%%f...........%.D......X
X%....%%..%............fff...........%.%......X
X%..a.%%..%.....................e....%.%......X
X%....%%..%...............c..........%.%..T...X
X%....%%..%%%%%%%%%...........%%%%%%%%.%%%%%%%X
X%.a..%%..%...T...%...........%f..........%.a.X
X%....%%..D......T%....bbb....%f.....e....%...X
X%....%%..%%%%%%%%%%%%%%D%%%%%%f.....e....%...X
X%....%%e.........%.....d.....%f....e.....%.c.X
X%.i..%%....c.....%...........%f....e.e...%...X
X%....%%e.........%...........%f..........%...X
X%....%%..........%...c.......%f..........D...X
X%....%%%%%D%%%%%%%...........%%..........%...X
X%....bb.....%.a..D...........D....e......%.T.X
X%....bb.....%....%.bbbbbbbbb.%%...e......%...X
X%....%%%....D....%.bbbbbbbbb.%f......e...%.c.X
X%....%%%....%.a..%...........%f......e...%...X
X%....he.....%....%...........%f...e......%...X
X%....ab.....%.c..%...<.......%f..........%..cX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `.` | .（White） | 床 |
| `T` | .（White） | 床 |
| `%` | #（White） | 花崗岩の壁 |
| `D` | +（Light Brown） | ドア |
| `<` | <（White） | 上り階段 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
