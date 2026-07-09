# 柳じじい / Old Man Willow Quest

固定クエスト「柳じじい」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Old Man Willow Quest": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | 辺境の町（アウトポスト）（`BUILDING_0`） |
| 種別 | 全滅 |
| 対象Lv（危険度） | 22 |
| 目標 | エリア内の全モンスターを撃破 |
| 前提クエスト | 34: もの言えぬ証人 |
| 報酬 | 耐混乱の指輪 / Ring of Confusion Resistance |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- 耐混乱の指輪 / Ring of Confusion Resistance

## クエストメッセージ / Messages

**依頼時**

> 『柳じじい』の行動は最近度が過ぎます！彼は森の一部を支配し、<br>人間に敵対するようし向けました。柳じじいの森に行って全ての<br>怪物を殺して下さい。充分な報酬を差し上げます。<br>クエストは街の東の平地にあります。

**達成（報酬）時**

> ありがとうございます！外にお礼が置いてあります。

**失敗時**

> このクエストはあなたの手におえなかったようですね。他のを試して下さい。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `H` | #（Green） | [フオルン / Huorn](Monster-329-huorn) | 8 |
| `r` | r（White） | [ヴォーパル・バニー / Vorpal bunny](Monster-205-vorpal-bunny) | 6 |
| `Y` | Y（Light Gray） | [サスカッチ / Sasquatch](Monster-343-sasquatch) | 6 |
| `f` | f（Yellow） | [サーベル・タイガー / Sabre-tooth tiger](Monster-339-sabre-tooth-tiger) | 2 |
| `M` | #（Gray） | [『柳じじい』 / Old Man Willow](Monster-206-old-man-willow) | 1 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-31.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XTTTTTTTTTTTTTTTT             X
XT         Y  TTT TTHTTTTTTTT X
XT H    H     TTTY        r T X
XT            TTTTTTTTTTTTT T X
XT     M    H TTT       r T T X
XT  H    H    TTT TTTTTTT T T X
XT            TTT     r T T T X
XT Y    Y  Y  HTTTTTTTT T T T X
XT    Y               T T T T X
XTTTTTTTTTTTTTTTTTTTT T T T T X
XTTTTTTTTTTTTTTTTTTTT   T   T X
XTTTTTTTTTTTTTTTTTTTTTTTTTTTT X
Xr                          f X
XrTTTTTTTTTTTTTTTTTTTTTTTTTTTTX
Xr                       f    X
XTTHTTTTTTTTTTTTTTTTTTTTTTTTT X
X                             X
X<TTTTTTTTTTTTTTTTTTTTTTTTTTTTX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `T` | #（Light Green） | 木 |
| `␣` | .（White） | 床 |
| `<` | <（White） | 上り階段 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
