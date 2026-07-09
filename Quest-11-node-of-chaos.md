# カオスの特異点 / Node of Chaos

固定クエスト「カオスの特異点」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "Node of Chaos": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | ズル（`BUILDING_14`） |
| 種別 | 全滅 |
| 対象Lv（危険度） | 65 |
| 目標 | エリア内の全モンスターを撃破 |
| 前提クエスト | — |
| 報酬 | [ハルマゲドン大全] / [Armageddon Tome] |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- [ハルマゲドン大全] / [Armageddon Tome]

## クエストメッセージ / Messages

**依頼時**

> カオス魔法の賢者たちが、近くの火山にカオスエネルギーの特異点の存在を確認<br>した。我々カオス魔法の塔がその魔力の所有権を得られるように、おまえは<br>その特異点の場所を見つけてそこに巣食うモンスターを片づけてくるのだ。

**達成（報酬）時**

> よくやった。強力な魔法書を外に置いておいた。

**失敗時**

> 立ち去れ、無能な馬鹿者め！魔法の特異点の次元エネルギーは<br>消え去って永遠に失われたのだぞ！お前はせっかくのチャンスを<br>棒にふったのだ。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `a` | e（Brown） | [混沌の落とし子 / Chaos spawn](Monster-574-chaos-spawn) | 39 |
| `c` | E（Red） | [火のエレメンタル / Fire elemental](Monster-510-fire-elemental) | 24 |
| `b` | C（Red） | [ジュリアンのヘルハウンド / Hell hound of Julian](Monster-829-hell-hound-of-julian) | 16 |
| `d` | E（Orange） | [マグマのエレメンタル / Magma elemental](Monster-584-magma-elemental) | 13 |
| `e` | D（Red） | [グレート・ヘル・ワイアーム / Great Hell Wyrm](Monster-1193-great-hell-wyrm) | 5 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-11.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh
hhllllliiiiiillllliiiiiiillllhh
hllliiiciiiiiillliiiiiciiilillh
hliiiicdciiiiiiiiiiiicdciiiiilh
h.iiihhhhhhhhhccchhhhhhhhhiii.h
h..ihhhhhhhhhcdddchhhhhhhhhi..h
h..ihhh...aaaacccaaaa...hhhi..h
h..ihh....aaaabbbaaaa....hhi..h
h..ihh...hhhhhhhhhhhhh...hhi..h
h..ihh..hh...........hh..hhi..h
h..ihh..h.....cdc.....h..hhi..h
h..ihh..hb...cdedc...bh..hhi..h
h..ihh..bbb.cdeeedc.bbb..hhi..h
h..ihh..hb...cdedc...bh..hhi..h
h..ihh..h.....cdc.....h..hhi..h
h..ihh..hh...........hh..hhi..h
h..ihhh..hhh.......hhh..hhhi..h
h..ihhh..aaaaaaaaaaaaa..hhhi..h
h..ihhhh.aaaaabbbaaaaa.hhhhi..h
h..ihhhhhhhhhhhhhhhhhhhhhhhi..h
h..iihhhhhhhhhhhhhhhhhhhhhii..h
h...iiiiiiiiiiiiiiiiiiiiiii...h
h.....iiiiiiiiiiiiiiiiiii.....h
h<...........................hh
hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `h` | ^（Orange） | 山脈(壁) |
| `l` | ~（Red） | 深い溶岩溜り |
| `i` | ~（Orange） | 浅い溶岩の流れ |
| `.` | .（White） | 床 |
| `<` | <（White） | 上り階段 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
