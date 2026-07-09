# アリーナ（テルモラ闘技場） / Telmora Arena

テルモラの施設「闘技場」は、固定順の相手と1対1で戦い、勝利ごとに報酬を受け取る施設です。町定義では `lib/edit/towns/02_Telmora.txt` の `B:2` に配置され、対戦相手と報酬は `src/market/arena-entry.cpp` の `ARENA_ENTRIES` に定義されています。

## 施設

| 場所 | 施設 | 主人 | 行動 |
| --- | --- | --- | --- |
| テルモラ / Telmora | 闘技場 / Arena | ひでし / Hideshi | 闘技場に入る / Enter in arena |

## 対戦順と報酬

| 戦 / Fight | 相手 / Opponent | Lv | 報酬 / Reward |
| --- | --- | --- | --- |
| 1 | [イークの大統領『ノボータ・ケシータ』 / Noborta Kesyta, the Yeek President](Monster-1059-noborta-kesyta-the-yeek-president) | 0 | 装飾のアミュレット / Amulet of Adornment |
| 2 | [『森トロル』 / Mori Troll](Monster-1060-mori-troll) | 0 | 高級ワイン / Pint of Fine Wine |
| 3 | [インプ / Imp](Monster-296-imp) | 17 | スピードの薬 / Potion of Speed |
| 4 | [『らいおんはーと』 / Lion Heart](Monster-19-lion-heart) | 0 | トラップ感知のロッド / Rod of Trap Location |
| 5 | [マスター・イーク / Master yeek](Monster-224-master-yeek) | 12 | 癒しの薬 / Potion of Curing |
| 6 | [サーベル・タイガー / Sabre-tooth tiger](Monster-339-sabre-tooth-tiger) | 20 | 岩石溶解の魔法棒 / Wand of Stone to Mud |
| 7 | [リザードキング / Lizard king](Monster-332-lizard-king) | 20 | テレポート・アウェイの魔法棒 / Wand of Teleport Other |
| 8 | [ワイバーン / Wyvern](Monster-334-wyvern) | 22 | 体力回復の薬 / Potion of Healing |
| 9 | [アーチ=ヴァイル / Arch-vile](Monster-357-arch-vile) | 21 | 耐性の薬 / Potion of Resistance |
| 10 | [エルフ・ロード / Elf lord](Monster-900-elf-lord) | 25 | 啓蒙の薬 / Potion of Enlightenment |
| 11 | [食屍鬼の王 / Ghoulking](Monster-483-ghoulking) | 32 | 全復活のキノコ / Mushroom of Restoring |
| 12 | [コルブラン / Colbran](Monster-435-colbran) | 27 | 電撃の指輪 / Ring of Lightning |
| 13 | [バイクロプス / Biclops](Monster-490-biclops) | 36 | アシッド・ボールの魔法棒 / Wand of Acid Balls |
| 14 | [達人超能力者 / Master mindcrafter](Monster-1056-master-mindcrafter) | 40 | 自己分析の薬 / Potion of Self Knowledge |
| 15 | [放浪者『グルー』 / Groo the Wanderer](Monster-1062-groo-the-wanderer) | 33 | 獲得の巻物 / Scroll of Acquirement |
| 16 | [ラアルの破壊集大成 / Raal's Tome of Destruction](Monster-557-raal-s-tome-of-destruction) | 36 | \*破壊\*の巻物 / Scroll of \*Destruction\* |
| 17 | [ドリードマスター / Dreadmaster](Monster-690-dreadmaster) | 44 | 衰弱の魔法棒 / Wand of Hypodynamia |
| 18 | [超エリート・パラディン / Ultra-elite paladin](Monster-699-ultra-elite-paladin) | 45 | 邪悪存在退散の杖 / Staff of Dispel Evil |
| 19 | [『恐竜バーニーちゃん』 / Barney the Dinosaur](Monster-1061-barney-the-dinosaur) | 29 | 耐カオスの指輪 / Ring of Chaos Resistance |
| 20 | [トロルの王 / Troll king](Monster-894-troll-king) | 40 | 周辺抹殺の巻物 / Scroll of Mass Genocide |
| 21 | [地獄の男爵 / Baron of hell](Monster-609-baron-of-hell) | 38 | 守りのルーンの巻物 / Scroll of Rune of Protection |
| 22 | [堕天使 / Fallen angel](Monster-652-fallen-angel) | 41 | 増強の薬 / Potion of Augmentation |
| 23 | [古代クリスタル・ドラゴン / Ancient Crystal Dragon](Monster-646-ancient-crystal-dragon) | 41 | ドラゴンの火炎の魔法棒 / Wand of Dragon's Flame |
| 24 | [ブロンズ・リッチ / Bronze lich](Monster-1180-bronze-lich) | 47 | \*破壊\*の杖 / Staff of \*Destruction\* |
| 25 | [ドローレム / Drolem](Monster-691-drolem) | 44 | \*体力回復\*の薬 / Potion of \*Healing\* |
| 26 | [グレーター・タイタン / Greater titan](Monster-1187-greater-titan) | 52 | 消滅の魔法棒 / Wand of Annihilation |
| 27 | [グレーター・バルログ / Greater Balrog](Monster-720-greater-balrog) | 50 | 経験の薬 / Potion of Experience |
| 28 | [エルダー・バンパイア / Elder vampire](Monster-1058-elder-vampire) | 54 | 能力維持の指輪 / Ring of Sustaining |
| 29 | [ナイトウォーカー / Nightwalker](Monster-768-nightwalker) | 59 | 衝撃の魔法棒 / Wand of Striking |
| 30 | [幽体ティラノサウルス / Spectral tyrannosaurus](Monster-705-spectral-tyrannosaurus) | 46 | \*獲得\*の巻物 / Scroll of \*Acquirement\* |
| 31 | [修験道免許皆伝者 / Grand master mystic](Monster-1178-grand-master-mystic) | 64 | 鑑定のロッド / Rod of Perception |
| 32 | [混沌の王族 / Lord of Chaos](Monster-737-lord-of-chaos) | 60 | 生命の薬 / Potion of Life |
| 33 | [シャドウ・ロード / Shadowlord](Monster-774-shadowlord) | 62 | \*啓蒙\*の薬 / Potion of \*Enlightenment\* |
| 34 | [究極ビホルダー / Ultimate beholder](Monster-1185-ultimate-beholder) | 73 | 反射のアミュレット / Amulet of Reflection |
| 35 | [ジャバーウォック / Jabberwock](Monster-778-jabberwock) | 65 | 体力回復のロッド / Rod of Healing |
| 36 | [超人ロックのクローン / Clone of Locke the Superman](Monster-930-clone-of-locke-the-superman) | 65 | 分解の魔法棒 / Wand of Disintegrate |
| 37 | [時空ワイアーム / Great Wyrm of Space-Time](Monster-1064-great-wyrm-of-space-time) | 72 | 全復活のロッド / Rod of Restoration |
| 38 | [シャンブラー / Shambler](Monster-786-shambler) | 67 | \*獲得\*の巻物 / Scroll of \*Acquirement\* |
| 39 | [黒き掠奪者 / Black reaver](Monster-798-black-reaver) | 71 | 王者の加護の指輪 / Ring of Lordly Protection |
| 40 | [鳳凰 / Fenghuang](Monster-988-fenghuang) | 76 | 賢者の杖 / Staff of the Magi |
| 41 | [パワー・ワイアーム / Great Wyrm of Power](Monster-847-great-wyrm-of-power) | 90 | アーティファクト生成の巻物 / Scroll of Artifact Creation |
| 真の最終戦 | 優勝セレモニー / Victory ceremony |  | - |
| 真の最終戦 | [はぐれメタル / Metal Babble](Monster-871-metal-babble) | 80 | アーティファクト生成の巻物 / Scroll of Artifact Creation |

## ルールと処理

- 通常の最大勝利数は `get_max_entries() = ARENA_ENTRIES.length - 2` です。通常優勝後、さらに追加戦があります。
- 闘技場内では `inside_arena` が立ち、読書・杖・魔法棒・ロッド・一部薬など、魔法的な行動は `cmd_limit_arena()` により制限されます。
- モンスター撃破時は `on_defeat_arena_monster()` が進行を更新し、報酬は現在の `ARENA_ENTRIES` の `BaseitemKey` から渡されます。
- 闘技場内の撃破では通常のモンスタードロップは抑制されます。
- キャラクターダンプには勝利数、チャンピオン、真のチャンピオン、敗北相手が記録されます。

## 関連ページ

- [スコアの算出方法](Score)
- [ゲームオプション](GameOptions)
- [モンスター一覧](Monsters)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/towns/02_Telmora.txt`, `src/market/arena-entry.cpp`, `src/market/arena.cpp`, `src/action/action-limited.cpp`, `src/monster-floor/monster-death.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 06:08 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
