# もの言えぬ証人 / Dump Witness

固定クエスト「もの言えぬ証人」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Dump Witness": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | 辺境の町（アウトポスト）（`BUILDING_0`） |
| 種別 | 全滅 |
| 対象Lv（危険度） | 5 |
| 目標 | エリア内の全モンスターを撃破 |
| 前提クエスト | — |
| 報酬 | 警告の指輪 / Ring of Warning |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- 警告の指輪 / Ring of Warning

## クエストメッセージ / Messages

**依頼時**

> この建物の裏の一軒家で冒険者が不審な死に方をしているとの報告がありました。<br>窓にも扉にも鍵がかかっており、殺戮者はまだ内部に潜んでいると思われます。<br>どうかあの家に潜む脅威を排除して下さい。<br>中の物はガラクタばかりのはずですが、必要なら持っていって下さって構いません。

**達成（報酬）時**

> 怪物どもを退治して下さって有難うございます！<br>ささやかなお礼を外に用意しておきました。

**失敗時**

> この仕事はあなたには難しかったようですね。他の冒険者を雇って<br>残りの怪物を退治しますから、もういいですよ。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `|` | \|（Light Gray） | [デスソード / Death sword](Monster-107-death-sword) | 2 |
| `I` | I（Yellow） | [殺人蜂 / Killer bee](Monster-174-killer-bee) | 1 |
| `(` | (（Green） | [クローカー / Cloaker](Monster-243-cloaker) | 1 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-34.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXXXXXXXXX
X...................<X
X...........X++++++X.X
X...........XI~~~~~X.X
X.XXXX++++XXXX4444XX.X
X.X    %           X.X
X.+   3 3     %    +.X
X.+ 3         3(   +.X
X.X  XXDXXXXX % %  +.X
X.X  X %2~X|D    3 +5X
X.X  XXDX&X~2      X6X
X.1  X??X|X~D%!!   X7X
XXXXXXXXXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `.` | .（White） | 床 |
| `<` | <（White） | 上り階段 |
| `+` | +（White） | くさびが打たれたガラスのドア |
| `~` | .（White） | 床 ＋ あばかれた箱 |
| `4` | +（White） | 鍵のかかったガラスのドア |
| `␣` | .（White） | 床 |
| `%` | .（White） | 床 ＋ 人間の骨 |
| `3` | .（White） | 床 ＋ 酔っ払い |
| `D` | +（Light Brown） | ドア |
| `2` | '（Light Brown） | 開いたドア |
| `5` | .（White） | 床 ＋ 油つぼ |
| `&` | .（White） | 床 ＋ 小さな木の箱 |
| `6` | .（White） | 床 ＋ 真鍮のランタン |
| `1` | +（Light Brown） | 鍵のかかったドア |
| `?` | .（White） | 床 ＋ テレポート |
| `!` | .（White） | 床 ＋ 致命傷の治癒 |
| `7` | .（White） | 床 ＋ 金塊 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
