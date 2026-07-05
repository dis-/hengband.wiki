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
| 報酬 | 経験の薬 |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアから **脱出（下り階段に到達）** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- 経験の薬

## クエストメッセージ / Messages

**依頼時**

> 最近湖の近くに洞窟の入口が現れました。どうか中を調べて何があるか見て<br>きて下さい。ただし、洞窟の入口はあまり安定してないようなので<br>気をつけて下さい！

**達成（報酬）時**

> 人々が洞窟に間違って入らないようにトンネルを閉鎖しておきました。<br>どうぞ外にある我々からの贈物を受けとって下さい。

**失敗時**

> この仕事はあなたには難しかったようですね。

## 出現モンスター / Monsters

| 記号 | モンスター | 体数 |
| --- | --- | --- |
| `n` | [深い水たまり / Deep puddle](Monster-944-deep-puddle) | 8 |
| `h` | [巨大イカ / Giant squid](Monster-482-giant-squid) | 7 |
| `m` | [絶叫おばけキノコ / Shrieker mushroom patch](Monster-40-shrieker-mushroom-patch) | 6 |
| `k` | [タツノオトシゴ / Seahorse](Monster-443-seahorse) | 5 |
| `s` | [セイレーン / Siren](Monster-1272-siren) | 5 |
| `l` | [メカジキ / Swordfish](Monster-88-swordfish) | 2 |
| `f` | [大白鮫 / Great white shark](Monster-386-great-white-shark) | 2 |
| `g` | [吸血イクシツザチトル / Vampiric ixitxachitl](Monster-406-vampiric-ixitxachitl) | 2 |
| `a` | [カツオノエボシ / Portuguese man-o-war](Monster-160-portuguese-man-o-war) | 1 |
| `b` | [イクシツザチトル / Ixitxachitl](Monster-220-ixitxachitl) | 1 |
| `d` | [シュモクザメ / Hammerhead](Monster-292-hammerhead) | 1 |
| `i` | [レッサー・クラーケン / Lesser kraken](Monster-740-lesser-kraken) | 1 |
| `j` | [グレーター・クラーケン / Greater kraken](Monster-775-greater-kraken) | 1 |
| `o` | [クラーケンの子 / Small kraken](Monster-903-small-kraken) | 1 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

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

**地形の凡例**

| 記号 | 地形 / 内容 |
| --- | --- |
| `X` | 永久岩の壁 |
| `~` | 深い水 |
| `#` | 溶岩の鉱脈 |
| `O` | 深い水（ランダムアイテム） |
| `<` | クエスト出口 |
| `.` | 浅い水の流れ |
| `%` | 岩石 |
| `-` | 浅い水の流れ |
| `E` | 深い水 ＋ カオス・ブレード |
| `C` | 深い水 ＋ セスタス |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-05 07:14 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
