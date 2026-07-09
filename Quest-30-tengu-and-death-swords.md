# テングとデスソード / Tengu and Death Swords

固定クエスト「テングとデスソード」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Tengu and Death Swords": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | モリバント（`BUILDING_10`） |
| 種別 | 全滅 |
| 対象Lv（危険度） | 25 |
| 目標 | エリア内の全モンスターを撃破 |
| 前提クエスト | 29: ミミックの財宝 |
| 報酬 | 麻痺知らずの指輪 / Ring of Free Action |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- 麻痺知らずの指輪 / Ring of Free Action

## クエストメッセージ / Messages

**依頼時**

> 魔法道具店の店主が新しい盗賊ギルドを開業しようとしているらしい。<br>俺には競争相手は要らない。ここに魔法道具店の裏の宝物庫の鍵がある。<br>お前がその中の全ての物を壊してくれば褒美をやる。<br>場所は魔法道具店の裏だ。

**達成（報酬）時**

> よくやった。報酬は外に置いてある。

**失敗時**

> このクエストには失敗したようだが、見つけたアイテムはお前のものだ。<br>次のクエストに進め。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `|` | \|（Light Gray） | [デスソード / Death sword](Monster-107-death-sword) | 8 |
| `1` | \|（Light Gray） | [デスソード / Death sword](Monster-107-death-sword) | 8 |
| `u` | u（Blue） | [テング / Tengu](Monster-194-tengu) | 8 |
| `j` | j（Light Blue） | [ゼラチナス・キューブ / Gelatinous cube](Monster-286-gelatinous-cube) | 4 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-30.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXXXXXXXX
XxxxxxxxxxxxxxxxxxxxX
Xxjxxxxx^^^^^xxxxxjxX
Xxx%%%%%%DDD%%%%%%xxX
Xxx%             %xxX
Xxx%  | u | u |  %xxX
Xxx%             %xxX
Xxx%  u 1 1 1 u  %xxX
Xxx%             %xxX
Xxx%  | 1 " 1 |  %xxX
Xxx%             %xxX
Xxx%  u 1 1 1 u  %xxX
Xxx%             %xxX
Xxx%  | u | u |  %xxX
Xxx%             %xxX
Xxx%%%%%%%%%%%%%%%xxX
Xxjxxxxxx^^^xxxxxxjxX
Xxxxxxxxx^<^xxxxxxxxX
XXXXXXXXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `x` | .（White） | 床 |
| `^` | ^（Light Red） | 警報装置 |
| `%` | #（White） | 花崗岩の壁 |
| `D` | +（Light Brown） | ドア |
| `␣` | .（White） | 床 |
| `"` | .（White） | 床 ＋ 反テレポート |
| `<` | <（White） | 上り階段 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
