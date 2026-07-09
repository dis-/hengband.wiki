# 増殖地獄 / Spawning Pits

固定クエスト「増殖地獄」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Spawning Pits": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | アングウィル（`BUILDING_1`） |
| 種別 | 全滅 |
| 対象Lv（危険度） | 65 |
| 目標 | エリア内の全モンスターを撃破 |
| 前提クエスト | 19: 破滅のクエスト１ |
| 報酬 | バランスドラゴン・スケイルメイル / Balance Dragon Scale Mail |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- バランスドラゴン・スケイルメイル / Balance Dragon Scale Mail

## クエストメッセージ / Messages

**依頼時**

> 何か恐ろしい、とても恐ろしい邪悪な事が起ころうとしています。この街は<br>おしまいでしょう。我々の偵察隊は惨殺され、死体は何か恐ろしい獣によって<br>めちゃくちゃに押し潰されていました。あなたが何と対決する事になるのか<br>私には分かりません。モンスターどもはあたかも何もない所から現れるかの<br>ようで、あなたがオークどもを倒した場所に近い、南の谷にある禍々しい<br>祭壇により生み出されているようです。これがあなたの破滅になる<br>かもしれないと知りつつ助けを求めるのはためらわれます。しかしあなたは<br>アングウィルの最後の希望なのです！ダンジョンでは、引っ込んだ場所には<br>注意深く近付くようにしてください。邪悪なものが予期しない場所に潜んで<br>いるかもしれません。充分に用心し、我らの名の下に敵を討ちのめして下さい！

**達成（報酬）時**

> あなたの栄光は伝説として語り継がれることでしょう。そして我々エルフの<br>一族はあなたの名前をこれから幾世代も歌に唱うことでしょう。<br>偉大なる英雄に栄光あれ！そしてサーペントとの戦いにも勝利せんことを！<br><br>この贈物を上手に使って下さい。勇敢な冒険者に光あれ！

**失敗時**

> 既に他の者に仕事を任せてあります。しばらく私を一人にさせてください！

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `a` | Q（Light Gray） | [クイルスルグ / Quylthulg](Monster-342-quylthulg) | 10 |
| `b` | Q（Light Brown） | [腐乱クイルスルグ / Rotting quylthulg](Monster-633-rotting-quylthulg) | 8 |
| `c` | Q（Light Red） | [デーモン・クイルスルグ / Demonic quylthulg](Monster-727-demonic-quylthulg) | 6 |
| `d` | Q（Light Green） | [ドラゴン・クイルスルグ / Draconic quylthulg](Monster-759-draconic-quylthulg) | 5 |
| `e` | Q（Blue） | [マスター・クイルスルグ / Master quylthulg](Monster-800-master-quylthulg) | 1 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-23.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX..<.........XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXX9.............................XXXXXXXXXXXXXXXXXX
XXXXXXXXXXXX..........................................XXXXXXXXXXXXXXX
XXXXXXXXXXX...........................9..............XXXXXXXXXXXXXXXX
XXXa.bXXXXX....9............XXXXXXXX............9....XXXXXXXXXXXXXXXX
XXX.9..XXX...............XXXXXXXXXXXXXX................XXXXXXXXXXXXXX
XX..a.XXXXX.............................................XXXXXXXXXXXXX
XXX...XXXXXXX.....XX..XX..XX..XX..XX..XX..XX..XX........XXXXXXXXXXXXX
XXXXX..XXXX.......XX..XX..XX..XX..XX..XX..XX..XX...a.......XXXXXXXXXX
XXXXX..XXX........XX..XX..XX..XX..XX..XX..XX..XX.........XXXXXXXXXXXX
XXXXXX...XXXX.....XX..XX..XX..XX..XX..XX..XX..XX..........XX9.d.9XXXX
XXXXX.............XXa.XXb.XXc.XXd.XXc.XXb.XXa.XX.......XXXXX....XXXXX
XXXX..............XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.........XXX....XXXXX
XXXX....................XX.c..9.XX@..b..XX................XX....XXXXX
XX@...........a.........XX......XX......XX......................XXXXX
XXXXXXX.................XX......XX......XX........a...............XXX
XXXXXXXX...........................................................XX
XXXXXXXX.............................................@...........XXXX
XXXXXXXXXXX..9................XXXX............................XXXXXXX
XXXXXb9............a........XXXXXXXX.a........................9b.XXXX
XXXXXXXXXXX.................X......X..........................XXXXXXX
XXXXXc9.....................X.X..X.X..........................9.dXXXX
XXXXXXXXXXX................XX.X..X.XX..................a......XXXXXXX
XXXXXd9...................XX.XX9eXX.XX........................9.cXXXX
XXXXXXXXXXX...............XX.XXXXXX.XX........9...............XXXXXXX
XXXXXcd...................XX........XX.........................bbXXXX
XXXXXXXXXXX................XXXX..XXXX.........................XXXXXXX
XXXXXXXXXXXXXX..............XXX..XXX....................XXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXX...................................XXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `.` | .（White） | 床 |
| `<` | <（White） | 上り階段 |
| `9` | .（White） | 床（ランダムアイテム） |
| `@` | .（White） | 床（ランダムアイテム） |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
