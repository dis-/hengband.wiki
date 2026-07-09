# 盗賊の隠れ家 / Thieves Hideout

固定クエスト「盗賊の隠れ家」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Thieves Hideout": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | 辺境の町（アウトポスト）（`BUILDING_1`） |
| 種別 | 全滅 |
| 対象Lv（危険度） | 5 |
| 目標 | エリア内の全モンスターを撃破 |
| 前提クエスト | — |
| 報酬 | ロング・ソード / Long Sword／職業別 6種（下記・個別ページに全列挙） |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。**職業により異なるため全職業分を列挙**（`$CLASS` 条件つき報酬タイル由来）。

| 対象職業 | 報酬 |
| --- | --- |
| 魔獣使い・騎兵 | ブロード・スピア / Broad Spear |
| 修行僧・練気術師 | ガントレット / Set of Gauntlets |
| プリースト | ウォー・ハンマー / War Hammer |
| アーチャー | ショート・ボウ / Short Bow |
| 鍛冶師 | ブロード・アックス / Broad Axe |
| 忍者 | ダガー / Dagger |
| 上記以外の職業（既定） | ロング・ソード / Long Sword |

## クエストメッセージ / Messages

**依頼時**

> 強盗たちが街の人々を襲っています！彼らは城壁の外の小さな<br>塚に住んでいて、街道を行く人々を襲うのです。あげくの果てに<br>は街に潜んで金品を強奪しています。どうか彼らの隠れ家<br>に行って悪党どもを倒して来て下さい。

**達成（報酬）時**

> 盗賊どもを退治して下さって有難うございます！<br>ささやかなお礼を外に用意しておきました。

**失敗時**

> この仕事はあなたには難しかったようですね。他の冒険者を雇って<br>残りの盗賊を退治しますから、もういいですよ。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `a` | p（Dark Gray） | [見習盗賊 / Novice rogue](Monster-44-novice-rogue) | 2 |
| `b` | p（Dark Gray） | [追い剥ぎ / Bandit](Monster-150-bandit) | 2 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-1.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXX
X....a....X..TX
X.........D...X
X.........Xb..X
XXXXX.....XXXXX
XT..D........aX
X.b.X.........X
XXXXX.........X
X<..D.........X
XXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `.` | .（White） | 床 |
| `T` | .（White） | 床 |
| `D` | +（Light Brown） | ドア |
| `<` | <（White） | 上り階段 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
