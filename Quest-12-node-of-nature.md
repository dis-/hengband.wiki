# 自然魔術の特異点 / Node of Nature

固定クエスト「自然魔術の特異点」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Node of Nature": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | ズル（`BUILDING_15`） |
| 種別 | 全滅 |
| 対象Lv（危険度） | 65 |
| 目標 | エリア内の全モンスターを撃破 |
| 前提クエスト | — |
| 報酬 | [自然の脅威] / [Nature's Wrath] |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- [自然の脅威] / [Nature's Wrath]

## クエストメッセージ / Messages

**依頼時**

> 自然魔法の賢者たちが、近くの森に自然エネルギーの特異点の存在を確認<br>した。我々自然魔法の塔がその魔力の所有権を得られるように、おまえは<br>その特異点の場所を見つけてそこに巣食うモンスターを片づけてくるのだ。

**達成（報酬）時**

> よくやった。強力な魔法書を外に置いておいた。

**失敗時**

> 立ち去れ、無能な馬鹿者め！魔法の特異点の次元エネルギーは<br>消え去って永遠に失われたのだぞ！お前はせっかくのチャンスを<br>棒にふったのだ。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `d` | E（Brown） | [地のエレメンタル / Earth elemental](Monster-525-earth-elemental) | 22 |
| `b` | R（Dark Gray） | [バシリスク / Basilisk](Monster-453-basilisk) | 19 |
| `a` | q（Brown） | [闘熊 / War bear](Monster-173-war-bear) | 16 |
| `c` | S（Gray） | [大蜘蛛 / Giant spider](Monster-175-giant-spider) | 15 |
| `g` | g（Yellow） | [巨像 / Colossus](Monster-558-colossus) | 9 |
| `e` | D（Blue） | [グレート・ストーム・ワイアーム / Great Storm Wyrm](Monster-1191-great-storm-wyrm) | 7 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-12.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhX
Xhhhhhh...................hhhhhhX
Xhhhh..........hgh..........hhhhX
Xhhh..aaa.hhhhhbbbhhhhh.aaa..hhhX
Xhhaachhhhhhhhh...hhhhhhhhhcaahhX
Xhccchhhhhhhhh..h..hhhhhhhhhccchX
Xh..hhhhbbdd...hhh..ddbbbhhhh..hX
Xh..hhhbbdd...hhhhh..ddbbbhhh..hX
Xh..hhhddghhhhhhhhhhhhhgddhhh..hX
Xh..hhh..hhh.........hhh..hhh..hX
Xh.hhhh..hh....hhhe...hh..hhhh.hX
Xh.hhhh..h....hhehh....h..hhhh.hX
Xh.hhhh..g...hheeehh...g..hhhh.hX
Xh.hhhh..h....hhehh....h..hhhh.hX
Xh.hhhh..hh...ehhh....hh..hhhh.hX
Xh..hhhddhhh.........hhhddhhh..hX
Xh..hhhhbdhhh.......hhhdbhhhh..hX
Xh..hhhhgbd...........dbghhhh..hX
Xhccchhhhgbd.hhhhhhh.dbghhhhc..hX
Xhacahhhhhhhhhhhhhhhhhhhhhhhc..hX
Xhha..hhhhhhhhhhhhhhhhhhhhhacahhX
Xhh.....hhhhhhhhhhhhhhhhh...a.hhX
Xh..........hhhhhhhhh.......hhhhX
Xh<........................hhhhhX
XhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `h` | #（Light Green） | 木 |
| `.` | .（Green） | 草地 |
| `<` | <（White） | 上り階段 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
