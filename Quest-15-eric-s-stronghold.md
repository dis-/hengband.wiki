# エリックの要塞 / Eric's Stronghold

固定クエスト「エリックの要塞」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Eric's Stronghold": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | テルモラ（`BUILDING_1`） |
| 種別 | 特定ユニーク撃破 |
| 対象Lv（危険度） | 70 |
| 目標 | [王位簒奪者『エリック』 / Eric the Usurper](Monster-813-eric-the-usurper) |
| 前提クエスト | 26: 激戦場 |
| 報酬 | 増強の薬 / Potion of Augmentation |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

目標モンスターを **1 体撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- 増強の薬 / Potion of Augmentation

## クエストメッセージ / Messages

**依頼時**

> アンバーの正しき支配者であったオベロン王が姿を消した時、王子<br>エリックは自分の王位を主張するためにすぐさま行動を起こした。<br>エリックは今や安全な要塞の中で自分の戴冠式を待っている。<br>あなたは彼が戴冠する前に彼を消し去らねばならない。さもなくば<br>他のアンバーの王子たちは彼に服従させられ、エリックは無敵に<br>なってしまうのだ！

**達成（報酬）時**

> よくやった。礼を受けとってくれ。

**失敗時**

> エリックは今やアンバーの王だ。オベロンが帰ってきて再び玉座に<br>つくかもしれないが、帰ってこないかもしれない。あなたは任務に<br>失敗し、かの裏切り者が今やアンバーの最高支配者になってしまったのだ。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `g` | p（White） | [超エリート・パラディン / Ultra-elite paladin](Monster-699-ultra-elite-paladin) | 76 |
| `a` | p（Dark Gray） | [黒騎士 / Black knight](Monster-442-black-knight) | 37 |
| `b` | p（Dark Gray） | [ニンジャ / Ninja](Monster-485-ninja) | 10 |
| `c` | p（Violet） | [ログルス使い / Logrus master](Monster-498-logrus-master) | 10 |
| `d` | p（Gray） | [死の騎士 / Death knight](Monster-597-death-knight) | 10 |
| `e` | p（Yellow） | [エンチャントレス / Enchantress](Monster-636-enchantress) | 10 |
| `f` | p（Orange） | [ソーサラー / Sorcerer](Monster-638-sorcerer) | 6 |
| `h` | p（Violet） | [混沌の王族 / Lord of Chaos](Monster-737-lord-of-chaos) | 4 |
| `E` | p（Light Red） | [王位簒奪者『エリック』 / Eric the Usurper](Monster-813-eric-the-usurper) | 1 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-15.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTX
XTTTTTTTTTTT...........T..TT.TTTTTTTTTTTTTTTTTTTTTTTTT.TTT...........TTTTX
XTTTTTTTTT......WWWWW...T..TTTTT.T..TT.TTTTTT.TT.TTT....T...WWWWW......TTX
XTTTTTTT.......WW#a#WW.......T............TT...............WW#a#WW....T.TX
XTTTT<TT.......W##c##WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW##e##W...TT.TX
XTTT.TT........W#aaa###########.#################.###########aaa#W..TTTTTX
XTT.TT...TT....WafdaD^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^DadafW...TT.TX
XTT....TTT.....W#aaa##############D##########################aaa#W....TTTX
XT......TTT....W##e##^^^^^^^^^^^^DbD^^^^^^^^^^^^^^#****c#gg###c##W..TTTTTX
XT....TTT.TT...WW####^############D#############^^#####D#gg#b#D#WW...TTTTX
XT.........TT...WW#a#^#......Dggggggggggggggggg#^^^^^^^^Dgg#bbb#W...TT.TTX
XT.....TT.TT.....W#D#^#...###############################DD##D##W..TT..TTX
XT......TTT.......D^^^#####***DhheeddgggDgggfgggegggdgggDccD***#W..TT...TX
XT........TT......D^^^#####**EDhheeddgggDgggfgggegggdgggDccD***#W.TT....TX
XTTT.......T.....W#D#^#...###############################DD##D##W.TT...TTX
XTTTT...........WW#a#^#......Dggggggggggggggggg#^^^^^^^^Dgg#bbb#W..TT.TTTX
XTT......T.....WW####^############D#############^^#####D#gg#b#D#WW..TTTTTX
XT..TT....T....W##c##^^^^^^^^^^^^DbD^^^^^^^^^^^^^^#****c#gg###d##W...TTTTX
XT.TT..T.TT....W#aaa##############D##########################aaa#W....TTTX
XTTTT..TTT.....WafdaD^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^DacfaW...TTTTX
XTTTTTTTT......W#aaa###########.#################.###########aaa#W...TTTTX
XT..TTTT.......W##e##WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW##e##W..TTTTTX
XTT..TT........WW###WW............TTT......................WW#a#WW.TTTTTTX
XTTTTTTTT.......WWWWW.....TTT...TTT.TTTTTT..TTT.TTTT..TTT...WWWWW..TTTTTTX
XTTTTTTTTTTT.TT........TTTT....TT.TTTTTT.TTTT.TTTT.TTTTTTTT.......TTTTTTTX
XTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `T` | #（Light Green） | 木 |
| `.` | .（White） | 床 |
| `W` | ~（Blue） | 深い水 |
| `#` | #（White） | 花崗岩の壁 |
| `<` | <（White） | 上り階段 |
| `D` | +（Light Brown） | ドア |
| `^` | .（White） | 床 |
| `*` | .（White） | 床 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
