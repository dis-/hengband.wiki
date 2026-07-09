# 激戦場 / Killing Fields

固定クエスト「激戦場」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Killing Fields": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | テルモラ（`BUILDING_1`） |
| 種別 | 特定ユニーク撃破 |
| 対象Lv（危険度） | 50 |
| 目標 | [マウロタウロス / Maulotaur](Monster-723-maulotaur) |
| 前提クエスト | 5: 塔 |
| 報酬 | \*破壊\*の杖 / Staff of \*Destruction\* |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

目標モンスターを **1 体撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- \*破壊\*の杖 / Staff of \*Destruction\*

## クエストメッセージ / Messages

**依頼時**

> 謎の軍隊が街の東境に現れました。その軍勢はきりがないほどです。<br>我々が数において優ることは望めないので、撤退させるためには<br>敵軍の将を討つしかありません。あなたに与えられた任務は、<br>彼らの本拠地に侵入し、角が生えている指令官を見つけて倒し、<br>無事に脱出することです。トラップには気をつけて下さい！

**達成（報酬）時**

> 東からの侵略軍は撤退しました！お礼として、あなたの命を救うであろう<br>貴重なアイテムを差し上げます。

**失敗時**

> 我々は出来るなら避けようと願っていた全面戦争に突入してしまいました。<br>あなたは任務に失敗し、上官を失望させ、国の期待を裏切ったのです。<br>あなたの名誉は地に落ちてしまいました。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `b` | .（White） | [地雷 / Landmine](Monster-333-landmine) | 24 |
| `W` | p（Light Red） | [暁の戦士 / Warrior of the Dawn](Monster-693-warrior-of-the-dawn) | 21 |
| `w` | p（Light Red） | [暁の戦士 / Warrior of the Dawn](Monster-693-warrior-of-the-dawn) | 20 |
| `a` | C（Brown） | [地雷犬 / Mine-dog](Monster-221-mine-dog) | 18 |
| `c` | .（White） | [時限爆弾 / Time bomb](Monster-567-time-bomb) | 12 |
| `!` | .（Light Blue） | [活発な機雷 / Bouncing mine](Monster-889-bouncing-mine) | 6 |
| `m` | H（Light Brown） | [ミノタウロス / Minotaur](Monster-641-minotaur) | 5 |
| `M` | H（Brown） | [マウロタウロス / Maulotaur](Monster-723-maulotaur) | 1 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-26.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XTTTTTTT.TTTT..X^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^X
XTT.TT.TT.T..T.XWW.............^XXXXX^...................^XXXXX^...^X
XT.T........T..XXXXXXXXXX.!....^XwwwX^^^^^^^^^^^^^^^^^^^^^XwwwX^...^X
XTT.......TXXXXX...............^XwwsXXXXXXXXXXXXXXXXXXXXXXXswwX^...^X
XT.T.......X...X....X.X.X.XXXXXXXXXsssssssssssssssssssssssssXXX^...^X
XTTT....XXXX.XcX....X.X.X.......^^XXsssssssXXXsssssssssssssXX^^^.!.^X
XT...W..X.cb.XbX....X.X.XbbXbbXb..^XssssssXXMXXsssssssmsssXX^^.....^X
XT.TT...X.XXXX.X....X.X.XXXXXXX...^XssmssXX1s1XXssssssssssX^^WWW..XXX
XTTT....X...WX.X....X.X...........^XssssssXXsXXsssssssssssXXXXXXXXX^X
XT<....WXXXX.X^X^...X.XXXXXXXXXXb.^XsssssssssXXssssmssssss#c^^^^^^^^X
XT.........X^XX^^...X.cbb......Xb!^XsssssXXss2XXssssssssssXXXXXXXXX^X
XTTaT......XX^XX^...Xccbb......X.^^XssmsssXXsXXsssssssssssX^^.WW...^X
XTTTTT.XXXXX..WX^...Xbbbb......X^^XXsssssssXXXssssssssmsssXX^^^.c^.^X
XTTTT..X......WX....Xbbb.......XXXXssssssssssssssssssssssssXXX^....^X
XTTT...X.!....WXXXXXXXXX.......^XwwsXXXXXXXXXXXXXXXXXXXXXXswwX^.^..^X
XTTTTT.X..b...WXa......!.b.....^XwwwX^^^^^^^^^^^^^^^^^^^^XwwwX^..^.^X
XTTTTTTX..XXXXXXa...........^..^XXXXX^!.W.W.W.W....W.W.W^XXXXX^....^X
XTTT...XcX.....Xa..^..^........^^^^^^^....^......^....c.^^^^^^^.^..^X
XT.....XXX.XXX.Xa....^.....^...................^...^...............^X
XT.......X.....Xa........^.....^...b.......^...^.....^....^..^..a..^X
XT.......X.....Xa.....^......^......^..^....b..........^.c.......a.^X
XTT..........TaXa...c......^......^..............^.........^...a.a.^X
XTT.T.T.TTaTTTTXa............c...........^....................a.aa.^X
XTTTTTTTTTTTTTTX^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^X
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `T` | #（Light Green） | 木 |
| `.` | .（White） | 床 |
| `^` | .（White） | 床 |
| `s` | .（White） | 床 |
| `1` | .（White） | 床 ＋ 体力回復 |
| `<` | <（White） | 上り階段 |
| `#` | #（White） | 花崗岩の壁 |
| `2` | .（White） | 床 ＋ 生命 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
