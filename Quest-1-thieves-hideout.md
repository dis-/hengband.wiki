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
| 報酬 | ロング・ソード（ほか職業別あり） |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## クエストメッセージ / Messages

**依頼時**

> 強盗たちが街の人々を襲っています！彼らは城壁の外の小さな<br>塚に住んでいて、街道を行く人々を襲うのです。あげくの果てに<br>は街に潜んで金品を強奪しています。どうか彼らの隠れ家<br>に行って悪党どもを倒して来て下さい。

**達成（報酬）時**

> 盗賊どもを退治して下さって有難うございます！<br>ささやかなお礼を外に用意しておきました。

**失敗時**

> この仕事はあなたには難しかったようですね。他の冒険者を雇って<br>残りの盗賊を退治しますから、もういいですよ。

## 出現モンスター / Monsters

| 記号 | モンスター | 体数 |
| --- | --- | --- |
| `a` | [見習盗賊 / Novice rogue](Monster-44-novice-rogue) | 2 |
| `b` | [追い剥ぎ / Bandit](Monster-150-bandit) | 2 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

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

**地形の凡例**

| 記号 | 地形 / 内容 |
| --- | --- |
| `X` | 永久岩の壁 |
| `.` | 床 |
| `T` | 床 |
| `D` | ドア |
| `<` | 上り階段 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-05 02:28 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
