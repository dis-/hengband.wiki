# 宝物庫 / The Vault

固定クエスト「宝物庫」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "The Vault": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | テルモラ（`BUILDING_1`） |
| 種別 | アーティファクト発見 |
| 対象Lv（危険度） | 30 |
| 目標 | 候補アーティファクトから1つを発見（個別ページに一覧） |
| 前提クエスト | 3: ログルス使い |
| 報酬 | — |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

指定の **アーティファクトを発見** すると達成。

## 対象アーティファクト候補 / Target artifact candidates

このクエストは下記 **25 種** のうち、まだ生成されていない1つがランダムに対象アーティファクトとして選ばれる（`parse_qtw_QR`、`src/floor/fixed-map-generator.cpp`）。すべて生成済みの場合は「全滅」クエストに変化する。

| ID | アーティファクト |
| --- | --- |
| `88` | ★スモール・ソード『つらぬき丸』 / The Small Sword 'Sting' |
| `76` | ★グレート・ソード『グアサング』 / The Two-Handed Sword 'Gurthang' |
| `90` | ★混沌の王子マーリンのショート・ソード / The Short Sword of Merlin |
| `93` | ★更正せるセオデン王のビークド・アックス / The Beaked Axe of Theoden |
| `98` | ★ブロード・スピア『ロンギヌス』 / The Broad Spear of Destiny |
| `101` | ★不死ドゥリンのグレート・アックス / The Great Axe of Durin |
| `102` | ★旗手エオンウェのグレート・アックス / The Great Axe of Eonwe |
| `103` | ★石の手バリのバトル・アックス / The Battle Axe of Balli Stonehand |
| `105` | ★ドワーフのロッホアーバー・アックス / The Lochaber Axe of the Dwarves |
| `106` | ★ブロード・アックス『バルクケレド』 / The Broad Axe 'Barukkheled' |
| `110` | ★ロング・ソード『暁の剣』 / The Long Sword of the Dawn |
| `113` | ★ヘヴィ・フレイル『稲妻の拳』 / The Two-Handed Flail 'Thunderfist' |
| `114` | ★モーニング・スター『血流の刺』 / The Morning Star 'Bloodspike' |
| `116` | ★メイス『タラトル』 / The Mace 'Taratol' |
| `118` | ★クォータースタッフ『ナル=イ=バギル』 / The Quarterstaff 'Nar-i-vagil' |
| `119` | ★魔術師の杖『エリリル』 / The Wizardstaff 'Eriril' |
| `128` | ★カタナ『草薙之剣』 / The Katana 'Kusanagi-no-tsurugi' |
| `136` | ★ウォー・ハンマー『ミュルニール』 / The War Hammer 'Mjollnir' |
| `145` | ★ヌンチャク『龍争虎鬪』 / The Nunchaku of Xiaolong |
| `155` | ★至高神ファリスのロング・ソード / The Long Sword of Falis |
| `167` | ★ブロード・ソード『噛尾刀』 / The Broad Sword 'Tailbiter' |
| `208` | ★ウォー・ハンマー『イージス・ファング』 / The War Hammer 'Aegis Fang' |
| `213` | ★天性寺聖地蔵尊の六環錫杖 / The Jo Staff of The Bronze Octopus |
| `227` | ★ラジャタン『降妖宝杖』 / The Lajatang of Sha Wujing |
| `228` | ★殺人鬼エルミのハチェット / The Hatchet of Elmi the Murderer |

## クエストメッセージ / Messages

**依頼時**

> 街の外の蔵は小規模な要塞として使われていて、多くの貴重な品物が<br>蓄えられていました。しかし今ではモンスターどもに占拠されてしまっています。<br>まだ中にあるはずの伝説の武具を見つけ出し、我々の元に持ち帰って下さい！<br>武具を拾った時点でクエスト達成となるでしょう。しかし、どの部屋にあるか<br>分からないので、部屋を一つずつ見てまわって下さい。ここのモンスターは<br>手強く、また罠もしかけられています。くれぐれも注意して下さい。<br>町の外の蔵は小規模な要塞として使われていて、多くの貴重な品物が<br>蓄えられていました。しかし今ではモンスターどもに占拠されてしまっています。<br>多くの品物が失われましたが、せめて蔵だけでも取り返したいのです！<br>蔵を占拠するモンスターを全て打ち倒してください。

**達成（報酬）時**

> その武器はお持ち下さい。これからの冒険の助けになるでしょう。<br>蔵の物品はお礼にお持ちください。空いた蔵は演劇場にしようと思います。

**失敗時**

> あの武器を見つけられなかったのですか？おそらく、モンスターどもが持っていって<br>しまったんでしょうな。とても残念です。アレはこの街から悪を一掃する<br>のにとても役に立ったでしょうに。

## 出現モンスター / Monsters

| 記号 | 表示 | モンスター | 体数 |
| --- | --- | --- | --- |
| `4` | d（White） | [ホワイト・ドラゴン / Mature white dragon](Monster-549-mature-white-dragon) | 4 |
| `6` | d（Blue） | [ブルー・ドラゴン / Mature blue dragon](Monster-560-mature-blue-dragon) | 4 |
| `m` | $（Light Blue） | [ミスリルのクリーピングコイン / Creeping mithril coins](Monster-239-creeping-mithril-coins) | 3 |
| `w` | v（Blue） | [ウォーター・ボルテックス / Water vortex](Monster-355-water-vortex) | 3 |
| `3` | d（Red） | [レッド・ドラゴン / Mature red dragon](Monster-589-mature-red-dragon) | 3 |
| `5` | d（Dark Gray） | [ブラック・ドラゴン / Mature black dragon](Monster-592-mature-black-dragon) | 3 |
| `$` | $（Dark Gray） | [クリーピング・オブシディアン / Creeping obsidians](Monster-1378-creeping-obsidians) | 3 |
| `@` | ,（Light Red） | [絶叫おばけキノコ / Shrieker mushroom patch](Monster-40-shrieker-mushroom-patch) | 2 |
| `M` | ?（White） | [ミミック(巻物) / Scroll mimic](Monster-352-scroll-mimic) | 2 |
| `f` | v（Red） | [ファイア・ボルテックス / Fire vortex](Monster-354-fire-vortex) | 2 |
| `c` | v（Light Gray） | [コールド・ボルテックス / Cold vortex](Monster-358-cold-vortex) | 2 |
| `*` | \*（Light Blue） | [宙に浮かぶ宝珠 / Floating orb](Monster-912-floating-orb) | 2 |
| `o` | g（Dark Gray） | [オブシディアン・ゴーレム / Obsidian golem](Monster-1371-obsidian-golem) | 2 |
| `s` | g（Blue） | [サファイア・ゴーレム / Sapphire golem](Monster-1373-sapphire-golem) | 2 |
| `r` | g（Light Red） | [ルビー・ゴーレム / Ruby golem](Monster-1374-ruby-golem) | 2 |
| `g` | g（White） | [ダイヤモンド・ゴーレム / Diamond golem](Monster-1375-diamond-golem) | 2 |
| `v` | v（Dark Gray） | [シャドウ・ボルテックス / Shadow vortex](Monster-1377-shadow-vortex) | 2 |
| `d` | $（White） | [クリーピング・ダイヤモンド / Creeping diamonds](Monster-1384-creeping-diamonds) | 2 |
| `R` | #（Dark Gray） | [ローパー / Roper](Monster-426-roper) | 1 |
| `!` | ?（Red） | [ラアルの破壊集大成 / Raal's Tome of Destruction](Monster-557-raal-s-tome-of-destruction) | 1 |
| `G` | $（Red） | [クリーピング・ガーネット / Creeping garnets](Monster-1379-creeping-garnets) | 1 |
| `O` | $（Light Gray） | [クリーピング・オパール / Creeping opals](Monster-1380-creeping-opals) | 1 |
| `S` | $（Blue） | [クリーピング・サファイア / Creeping saphires](Monster-1382-creeping-saphires) | 1 |
| `1` | $（Red） | [クリーピング・ルビー / Creeping rubies](Monster-1383-creeping-rubies) | 1 |
| `u` | $（Red） | [クリーピング・ルビー / Creeping rubies](Monster-1383-creeping-rubies) | 1 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

<img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/quest-map-4.svg" alt="quest map">

<details><summary>ASCIIマップ</summary>

```
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXX.+b+a+b+..XXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXX.+b+b+b+..XXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXX$......5........XXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXX..v..........$..XXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXX........R.........XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXX..%.%.%8%8%.%.%.%.XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXX.....$8...8......5XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXX..5..8.....8...v..XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXX...8.......8....XXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXX..8..o....o.8...XXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXX...++++...XXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXDDXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX..XXXXXXXXXXXXXXXXXXXXXXXXX
XXXXX.....O..9.XXXXXXXXXX..XXXXXXXXXX7..6......XXXXX
XX...%..4...9%....XXXXXXX..XXXXXXX....7......%..S.XX
XX.d..%....9%...g.XXXXXXX..XXXXXXX.s...7....%.....XX
X+.....%..9%.c....+XXXXX++++XXXXX+....w.7..%......+X
Xb......%9%.......+D....+<.+....D+..m....7%......6aX
Xb......%9%.......+D....+<.+....D+..m....7%......6bX
Xa4.....M%........+D....+..+....D+.......%*.w.....bX
Xb4.....M%........+D....+..+....D+.......%*.w.....bX
X+......%9%.......+XXXXX++++XXXXX+......%7........+X
XX.c...%..9%....g.XXXXXXX..XXXXXXX.s...%7.........XX
XX....%....9%.d...XXXXXXX..XXXXXXX....%7...m......XX
XXXXX..4....9..XXXXXXXXXX..XXXXXXXXXX.7......6.XXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX..XXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXDDXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXX^..+++^^^@XXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXX^1^^......f^^.G.XXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXX^^%^.r...^^r....XXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXX^^!%....^^....%.3.XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXX^%%%%%^^......%...XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXX^^.%@^......%%%%%.XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXX.3.%..........%...XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXX.............%..XXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXX...f...3...u....XXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXX.+b+b+a+..XXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXX.+b+b+b+..XXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

</details>

**地形の凡例**

| 記号 | 表示 | 地形 / 内容 |
| --- | --- | --- |
| `X` | #（Light Brown） | 永久岩の壁 |
| `.` | .（White） | 床 |
| `+` | ^（Orange） | 奇妙なルーン |
| `b` | .（White） | 床 |
| `a` | .（White） | 床 |
| `%` | #（White） | 花崗岩の壁 |
| `8` | ^（Gray） | 落とし穴 |
| `D` | +（Light Brown） | ドア |
| `9` | ^（White） | トラップ・ドア |
| `7` | ^（Blue） | ピラニア・トラップ |
| `<` | <（White） | 上り階段 |
| `^` | ^（Light Red） | 警報装置 |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:01 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
