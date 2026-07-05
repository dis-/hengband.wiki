# 塔 / The Tower 2

固定クエスト「塔」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "The Tower 2": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | 鉄獄（自動受託） |
| 種別 | 塔 |
| 対象Lv（危険度） | 40 |
| 目標 | 全エリアの全モンスターを撃破 |
| 前提クエスト | — |
| 報酬 | — |
| フラグ | SILENT / PRESET / TOWER |

## 達成条件 / Objective

**塔の全フロアの全モンスターを撃破** すると達成。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `@` | ,（Light Red） | [絶叫おばけキノコ / Shrieker mushroom patch](Monster-40-shrieker-mushroom-patch) | 3 |
| `d` | d（Green） | [グリーン・ドラゴン / Mature green dragon](Monster-561-mature-green-dragon) | 3 |
| `#` | #（Yellow） | [有毒ガス / Noxious fume](Monster-884-noxious-fume) | 2 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-6.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXX
X..@.#..X
X.XXXXX.X
X.X..dX@X
X.X.X.X.X
XdX>X.XdX
X.XXX.X.X
X.#.@.X<X
XXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `.` | .（White） | 床 |
| `>` | >（Red） | クエスト下り階段 |
| `<` | <（Red） | クエスト上がり階段 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-05 07:41 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
