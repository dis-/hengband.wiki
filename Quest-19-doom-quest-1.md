# 破滅のクエスト１ / Doom Quest 1

固定クエスト「破滅のクエスト１」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Doom Quest 1": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | アングウィル（`BUILDING_1`） |
| 種別 | 全滅 |
| 対象Lv（危険度） | 15 |
| 目標 | エリア内の全モンスターを撃破 |
| 前提クエスト | 22: オークのキャンプ |
| 報酬 | 火炎の指輪 / Ring of Flames |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- 火炎の指輪 / Ring of Flames

## クエストメッセージ / Messages

**依頼時**

> 冒険者様、あなたの力をお貸し下さい。この街の北西に<br>穴が口を開け、その中で奇妙な悪魔どもがうごめいています。<br>住民の一人がそうと知らずに入り込み、命からがら逃げ帰って<br>来ました！どうか悪魔を打ち倒し、これまで通り平和な街にして下さい。<br>さもなければ我々は確実に破滅することになるでしょう。

**達成（報酬）時**

> 悪魔どもを退治して下さって有難うございます！<br>ささやかなお礼を外に用意しておきました。

**失敗時**

> 既に他の者に仕事を任せてあります。しばらく私を一人にさせてください！

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `c` | s（Gray） | [浮遊髑髏 / Flying skull](Monster-273-flying-skull) | 19 |
| `a` | u（Light Red） | [古代の死霊 / Manes](Monster-128-manes) | 17 |
| `b` | u（Red） | [インプ / Imp](Monster-296-imp) | 17 |
| `d` | u（Light Gray） | [アーチ=ヴァイル / Arch-vile](Monster-357-arch-vile) | 2 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-19.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XT....c..aaaa...XT...aX.......DcD...ca...;X.TTX
XT..aaa.XXXXXX..X.bcb.D..b.b..DcD..b...XXXcc.TX
X.b.....Xb......X..b..X..a....DcD....XXXX.c..TX
XXXXX...X.T...b.X.....X.b..TT.DcD.aXXXXX....d.X
XT..D...X......XXXXXDXX.b..TT.DcD.aXXXXX....d.X
XTb.Xaa.X...b.XX......X..a....DcD...TXXXX.c..TX
XXXXX...X..XXXX.c.....X..b.b..DcD..b...XXXcc.TX
X<..D..aX...b........TX.......DcD...ca...;X.TTX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `T` | .（White） | 床 |
| `.` | .（White） | 床 |
| `D` | +（Light Brown） | ドア |
| `;` | :（White） | 岩石 |
| `<` | <（White） | 上り階段 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
