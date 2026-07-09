# ログルス使い / Logrus Master

固定クエスト「ログルス使い」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Logrus Master": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | テルモラ（`BUILDING_1`） |
| 種別 | 特定ユニーク撃破 |
| 対象Lv（危険度） | 25 |
| 目標 | [ログルス使い / Logrus master](Monster-498-logrus-master) |
| 前提クエスト | 2: 下水道 |
| 報酬 | スピードの杖 / Staff of Speed |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

目標モンスターを **1 体撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- スピードの杖 / Staff of Speed

## クエストメッセージ / Messages

**依頼時**

> 最近、街の家の一軒を怪しいよそ者が買い取りました。それ以来<br>怪しげな事件が頻繁に起こるようになりました。<br>動物は死に、人々は病気になり、この街では悪いことばかり起こっています。<br>どうやらカオスの力をもてあそんでいる人間がいるようです。私はこの原因が<br>街の北西の家に住んでいるよそ者だという証拠を持っています。<br>どうかあのログルス使いを追い出して下さい。

**達成（報酬）時**

> また我々を窮地から救って下さい有難うございます。<br>どうか外にあるお礼を受けとって下さい。

**失敗時**

> あなたをかいかぶっていたようですな。しかし私の友人である司書の<br>アスティヌスから聞いた話では、あのログルス使いは街を去ったようです。<br>彼が二度と戻ってこないことを願いましょう。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `a` | p（Violet） | [ログルス使い / Logrus master](Monster-498-logrus-master) | 1 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-3.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXX
X........O.O..X
X.........a...X
X........O.O..X
X....XXXXXXXXXX
X.............X
X.............X
X.............X
X<............X
XXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `.` | .（White） | 床 |
| `O` | .（White） | 床（ランダムアイテム） |
| `<` | <（White） | 上り階段 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
