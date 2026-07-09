# クエスト / Quests

変愚蛮怒のクエスト（`lib/edit/quests/*.txt` の定義）を、**受注箇所（町）・受注順・発生条件** が分かる形で整理します。最終目標は **混沌のサーペント（100階）** の討伐で、その手前で **オベロン（99階）** を倒す必要があります。

All quests defined in `lib/edit/quests/*.txt`, organised by where/when they are offered; cross-referenced to monster / dungeon / artifact data.

[🏠 ホーム / Home](Home)

## 受注の仕組み / How quests are taken

- **受注箇所**: 街の依頼建物に入ると、その建物が担当する未受注クエストを1件だけ提示する（`castle_quest`、`src/market/building-quest.cpp`）。受けると状態が受託（TAKEN）になる。**辺境の町・モリバント・ズルには受注建物が複数あり、建物ごとに別々のクエスト連鎖を持つ**（下表では受注箇所①②…に分けて表示）。
- **受注順**: 各受注建物は **前のクエストを達成（報酬受取）すると次のクエストを提示** する連鎖形式。下表の「前提」がその直前のクエスト。深い町は荒野を旅して到達する必要がある。
- **報酬**: クエスト達成後、依頼建物の前に報酬アイテムが出現する。下表の「報酬」は達成時ブロックの床タイル（`object`＝ベースアイテム / `artifact`＝固定アーティファクト、★印）から取得。**職業により異なる場合は各クエストの個別ページで全職業分を列挙**（例: 古い城は17通り）。
- **クエスト入口**: 受託すると、その町にクエスト入口（`QUEST_ENTER`）が出現し、そこから専用フロアへ入る。ワーグ（No.14）だけは入口が **イークの洞穴** にある。
- **ダンジョンの守護者**: オベロン（99階）とサーペント（100階）はゲーム開始時に自動受託され、鉄獄の固定階で戦う（`init_dungeon_quests`、`src/birth/game-play-initializer.cpp`）。
- **町構成**: 以下は通常荒野（`$WILDERNESS NORMAL`）の配置。荒野なし（lite）では全クエストが辺境の町に集約され、鉄獄のみ（vanilla）ではクエストが発生しない。

## クエストの種別 / Quest kinds

`QuestKindType`（`src/system/dungeon/quest-definition.h`）による目的の分類。

| 種別ID | 内容 |
| --- | --- |
| `1` | 特定ユニーク撃破 |
| `2` | ランダム選出ユニーク撃破 |
| `3` | アーティファクト発見 |
| `4` | 脱出 |
| `5` | 規定数撃破 |
| `6` | 全滅 |
| `7` | ランダムクエスト |
| `8` | 塔 |

## クエストのフラグ / Quest flags

| ビット | フラグ | 意味 |
| --- | --- | --- |
| `0x01` | `SILENT` | 完了メッセージを抑止 |
| `0x02` | `PRESET` | ダンジョン外（街の固定マップ）で発生 |
| `0x04` | `ONCE` | フロアを出た時点で完了 |
| `0x08` | `TOWER` | 塔形式で進行 |

## 町ごとの固定クエスト / Town quests

「対象Lv」はクエストフロアの危険度（相当階）。「目標」の ×N は必要撃破数。表の並びが受注順。すべて `PRESET`（街の固定マップ）／`ONCE`（一度きり）。受注建物が複数ある町は受注箇所①②…で分割。

### 辺境の町（アウトポスト）（10件 / 受注箇所 2 か所）

この町には独立した受注建物が **2 か所** あり、それぞれ別のクエスト連鎖を持つ（建物ごとに前のクエスト達成で次を提示）。

#### 受注箇所①（依頼建物 `BUILDING_1`・5件）

| No | クエスト / Quest | 種別 | 対象Lv | 目標 | 前提 | 報酬 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [盗賊の隠れ家](Quest-1-thieves-hideout)<br>Thieves Hideout | 全滅 | 5 | エリア内の全モンスターを撃破 | —（最初） | ロング・ソード / Long Sword／職業別 6種（下記・個別ページに全列挙） |
| 14 | [ワーグを殱滅せよ](Quest-14-warg-problem)<br>Warg problem | 特定ユニーク撃破 | 5 | [ワーグ / Warg](Monster-257-warg) ×16 | 1: 盗賊の隠れ家 | ライト・クロスボウ / Light Crossbow |
| 18 | [湖の洞窟](Quest-18-water-cave)<br>Water Cave | 脱出 | 35 | フロアから脱出 | 1: 盗賊の隠れ家 | 経験の薬 / Potion of Experience |
| 25 | [幽霊屋敷](Quest-25-haunted-house)<br>Haunted House | 全滅 | 48 | エリア内の全モンスターを撃破 | 18: 湖の洞窟 | テレパシーのアミュレット / Amulet of Telepathy |
| 28 | [王家の墓](Quest-28-the-royal-crypt)<br>The Royal Crypt | 特定ユニーク撃破 | 70 | [アーチリッチ / Archlich](Monster-776-archlich) ×5 | 25: 幽霊屋敷 | — |

#### 受注箇所②（依頼建物 `BUILDING_0`・5件）

| No | クエスト / Quest | 種別 | 対象Lv | 目標 | 前提 | 報酬 |
| --- | --- | --- | --- | --- | --- | --- |
| 34 | [もの言えぬ証人](Quest-34-dump-witness)<br>Dump Witness | 全滅 | 5 | エリア内の全モンスターを撃破 | —（最初） | 警告の指輪 / Ring of Warning |
| 31 | [柳じじい](Quest-31-old-man-willow-quest)<br>Old Man Willow Quest | 全滅 | 22 | エリア内の全モンスターを撃破 | 34: もの言えぬ証人 | 耐混乱の指輪 / Ring of Confusion Resistance |
| 32 | [ダークエルフの王](Quest-32-dark-elven-lords-quest)<br>Dark Elven Lords Quest | 全滅 | 25 | エリア内の全モンスターを撃破 | 31: 柳じじい | ★[ガラドリエルの玻璃瓶 / The Phial of Galadriel](Artifact-1-the-phial-of-galadriel) |
| 33 | [クローン地獄](Quest-33-the-cloning-pits)<br>The Cloning Pits | 全滅 | 45 | エリア内の全モンスターを撃破 | 32: ダークエルフの王 | ★[シヴァの化身の軟革ブーツ / The Pair of Soft Leather Boots of Shiva's Avatar](Artifact-63-the-pair-of-soft-leather-boots-of-shiva-s-avatar) |
| 27 | [古い城](Quest-27-the-old-castle)<br>The Old Castle | 全滅 | 50 | エリア内の全モンスターを撃破 | 33: クローン地獄 | ★[クレイモア『クリスドゥリアン』 / The Claymore 'Crisdurian'](Artifact-80-the-claymore-crisdurian)／職業別 20種（下記・個別ページに全列挙） |

### テルモラ（7件）

| No | クエスト / Quest | 種別 | 対象Lv | 目標 | 前提 | 報酬 |
| --- | --- | --- | --- | --- | --- | --- |
| 2 | [下水道](Quest-2-the-sewer)<br>The Sewer | 全滅 | 15 | エリア内の全モンスターを撃破 | —（最初） | フェアノールのランプ / Feanorian Lamp |
| 3 | [ログルス使い](Quest-3-logrus-master)<br>Logrus Master | 特定ユニーク撃破 | 25 | [ログルス使い / Logrus master](Monster-498-logrus-master) | 2: 下水道 | スピードの杖 / Staff of Speed |
| 4 | [宝物庫](Quest-4-the-vault)<br>The Vault | アーティファクト発見 | 30 | 候補アーティファクトから1つを発見（個別ページに一覧） | 3: ログルス使い | — |
| 5 | [塔](Quest-5-the-tower)<br>The Tower | 塔 | 40 | 全エリアの全モンスターを撃破 | 4: 宝物庫 | 耐毒の指輪 / Ring of Poison Resistance／職業別 1種（下記・個別ページに全列挙） |
| 16 | [モンサルヴァト城への侵攻](Quest-16-assault-on-montsalvat)<br>Assault on Montsalvat | 全滅 | 40 | エリア内の全モンスターを撃破 | 5: 塔 | 反射のアミュレット / Amulet of Reflection |
| 26 | [激戦場](Quest-26-killing-fields)<br>Killing Fields | 特定ユニーク撃破 | 50 | [マウロタウロス / Maulotaur](Monster-723-maulotaur) | 5: 塔 | \*破壊\*の杖 / Staff of \*Destruction\* |
| 15 | [エリックの要塞](Quest-15-eric-s-stronghold)<br>Eric's Stronghold | 特定ユニーク撃破 | 70 | [王位簒奪者『エリック』 / Eric the Usurper](Monster-813-eric-the-usurper) | 26: 激戦場 | 増強の薬 / Potion of Augmentation |

### モリバント（5件 / 受注箇所 2 か所）

この町には独立した受注建物が **2 か所** あり、それぞれ別のクエスト連鎖を持つ（建物ごとに前のクエスト達成で次を提示）。

#### 受注箇所①（依頼建物 `BUILDING_1`・3件）

| No | クエスト / Quest | 種別 | 対象Lv | 目標 | 前提 | 報酬 |
| --- | --- | --- | --- | --- | --- | --- |
| 20 | [謎の障気](Quest-20-vapor-quest)<br>Vapor Quest | 全滅 | 25 | エリア内の全モンスターを撃破 | —（最初） | 全感知のロッド / Rod of Detection |
| 21 | [破滅のクエスト２](Quest-21-doom-quest-2)<br>Doom Quest 2 | 全滅 | 55 | エリア内の全モンスターを撃破 | —（最初） | 体力回復の杖 / Staff of Healing |
| 24 | [マイクロンフトの興亡](Quest-24-the-rise-and-fall-of-micro-oft)<br>The Rise and Fall of Micro$oft | 特定ユニーク撃破 | 50 | [リンゴ嫌い『ブル・ゲイツ』 / Bull Gates, the applephobe](Monster-732-bull-gates-the-applephobe) | 20: 謎の障気 | 耐劣化の指輪 / Ring of Disenchantment Resistance |

#### 受注箇所②（依頼建物 `BUILDING_10`・2件）

| No | クエスト / Quest | 種別 | 対象Lv | 目標 | 前提 | 報酬 |
| --- | --- | --- | --- | --- | --- | --- |
| 29 | [ミミックの財宝](Quest-29-the-mimic-s-treasure)<br>The Mimic's Treasure | 全滅 | 25 | エリア内の全モンスターを撃破 | —（最初） | 透明物体感知の指輪 / Ring of See Invisible |
| 30 | [テングとデスソード](Quest-30-tengu-and-death-swords)<br>Tengu and Death Swords | 全滅 | 25 | エリア内の全モンスターを撃破 | 29: ミミックの財宝 | 麻痺知らずの指輪 / Ring of Free Action |

### アングウィル（3件）

| No | クエスト / Quest | 種別 | 対象Lv | 目標 | 前提 | 報酬 |
| --- | --- | --- | --- | --- | --- | --- |
| 22 | [オークのキャンプ](Quest-22-orc-camp)<br>Orc Camp | 全滅 | 15 | エリア内の全モンスターを撃破 | —（最初） | エルフのクローク / Elven Cloak |
| 19 | [破滅のクエスト１](Quest-19-doom-quest-1)<br>Doom Quest 1 | 全滅 | 15 | エリア内の全モンスターを撃破 | 22: オークのキャンプ | 火炎の指輪 / Ring of Flames |
| 23 | [増殖地獄](Quest-23-spawning-pits)<br>Spawning Pits | 全滅 | 65 | エリア内の全モンスターを撃破 | 19: 破滅のクエスト１ | バランスドラゴン・スケイルメイル / Balance Dragon Scale Mail |

### ズル（4件 / 受注箇所 4 か所）

この町には独立した受注建物が **4 か所** あり、それぞれ別のクエスト連鎖を持つ（建物ごとに前のクエスト達成で次を提示）。

#### 受注箇所①（依頼建物 `BUILDING_8`・1件）

| No | クエスト / Quest | 種別 | 対象Lv | 目標 | 前提 | 報酬 |
| --- | --- | --- | --- | --- | --- | --- |
| 10 | [仙術エネルギー特異点](Quest-10-node-of-sorcery)<br>Node of Sorcery | 全滅 | 65 | エリア内の全モンスターを撃破 | —（最初） | [力の魔道書] / [Grimoire of Power] |

#### 受注箇所②（依頼建物 `BUILDING_14`・1件）

| No | クエスト / Quest | 種別 | 対象Lv | 目標 | 前提 | 報酬 |
| --- | --- | --- | --- | --- | --- | --- |
| 11 | [カオスの特異点](Quest-11-node-of-chaos)<br>Node of Chaos | 全滅 | 65 | エリア内の全モンスターを撃破 | —（最初） | [ハルマゲドン大全] / [Armageddon Tome] |

#### 受注箇所③（依頼建物 `BUILDING_15`・1件）

| No | クエスト / Quest | 種別 | 対象Lv | 目標 | 前提 | 報酬 |
| --- | --- | --- | --- | --- | --- | --- |
| 12 | [自然魔術の特異点](Quest-12-node-of-nature)<br>Node of Nature | 全滅 | 65 | エリア内の全モンスターを撃破 | —（最初） | [自然の脅威] / [Nature's Wrath] |

#### 受注箇所④（依頼建物 `BUILDING_16`・1件）

| No | クエスト / Quest | 種別 | 対象Lv | 目標 | 前提 | 報酬 |
| --- | --- | --- | --- | --- | --- | --- |
| 13 | [秘術の特異点](Quest-13-node-of-arcane)<br>Node of Arcane | 全滅 | 65 | エリア内の全モンスターを撃破 | —（最初） | [秘術大全] / [Manual of Mastery] |

## ダンジョンの守護者 / Dungeon guardians

ゲーム開始時に自動受託され、鉄獄（Angband）の固定階で戦う。撃破が最終目標への必須条件。

| No | クエスト / Quest | 種別 | 対象階 | 目標 | フラグ |
| --- | --- | --- | --- | --- | --- |
| 8 | [オベロン](Quest-8-oberon)<br>Oberon | 特定ユニーク撃破 | 鉄獄 99階 | [アンバーの王『オベロン』 / Oberon, King of Amber](Monster-860-oberon-king-of-amber) | - |
| 9 | [混沌のサーペント](Quest-9-serpent-of-chaos)<br>Serpent of Chaos | 特定ユニーク撃破 | 鉄獄 100階 | [『混沌のサーペント』 / The Serpent of Chaos](Monster-862-the-serpent-of-chaos) | - |

テルモラの [No.5「塔」](Quest-5-the-tower) は多層構造で、上層 [塔2F](Quest-6-the-tower-2)・[塔3F](Quest-7-the-tower-3)（TOWERフラグ）が続けて出現する。各層はエリア内の全モンスター撃破が目標。3フロアのマップは各塔ページに横並びで表示。

> 補足（発生条件の分岐）: テルモラの No.16「モンサルヴァト城への侵攻」は **パラディン＋暗黒領域** の場合に No.5 の次へ挿入される特殊クエスト。No.14「ワーグを殱滅せよ」は辺境の町の No.1「盗賊の隠れ家」達成後に提示され、入口はイークの洞穴にある。

## ランダムクエスト / Random quests

固定で **10 個**。鉄獄（Angband）の **6・12・24・38・44・50・56・62・76・88 階** で発生し、各階に到達すると1体のユニークモンスターが割り当てられる。

- 対象は `determine_random_questor()`（`src/dungeon/quest.cpp`）が選ぶ。実効レベル `対象階 + 5 + 1d(対象階/10)` で抽選し、そのモンスターのレベルが `対象階 + 対象階/20` を超えるユニークが選ばれるまで繰り返す（合体分離モンスターは除外）。
- 必要撃破数は1体（`max_num = 1`）。撃破するとそのフロアで報酬（高級な床落ちアイテム）を得られる。
- ゲーム開始時に `init_dungeon_quests()` で全ランダムクエストとオベロン・サーペントが受託状態になる。


---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/towns/*.txt`, `src/market/building-quest.cpp`, `src/system/dungeon/quest-definition.h`, `src/floor/fixed-map-generator.cpp`, `src/dungeon/quest.cpp`, `src/birth/game-play-initializer.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-09 08:50 UTC · hengband `fb8802bf02` · `tools/generate-wiki.mjs`
