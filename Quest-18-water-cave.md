# 湖の洞窟 / Water Cave

固定クエスト「湖の洞窟」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Water Cave": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | 辺境の町（アウトポスト）（`BUILDING_1`） |
| 種別 | 脱出 |
| 対象Lv（危険度） | 35 |
| 目標 | フロアから脱出 |
| 前提クエスト | 1: 盗賊の隠れ家 |
| 報酬 | 経験の薬 / Potion of Experience |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアから **脱出（下り階段に到達）** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- 経験の薬 / Potion of Experience

## クエストメッセージ / Messages

**依頼時**

> 最近湖の近くに洞窟の入口が現れました。どうか中を調べて何があるか見て<br>きて下さい。ただし、洞窟の入口はあまり安定してないようなので<br>気をつけて下さい！

**達成（報酬）時**

> 人々が洞窟に間違って入らないようにトンネルを閉鎖しておきました。<br>どうぞ外にある我々からの贈物を受けとって下さい。

**失敗時**

> この仕事はあなたには難しかったようですね。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `n` | ~（Blue） | [深い水たまり / Deep puddle](Monster-944-deep-puddle) | 8 |
| `h` | l（Green） | [巨大イカ / Giant squid](Monster-482-giant-squid) | 7 |
| `m` | ,（Light Red） | [絶叫おばけキノコ / Shrieker mushroom patch](Monster-40-shrieker-mushroom-patch) | 6 |
| `k` | l（Orange） | [タツノオトシゴ / Seahorse](Monster-443-seahorse) | 5 |
| `s` | l（Yellow） | [セイレーン / Siren](Monster-1272-siren) | 5 |
| `l` | l（Light Gray） | [メカジキ / Swordfish](Monster-88-swordfish) | 2 |
| `f` | l（White） | [大白鮫 / Great white shark](Monster-386-great-white-shark) | 2 |
| `g` | l（Dark Gray） | [吸血イクシツザチトル / Vampiric ixitxachitl](Monster-406-vampiric-ixitxachitl) | 2 |
| `a` | j（Violet） | [カツオノエボシ / Portuguese man-o-war](Monster-160-portuguese-man-o-war) | 1 |
| `b` | l（Gray） | [イクシツザチトル / Ixitxachitl](Monster-220-ixitxachitl) | 1 |
| `d` | l（Blue） | [シュモクザメ / Hammerhead](Monster-292-hammerhead) | 1 |
| `i` | l（Light Green） | [レッサー・クラーケン / Lesser kraken](Monster-740-lesser-kraken) | 1 |
| `j` | l（Light Green） | [グレーター・クラーケン / Greater kraken](Monster-775-greater-kraken) | 1 |
| `o` | l（Green） | [クラーケンの子 / Small kraken](Monster-903-small-kraken) | 1 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-18.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XX~~h~X#o~~XOX~~~hX~XX<k~~XX
X~XXXX~~X#X~XkXXX~~X~XXXXX~X
XX~hX~~X~~~.XXXXnXX#.#~Xh~XX
X~XX#~~~..~~~~~~.~f.~~~XXX~X
X~X~~a~%~.~..XX.~~.~~~g~~#.X
X~XX~~~~.~.~X-sX~.~~#~~~X.~X
X~#.f~~~~.~.X--X.~~~~~~~.X~X
Xn~~.XXXXX.X----XXXXXXX.X~nX
XX~~Xs------%mm%------s%~~XX
XXX~#X------mllm------X.#XXX
XnX~~~XX----%mm%----XX~~.XnX
X~~#~d~.XX-------X~...~~#.XX
X~#~~~..~XX---X---X...#~~X.X
X~XX~.~.X---XX-----X~~..X~kX
X~Xb.~~X--XX~~XX--sX~~g~.X~X
X~XX#~~XsX~~..~~XXX.~~~~XX~X
XX~hX~n.%.~~XXX#X~~~.X~Xh~XX
X~XXXXX~XXXXXXEn#X~~~#XXXX~X
XX~OOkX~~k~~#CXjXnXh#XiOO#XX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `~` | ~（Blue） | 深い水 |
| `#` | %（Gray） | 溶岩の鉱脈 |
| `O` | ~（Blue） | 深い水（ランダムアイテム） |
| `<` | <（Yellow） | クエスト出口 |
| `.` | ~（Light Blue） | 浅い水の流れ |
| `%` | :（White） | 岩石 |
| `-` | ~（Light Blue） | 浅い水の流れ |
| `E` | ~（Blue） | 深い水 ＋ カオス・ブレード |
| `C` | ~（Blue） | 深い水 ＋ セスタス |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
