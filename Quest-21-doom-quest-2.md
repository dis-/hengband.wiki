# 破滅のクエスト２ / Doom Quest 2

固定クエスト「破滅のクエスト２」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Doom Quest 2": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | モリバント（`BUILDING_1`） |
| 種別 | 全滅 |
| 対象Lv（危険度） | 55 |
| 目標 | エリア内の全モンスターを撃破 |
| 前提クエスト | — |
| 報酬 | 体力回復の杖 / Staff of Healing |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- 体力回復の杖 / Staff of Healing

## クエストメッセージ / Messages

**依頼時**

> 魔界に通じる穴が、この街のはずれに現れました。<br>アングウィルで報告されたものよりもさらに危険なもののようです。<br>この街の騎士団で一番強い五人の騎士が中を探索しましたが、一人しか<br>帰ってきませんでした。彼はひどい火傷を負い、意味不明な言葉を<br>わめいていました。我々にはもうこの危機に対処する術がありません。<br>あなたなら、なんとか出来ますか？

**達成（報酬）時**

> 神よ喜び給え！彼は生きて帰ってきました。最後の悪魔が倒れた時、<br>邪悪なオーラがこの街を去り、息苦しさがなくなりました。<br>我々の命を救って下さったことに心から感謝しています。<br>そして我々の武器庫からお礼として強力なアイテムを差し上げます。<br>これからの冒険のお役に立つことを願っています。

**失敗時**

> 既に他の者に仕事を任せてあります。しばらく私を一人にさせてください！

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `a` | u（Light Red） | [古代の死霊 / Manes](Monster-128-manes) | 37 |
| `c` | s（Gray） | [浮遊髑髏 / Flying skull](Monster-273-flying-skull) | 31 |
| `b` | u（Red） | [インプ / Imp](Monster-296-imp) | 26 |
| `d` | u（Light Gray） | [アーチ=ヴァイル / Arch-vile](Monster-357-arch-vile) | 15 |
| `e` | W（Brown） | [レヴナント / Revenant](Monster-555-revenant) | 15 |
| `f` | U（Brown） | [地獄の公爵 / Duke of hell](Monster-1244-duke-of-hell) | 6 |
| `g` | L（Gray） | [アイアン・リッチ / Iron lich](Monster-1181-iron-lich) | 4 |
| `h` | H（Brown） | [マウロタウロス / Maulotaur](Monster-723-maulotaur) | 1 |
| `i` | p（Gray） | [地獄の騎士 / Hell knight](Monster-731-hell-knight) | 1 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-21.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XTTTTTTT..f..a..b..c..d..e..d..c..b..a..b..c..d..e..d..c..b..a%.XXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXX
Xb...b.b..b.X.......XX..X......X........X......X..........D.....XXXXX
X%XXXXX..c.cX.......XaXX%..b...D........X......X..b.......D.....XXXXX
XaaaaaX.....X.......X.XXX..c...X........X...d..X..........D.....XXXXX
XXXXXaX.....X.......X.XXX......X...T....D......X.b.c......X%%%%%XXXXX
X...XaX.b.TcX.......XXcXX......X........X......X.......c..XeeeeeXXXXX
X<..%aX.....X........XXcXXXDXXXXXXXXXXXXXXDXXXXX..........XabcdeXXXXX
X...XaX.....X..XXXXXDXXcX......XTT...c.cX......X...b......X%%%%%XXXXX
XXXXXaX.ccb.X..XeXX.XXXbX......X...T.dbaX...e..X.......c..X.....XXXXX
XaaaaaX.....X..XX..XX.X.X......X.T.c.cbaX......X.a........Xf...fXXXXX
XXXXXXXXXDXXX..X.XXX.X.XX.bbb..X..d.caaaX......X....a..b..X.....XXXXX
XTXX.......XX..X.Xb.XXXXXXXXDXXXXXXXXXXXDXXXDXXX....g.....X.....XXXXX
XdXX......XX...X.XX.XXXXX......X........X......X.a.c......XT.f.TXXXXX
XDXX.....XX....XX.X.X.XXX......X..aaa...X......X....a.c...X%%%%%XXXXX
X.......XX.....X.XX..X.XX......X...aaa..X......X.........XX.....XXXXX
X......XXTT....XX.XcdX.XX......D....ccc.D...T..X..b...b..XX.....XXXXX
X.....XXXXXXDXXXX..XX.XXX..T...X........X......XX......d.XXg...gXXXXX
X....XXXXXXDXDXXeXX..XXXXXXXXXXXXXXXXXXXXXXXXXX%XX..a...XX......XXXXX
X...XXXXXXXXDXXXXXXXXXXXXXXT..................XXfX...c..XXT....TXXXXX
X..XXf..........e....T...eX.c.................XDXX......XX%%%%%%XXXXX
X.XXXXX...................X....................XXXXX..a.XX%%%%%%XXiXX
X.XX......................Xg..T................XXXXX....XX......XX.XX
X.XX.....d................Xe...................XXXXX.b..XX......XX.XX
X.XX......................X....................XXXXX...XX........%XXX
XdXX..........d..........TX.c..................XXXX...XXTT........XXX
Xd%%................e.....XT....................D....XXTTT..h...TTTXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `T` | .（White） | 床 |
| `.` | .（White） | 床 |
| `%` | #（White） | 花崗岩の壁 |
| `D` | +（Light Brown） | ドア |
| `<` | <（White） | 上り階段 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
