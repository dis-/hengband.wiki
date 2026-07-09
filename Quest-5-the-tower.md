# 塔 / The Tower

固定クエスト「塔」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "The Tower": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | テルモラ（`BUILDING_1`） |
| 種別 | 塔 |
| 対象Lv（危険度） | 40 |
| 目標 | 全エリアの全モンスターを撃破 |
| 前提クエスト | 4: 宝物庫 |
| 報酬 | 耐毒の指輪 / Ring of Poison Resistance／職業別 1種（下記・個別ページに全列挙） |
| フラグ | PRESET / TOWER |

## 達成条件 / Objective

**塔の全フロアの全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。**職業により異なるため全職業分を列挙**（`$CLASS` 条件つき報酬タイル由来）。

| 対象職業 | 報酬 |
| --- | --- |
| パラディン（領域: Death） | 耐毒の指輪 / Ring of Poison Resistance |
| 上記以外の職業（既定） | 耐毒の指輪 / Ring of Poison Resistance |

## クエストメッセージ / Messages

**依頼時**

> 街の外にある塔はかつて街の守備に使われていました。<br>今ではたくさんのモンスターが住み付いているようです。<br>どうかモンスターどもを一掃して塔を取り戻してください！

**達成（報酬）時**

> 塔の怪物を一掃して下さって有難うございます。この街の司書のアスティヌス、<br>武器匠の水庵、モンスター仙人のロリエンに話を付けておいたので、<br>今後これらの店では格安でサービスを受けられるでしょう。<br>加えて、ささやかなお礼を外に用意しておきました。

**失敗時**

> この仕事はあなたには難しかったようですね。他の冒険者を雇って<br>残りのモンスターを退治しますから、もういいですよ。

## 出現モンスター（塔 全3フロア合算） / Monsters

各フロアの内訳と合計。

| 表示 | モンスター | 塔1F | 塔2F | 塔3F | 合計 |
| --- | --- | --- | --- | --- | --- |
| ,（Light Red） | [絶叫おばけキノコ / Shrieker mushroom patch](Monster-40-shrieker-mushroom-patch) | 2 | 3 | 5 | 10 |
| d（Green） | [グリーン・ドラゴン / Mature green dragon](Monster-561-mature-green-dragon) | 0 | 3 | 4 | 7 |
| #（Yellow） | [有毒ガス / Noxious fume](Monster-884-noxious-fume) | 2 | 2 | 2 | 6 |
| d（Green） | [ヤング・グリーン・ドラゴン / Young green dragon](Monster-461-young-green-dragon) | 3 | 0 | 0 | 3 |
| D（Light Green） | [古代グリーン・ドラゴン / Ancient green dragon](Monster-618-ancient-green-dragon) | 0 | 0 | 1 | 1 |

## 地形・マップ（塔 全3フロア） / Map

塔は複数フロアが連続する。下は全フロアのマップを下層→上層の順に横並びで表示（このページは **塔 1F**）。各フロアの全モンスターを撃破すると次フロアへ進む。

| 塔 1F（現在） | 塔 2F | 塔 3F |
| --- | --- | --- |
| <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-5.svg" alt="tower 1F"> | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-6.svg" alt="tower 2F"> | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-7.svg" alt="tower 3F"> |

<details><summary>ASCIIマップ（塔 1F）</summary>

```
XXXXXXXXXXX
X>.....d..X
XXXXXXXXX@X
X.....d.X.X
X.XXXXX.X.X
XdX<XXX.X#X
X.X.....X.X
X.XXXXXXX.X
X..#....@.X
XXXXXXXXXXX
```

</details>

**地形の凡例（塔 1F）**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `>` | >（Red） | クエスト下り階段 |
| `.` | .（White） | 床 |
| `<` | <（Red） | クエスト上がり階段 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
