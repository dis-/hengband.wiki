# ダークエルフの王 / Dark Elven Lords Quest

固定クエスト「ダークエルフの王」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Dark Elven Lords Quest": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | 辺境の町（アウトポスト）（`BUILDING_0`） |
| 種別 | 全滅 |
| 対象Lv（危険度） | 25 |
| 目標 | エリア内の全モンスターを撃破 |
| 前提クエスト | 31: 柳じじい |
| 報酬 | ★[ガラドリエルの玻璃瓶 / The Phial of Galadriel](Artifact-1-the-phial-of-galadriel) |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- ★[ガラドリエルの玻璃瓶 / The Phial of Galadriel](Artifact-1-the-phial-of-galadriel)

## クエストメッセージ / Messages

**依頼時**

> ダークエルフの王の小集団がこの街に小さな店を建てました。<br>私には商売敵は必要ありません。店の中の全員を殺して下さい。<br>報酬ははずみます。その店はこの建物の裏にあります。<br>たくさん護衛がいますから注意して下さい。

**達成（報酬）時**

> ありがとうございます！外にお礼が置いてあります。

**失敗時**

> このクエストはあなたの手におえなかったようですね。他のを試して下さい。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `y` | Y（Gray） | [閾に棲む者 / Dweller on the threshold](Monster-263-dweller-on-the-threshold) | 6 |
| `#` | #（Light Gray） | [スタンウォール / Stunwall](Monster-326-stunwall) | 6 |
| `h` | h（Dark Gray） | [ダークエルフ・ロード / Dark elven lord](Monster-348-dark-elven-lord) | 5 |
| `P` | P（Gray） | [ストーン・ジャイアント / Stone giant](Monster-321-stone-giant) | 4 |
| `g` | g（Gray） | [石ゴーレム / Stone golem](Monster-323-stone-golem) | 4 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-32.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXX
X       X
X h h h X
X       X
X h   h X
X       X
XP P g gX
XDDD%DDDX
X   %   X
Xy y%# #X
Xy y%# #X
Xy y%# #X
X   %   X
X   %   X
XDDD%DDDX
XP P%g gX
X       X
X       X
X  %%%  X
X   <   X
XXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `␣` | .（White） | 床 |
| `D` | +（Light Brown） | ドア |
| `%` | #（White） | 花崗岩の壁 |
| `<` | <（White） | 上り階段 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 08:50 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
