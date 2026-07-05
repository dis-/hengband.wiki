# クエスト / Quests

変愚蛮怒のクエスト（`lib/edit/quests/*.txt` の定義）を一覧化します。最終目標は **混沌のサーペント（100階）** の討伐で、その手前で **オベロン（99階）** を倒す必要があります。クエストは街のNPCやダンジョンで受ける固定クエストと、鉄獄の特定階で発生するランダムクエストに分かれます。

All quests defined in `lib/edit/quests/*.txt`, cross-referenced to monster / dungeon / artifact data.

[🏠 ホーム / Home](Home)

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

## 固定クエスト一覧 / Fixed quests

全 33 件。「対象Lv」はクエストフロアの危険度（相当階）。「目標」の ×N は必要撃破数。

| No | クエスト / Quest | 種別 | 対象Lv | 目標 | 発生ダンジョン | フラグ |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 盗賊の隠れ家<br>Thieves Hideout | 全滅 | 5 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 2 | 下水道<br>The Sewer | 全滅 | 15 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 3 | ログルス使い<br>Logrus Master | 特定ユニーク撃破 | 25 | [ログルス使い / Logrus master](Monster-498-logrus-master) | —（街固定マップ） | PRESET / ONCE |
| 4 | 宝物庫<br>The Vault | アーティファクト発見 | 30 | 指定アーティファクト | —（街固定マップ） | PRESET / ONCE |
| 5 | 塔<br>The Tower | 塔 | 40 | 全エリアの全モンスターを撃破 | —（街固定マップ） | PRESET / TOWER |
| 6 | 塔<br>The Tower 2 | 塔 | 40 | 全エリアの全モンスターを撃破 | —（街固定マップ） | SILENT / PRESET / TOWER |
| 7 | 塔<br>The Tower 3 | 塔 | 40 | 全エリアの全モンスターを撃破 | —（街固定マップ） | SILENT / PRESET / TOWER |
| 8 | オベロン<br>Oberon | 特定ユニーク撃破 | 99 | [アンバーの王『オベロン』 / Oberon, King of Amber](Monster-860-oberon-king-of-amber) | 鉄獄 | - |
| 9 | 混沌のサーペント<br>Serpent of Chaos | 特定ユニーク撃破 | 100 | [『混沌のサーペント』 / The Serpent of Chaos](Monster-862-the-serpent-of-chaos) | 鉄獄 | - |
| 10 | 仙術エネルギー特異点<br>Node of Sorcery | 全滅 | 65 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 11 | カオスの特異点<br>Node of Chaos | 全滅 | 65 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 12 | 自然魔術の特異点<br>Node of Nature | 全滅 | 65 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 13 | 秘術の特異点<br>Node of Arcane | 全滅 | 65 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 14 | ワーグを殱滅せよ<br>Warg problem | 特定ユニーク撃破 | 5 | [ワーグ / Warg](Monster-257-warg) ×16 | イークの洞穴 | - |
| 15 | エリックの要塞<br>Eric's Stronghold | 特定ユニーク撃破 | 70 | [王位簒奪者『エリック』 / Eric the Usurper](Monster-813-eric-the-usurper) | —（街固定マップ） | PRESET / ONCE |
| 16 | モンサルヴァト城への侵攻<br>Assault on Montsalvat | 全滅 | 40 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 18 | 湖の洞窟<br>Water Cave | 脱出 | 35 | フロアから脱出 | —（街固定マップ） | PRESET / ONCE |
| 19 | 破滅のクエスト１<br>Doom Quest 1 | 全滅 | 15 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 20 | 謎の障気<br>Vapor Quest | 全滅 | 25 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 21 | 破滅のクエスト２<br>Doom Quest 2 | 全滅 | 55 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 22 | オークのキャンプ<br>Orc Camp | 全滅 | 15 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 23 | 増殖地獄<br>Spawning Pits | 全滅 | 65 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 24 | マイクロンフトの興亡<br>The Rise and Fall of Micro$oft | 特定ユニーク撃破 | 50 | [リンゴ嫌い『ブル・ゲイツ』 / Bull Gates, the applephobe](Monster-732-bull-gates-the-applephobe) | —（街固定マップ） | PRESET / ONCE |
| 25 | 幽霊屋敷<br>Haunted House | 全滅 | 48 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 26 | 激戦場<br>Killing Fields | 特定ユニーク撃破 | 50 | [マウロタウロス / Maulotaur](Monster-723-maulotaur) | —（街固定マップ） | PRESET / ONCE |
| 27 | 古い城<br>The Old Castle | 全滅 | 50 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 28 | 王家の墓<br>The Royal Crypt | 特定ユニーク撃破 | 70 | [アーチリッチ / Archlich](Monster-776-archlich) ×5 | —（街固定マップ） | PRESET / ONCE |
| 29 | ミミックの財宝<br>The Mimic's Treasure | 全滅 | 25 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 30 | テングとデスソード<br>Tengu and Death Swords | 全滅 | 25 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 31 | 柳じじい<br>Old Man Willow Quest | 全滅 | 22 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 32 | ダークエルフの王<br>Dark Elven Lords Quest | 全滅 | 25 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 33 | クローン地獄<br>The Cloning Pits | 全滅 | 45 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |
| 34 | もの言えぬ証人<br>Dump Witness | 全滅 | 5 | エリア内の全モンスターを撃破 | —（街固定マップ） | PRESET / ONCE |

## ランダムクエスト / Random quests

固定で **10 個**。鉄獄（Angband）の **6・12・24・38・44・50・56・62・76・88 階** で発生し、各階に到達すると1体のユニークモンスターが割り当てられる。

- 対象は `determine_random_questor()`（`src/dungeon/quest.cpp`）が選ぶ。実効レベル `対象階 + 5 + 1d(対象階/10)` で抽選し、そのモンスターのレベルが `対象階 + 対象階/20` を超えるユニークが選ばれるまで繰り返す（合体分離モンスターは除外）。
- 必要撃破数は1体（`max_num = 1`）。撃破するとそのフロアで報酬（高級な床落ちアイテム）を得られる。
- ゲーム開始時に `init_dungeon_quests()`（`src/birth/game-play-initializer.cpp`）で全ランダムクエストとオベロン・サーペントが受託状態になる。


---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `src/system/dungeon/quest-definition.h`, `src/floor/fixed-map-generator.cpp`, `src/dungeon/quest.cpp`, `src/birth/game-play-initializer.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-05 01:47 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
