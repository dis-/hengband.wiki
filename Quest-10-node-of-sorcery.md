# 仙術エネルギー特異点 / Node of Sorcery

固定クエスト「仙術エネルギー特異点」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Node of Sorcery": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | ズル（`BUILDING_8`） |
| 種別 | 全滅 |
| 対象Lv（危険度） | 65 |
| 目標 | エリア内の全モンスターを撃破 |
| 前提クエスト | — |
| 報酬 | [力の魔道書] / [Grimoire of Power] |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- [力の魔道書] / [Grimoire of Power]

## クエストメッセージ / Messages

**依頼時**

> 仙術魔法の賢者たちが、近くの湿地に仙術エネルギーの特異点の存在を確認<br>した。我々仙術魔法の塔がその魔力の所有権を得られるように、おまえは<br>その特異点の場所を見つけてそこに巣食うモンスターを片づけてくるのだ。

**達成（報酬）時**

> よくやった。強力な魔法書を外に置いておいた。

**失敗時**

> 立ち去れ、無能な馬鹿者め！魔法の特異点の次元エネルギーは<br>消え去って永遠に失われたのだぞ！お前はせっかくのチャンスを<br>棒にふったのだ。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `b` | G（Light Blue） | [幽体戦士 / Phantom warrior](Monster-152-phantom-warrior) | 44 |
| `a` | n（Yellow） | [ガーディアン・ナーガ / Guardian naga](Monster-269-guardian-naga) | 14 |
| `c` | G（Light Blue） | [幽体獣 / Phantom beast](Monster-385-phantom-beast) | 14 |
| `d` | E（Light Blue） | [風のエレメンタル / Air elemental](Monster-526-air-elemental) | 8 |
| `e` | D（Violet） | [グレート・万色ワイアーム / Great Wyrm of Many Colours](Monster-1199-great-wyrm-of-many-colours) | 5 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-10.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXVVVVVVVVVVVVVVVVVVVVVVVVVVVXX
XVVVVVVVVVVVVVaaaVVVVVVVVVVVVVX
XVVaVVVVVVVVVVVVVVVVVVVVVVVaVVX
X.Vaa#########VaV#########aaV.X
X..V#########VaaaV#########V..X
X..V###ccbbbbbVaVbbbbbcc###V..X
X..V##ccb.............bcc##V..X
X..V##...#############...##V..X
X..V##..##...........##..##V..X
X..V##..#.....VdV.....#..##V..X
X..V##..#....VdedV....#..##V..X
X..V##......VdeeedV......##V..X
X..V##..#....VdedV....#..##V..X
X..V##..#.....VdV.....#..##V..X
X..V##b.##...........##bb##V..X
X..V###b.###.......###bb###V..X
X..V###ccbbbbbbbbbbbbbcc###V..X
X..V####cbbbbbbbbbbbbbc####V..X
X..V#######################V..X
X..VV#####################VV..X
X...VVVVVVVVVVVVVVVVVVVVVVV...X
X.....VVVVVVVVVVVVVVVVVVV.....X
X<...........................XX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `V` | ~（Light Blue） | 浅い水の流れ |
| `.` | .（White） | 床 |
| `#` | #（White） | 花崗岩の壁 |
| `<` | <（White） | 上り階段 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
