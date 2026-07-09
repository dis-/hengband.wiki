# ミミックの財宝 / The Mimic's Treasure

固定クエスト「ミミックの財宝」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "The Mimic's Treasure": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | モリバント（`BUILDING_10`） |
| 種別 | 全滅 |
| 対象Lv（危険度） | 25 |
| 目標 | エリア内の全モンスターを撃破 |
| 前提クエスト | — |
| 報酬 | 透明物体感知の指輪 / Ring of See Invisible |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- 透明物体感知の指輪 / Ring of See Invisible

## クエストメッセージ / Messages

**依頼時**

> ブラックマーケットの店主が新しい盗賊ギルドを開業しようとしているらしい。<br>俺には競争相手は要らない。ここにブラックマーケットの裏の宝物庫の鍵がある。<br>お前がその中の全ての物を壊してくれば褒美をやる。<br>場所はブラックマーケットの裏だ。

**達成（報酬）時**

> よくやった。報酬は外に置いてある。

**失敗時**

> このクエストには失敗したようだが、見つけたアイテムはお前のものだ。<br>次のクエストに進め。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `+` | +（Light Brown） | [ミミック(ドア) / Door mimic](Monster-311-door-mimic) | 12 |
| `.` | .（White） | [ラーカー / Lurker](Monster-247-lurker) | 4 |
| `!` | !（White） | [ミミック(薬) / Potion mimic](Monster-310-potion-mimic) | 4 |
| `~` | &（Light Gray） | [ミミック(箱) / Chest mimic](Monster-353-chest-mimic) | 4 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-29.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXXXX
XOOO%!O!%!O!%OOOX
XOTO%OOO%OOO%OTOX
XT~T%O~O%O~O%T~TX
X+++%+++%+++%+++X
X,,,%,,,%,,,%,,,X
X,,           ,,X
X   % . % . %   X
X   %   %   %   X
X . %   %   % . X
X               X
XDD%%%%%%%%%%%DDX
X               X
X       <       X
XXXXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `O` | .（White） | 床（ランダムアイテム） |
| `%` | #（White） | 花崗岩の壁 |
| `T` | .（White） | 床 |
| `,` | .（White） | 床 |
| `␣` | .（White） | 床 |
| `D` | +（Light Brown） | ドア |
| `<` | <（White） | 上り階段 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
