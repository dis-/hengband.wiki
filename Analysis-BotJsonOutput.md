# Bot向けJSON出力モード

[← 解析 / Analysis](Analysis)

## 概要

**Bot向けJSON出力モード**は、起動オプション `--bot-json-output[=パス]` を付けたときだけ有効になる出力専用の機能で、**ゲームがプレイヤーのキー入力を待つ直前**にその時点の状況を **1行1JSON（JSON Lines / JSONL）** で書き出す。外部プログラム（Bot）がこの行を読んで盤面を把握し、ウィンドウへキーを送り返す、という運用を想定している。

- 実装は `src/bot/bot-json-output.cpp` に集約され、公開インターフェースは `src/bot/bot-json-output.h` の5つの関数だけ。
- 各関数は先頭で `arg_bot_json_output` を確認し、**モードが無効なら即 return** する。したがって通常プレイ時のコストは分岐1つ分で、ゲームロジックには一切干渉しない（読み取り専用）。
- 設計上の中心原則は**フェアプレイ**：「**画面上でプレイヤーが知り得る情報だけを出す**」。未知のマス・幻覚中の正体・未鑑定アイテムの数値などは、後述のとおり明示的に伏せられている。

対応する起動オプション自体の位置づけは [起動オプション](Analysis-LaunchOptions) も参照。

---

## 1. 有効化とオプション解析

| 指定 | 効果 |
| --- | --- |
| `--bot-json-output` | モードを有効化。出力先は既定の `bot-state.jsonl` |
| `--bot-json-output=<path>` | モードを有効化し、出力先を `<path>` に変更（`=` の後が空なら既定のまま） |
| `--bot-json-output=-` | 出力先を**標準出力**にする |

保持する変数は `src/game-option/runtime-arguments.{h,cpp}` の2つ。

- `bool arg_bot_json_output`（既定 `false`）
- `std::string arg_bot_json_output_path`（既定 `"bot-state.jsonl"`）

解析はプラットフォームごとに別実装になっている。

- **POSIX/Unix版**：`src/main.cpp` の `parse_long_opt()`。`--output-spoilers` と同じ長オプション解析経路に追加され、`display_usage()` にも 1 行載る。
- **Windows版**：`src/main-win/commandline-win.cpp` の `parse_bot_json_output_option()`。`CommandLineToArgvW()` が返すワイド文字列を扱うため、`=` 以降のパスは `to_multibyte()` でマルチバイトへ変換してから格納する。

Windows版のコマンドライン処理は、このモード追加に伴い次の2点も変わっている。

- **引数ダンプの出力先が標準出力から標準エラーへ移動**した。`--bot-json-output=-` で標準出力をJSONL専用の出力先として使えるようにするため。
- **`-o`（オリジナル・キー配置）と `-r`（ローグライク・キー配置）を認識する**ようになった。Bot側がキー配置を固定できないと、送るキーの意味が環境依存になってしまうため。

実行時に生成されるファイル（`BOT_PLAY` セーブファイルと `bot-state*.jsonl`）はリポジトリ直下に書かれるため、`.gitignore` に登録されている。

---

## 2. 出力タイミング（`type` の5種類）

スナップショットは**プレイヤーが入力を求められる直前**にだけ書き出される。フックは5か所で、いずれも「共通スナップショット」を作ってから `type` を差し替え、専用ブロックを追加する構造になっている。

| `type` | 出力関数 | フック位置 | 追加ブロック |
| --- | --- | --- | --- |
| `player_turn` | `output_bot_json_snapshot` | `process_player()` の `InputKeyRequestor::request_command()` 直前（`src/core/player-processor.cpp`） | なし |
| `store` | `output_bot_json_store_snapshot` | `do_cmd_store()` のコマンド入力直前（`src/store/cmd-store.cpp`） | `store` |
| `character` | `output_bot_json_character_snapshot` | `do_cmd_player_status()` の冒頭（`src/cmd-visual/cmd-draw.cpp`） | `character` |
| `knowledge` | `output_bot_json_knowledge_snapshot` | `do_cmd_knowledge()` の各カテゴリ選択時（`src/cmd-io/cmd-knowledge.cpp`） | `knowledge` |
| `look` | `output_bot_json_look_snapshot` | `do_cmd_look()` の `target_set()` 直前（`src/cmd-io/cmd-floor.cpp`） | `look` |

重要な制約として、**出力されるのはコマンド入力待ちの瞬間だけ**である。`-more-` 待ちや「はい/いいえ」の確認プロンプトの最中には新しいスナップショットは出ないので、外部Botはそれらを既存のスナップショットとメッセージから推測して処理する必要がある。

---

## 3. 共通スナップショットの構造

すべての `type` に共通する最上位キーは次の通り（`make_snapshot()`）。

| キー | 内容 |
| --- | --- |
| `type` | スナップショット種別（前節の5種） |
| `turn` | ゲームターン（`AngbandWorld::game_turn`） |
| `player` | プレイヤーの状態（下表） |
| `floor` | 現在フロアの情報 |
| `progress` | ダンジョン到達・制覇・クエストなどの進行状況 |
| `nearby_grids` | 知覚済みグリッドの配列（第4節） |
| `visible_monsters` | 直接視認しているモンスター（第5節） |
| `detected_monsters` | 視線外だが感知しているモンスター（第5節） |
| `messages` | 前回スナップショット以降に増えたメッセージ（最大32件・古い順） |
| `inventory` | 持ち物（第6節） |
| `equipment` | 装備（第6節） |

### `player`

| キー | 内容 |
| --- | --- |
| `y` / `x` | 現在座標 |
| `level` / `exp` | レベル・経験値 |
| `hp` / `max_hp` / `mp` / `max_mp` | HP・MP |
| `gold` | 所持金 |
| `speed` | 加速値（`pspeed`） |
| `ac` | 表示上のAC（`dis_ac + dis_to_a`） |
| `recalling` | 帰還の巻物が発動待ちか（`word_recall != 0`） |
| `food_state` | 満腹度の段階（下記） |
| `food_type` | 種族の食性（`PlayerRace::food()`） |
| `class_id` / `race_id` / `personality_id` | 職業・種族・性格のID |
| `skills` | `melee` / `shooting` / `saving` / `device` / `stealth` と、二刀流・盾の熟練度 |
| `melee` | 左右の手の攻撃回数・命中修正・ダメージ修正（表示値） |
| `status` | `blind` / `confused` / `afraid` / `poisoned` / `stunned` / `cut` / `paralyzed` / `hallucinated` |
| `stats` | 能力値6種それぞれの `cur` / `max` / `use` / `index` / `drained` |
| `abilities` | 判明している耐性・能力19種の真偽値 |

`food_state` は `player.food` の閾値（`src/player/digestion-processor.h`）で決まる。

| 値 | 条件 |
| --- | --- |
| `fainting` | `food` &lt; 500（`PY_FOOD_FAINT`） |
| `weak` | &lt; 1000（`PY_FOOD_WEAK`） |
| `hungry` | &lt; 2000（`PY_FOOD_ALERT`） |
| `normal` | &lt; 10000（`PY_FOOD_FULL`） |
| `full` | &lt; 15000（`PY_FOOD_MAX`） |
| `gorged` | 15000 以上 |

`abilities` は**装備の鑑定済みフラグ**（`get_flags_known()`）・**種族/職業などの内在フラグ**（`player_flags`）・**一時効果**（`tim_player_flags`）を OR したもの。免疫を持っていれば対応する耐性も `true` になる（キャラクター画面の表示と同じ扱い）。

### `floor`

| キー | 内容 |
| --- | --- |
| `dungeon_id` / `level` | ダンジョンIDと階層 |
| `width` / `height` | フロアの大きさ |
| `inside_arena` | 闘技場内か |
| `quest_id` | クエストフロアならそのID |
| `town_id` | 街ID（`town_index - 1`。街に居なければ `-1`） |
| `town_index` | 内部の街インデックス（街に居なければ `0`） |
| `in_town` | 街のマスに立っているか |

`in_town` は `dun_level == 0 && is_in_any_town()` で判定している。`is_in_any_town()`（＝`current_town_index > 0`）はダンジョンに潜っても解除されないため単独では使えず、また地上でも「街」と「ダンジョン入口だけがある荒野マス」は共に `dungeon_id = 0` / `level = 0` なので、この2条件の組み合わせが必要になる。

### `progress`

| キー | 内容 |
| --- | --- |
| `recall_dungeon_id` | 帰還先ダンジョン |
| `recall_depth` | 帰還先ダンジョンでの最深到達階（＝帰還したときに降り立つ階） |
| `entered_dungeon_ids` | 一度でも入ったダンジョンのID一覧 |
| `dungeon_recall_depths` | ダンジョンID（文字列キー）→ 最深到達階 |
| `conquered_dungeon_ids` | 制覇済み（最深部の主が討伐済み）のダンジョンID一覧 |
| `yeek_cave_conquered` | イークの洞穴（列挙名は `GALGALS`）の制覇状況 |
| `angband_recall_unlocked` | アングバンドへ帰還できるか |
| `visited_town_ids` | 行き方を知っている街のID一覧 |
| `quests` | 開示対象のクエスト一覧（下記） |

`angband_recall_unlocked` は `has_entered()` ではなく **`get_max_level() > 0`** で判定する。宿屋で噂を聞くと `set_max_level(mindepth)` が呼ばれて「アングバンドへ帰還できるようになった」状態になるため、実際に入場していなくても解禁されうるからである。`visited_town_ids` も同様に、実際に訪れた街と宿屋の噂で行き方を知った街の両方を含み、宿屋の「他の街へテレポート」に並ぶ街と一致する。

`quests`（`make_disclosed_quests_json()`）は**「遂行中のクエスト」画面の開示規則をそのまま再現**している。

- `QUEST_FLAG_SILENT` のクエストと、遂行中でも完了でも失敗でもないものは出さない。
- **遂行中のランダムクエストは最も浅い1件だけ**（`QuestList::find_shallowest_random_quest_id()`。アングバンドの到達階層に届いていないもの・複数体討伐のものは開示しない）。
- 完了/失敗したランダムクエストは、名前を討伐対象モンスター名に差し替えて出す。
- 種別に応じて `r_idx`（討伐対象）、`cur_num` / `max_num`（討伐数）、`reward_artifact_id` / `reward_baseitem_id`（アーティファクト探索の報酬）を追加する。

---

## 4. マップ情報（`nearby_grids`）

名前に反して、出力されるのは**プレイヤーが記憶しているマップ全体＋現在の視界**である（フロア全域を走査し、知覚できないマスは**出力しない**）。Bot側は「範囲内なのに配列に無いマス」を未探索フロンティアとして扱えばよい。

知覚判定 `is_grid_perceivable()` は次のとおり。

1. 記憶対象地形（`TerrainCharacteristics::REMEMBER`）なら、マーク済みかつ `is_revealed_wall()`（全周を壁に囲まれた壁を隠すオプションの判定）を満たすこと。
2. 盲目なら以降はすべて不可視。
3. `CAVE_MARK` / `CAVE_LITE` / `CAVE_MNLT` のいずれかが立っている、または視界内（`CAVE_VIEW`）かつ「グロー中（`CAVE_GLOW` かつ `CAVE_MNDK` でない）」または `see_nocto` を持つこと。

各グリッドの主なフィールド。

| キー | 内容 |
| --- | --- |
| `y` / `x` / `known` | 座標と既知フラグ（未知の場合は `known: false` と空の `flags` だけを返す形も定義されている） |
| `terrain_id` | 地形ID（`TerrainKind::MIMIC`＝見かけの地形） |
| `monster_index` | 視界内で視認できるモンスターのインデックス（居なければ `0`） |
| `object_count` | 発見済みアイテムの個数 |
| `object_tvals` | 発見済みアイテムの大分類（tval）一覧。**幻覚中は空配列** |
| `flags` | `mark` / `cave_known` / `lite` / `view` / `room` / `unsafe` |
| `terrain` | 地形の性質18種（下記） |

`terrain` に含まれる真偽値は `floor` / `wall` / `move` / `los` / `door` / `trap` / `stairs` / `up_stairs` / `down_stairs` / `entrance` / `quest_enter` / `quest_exit` / `store` / `can_dig` / `tunnel` / `permanent` / `has_gold` / `building`。さらに条件付きで次が付く。

| 追加キー | 条件 |
| --- | --- |
| `store_number` | 店の入口（どの店かを示す `StoreSaleType`） |
| `entrance_dungeon_id` | ダンジョン入口（`grid.special`） |
| `quest_id` | クエストの入口・出口 |
| `building_type` / `building_special` | 施設（建物）タイル |

`object_tvals` を幻覚中に伏せる一方で `object_count` は残すのは、「そこに何かが落ちていること自体は画面のシンボルで分かるが、種類は分からない」という画面の見え方に合わせるため。

---

## 5. モンスターの3系統

モンスター情報は**わざと3通りの異なる可視判定**で出力される（統合してはいけない、とソースにコメントがある）。

| 出力先 | 判定条件 | 用途 |
| --- | --- | --- |
| `visible_monsters` | `ml` かつ**そのマスが視線内** | 直接視認しているものだけ。常時出力 |
| `detected_monsters` | `ml` かつ**視線外** | ESP・探知で見えているもの。`y` / `x` / `esp` / `detected` が付く |
| `look` の `monster` | `ml` のみ | look コマンド自身の判定（`target_set_accept`）と一致させる |

各モンスターの内容は `index` / `race_id` / `name` / `health` / `asleep` / `stunned` / `confused` / `fearful` / `friendly` / `pet`。`health` は割合の帯で出す。

| 値 | 残りHP |
| --- | --- |
| `unhurt` | 満タン |
| `lightly_wounded` | 60% 以上 |
| `wounded` | 25% 以上 |
| `badly_wounded` | 10% 以上 |
| `almost_dead` | 10% 未満 |

**幻覚中**は `index` / `hallucinated` / `pet` だけになり、正体・HP帯・状態異常は伏せられる。位置情報（インデックス）を残すのは、幻覚中でも「そのマスに何かがいる」ことは画面のランダムシンボルで分かるためで、伏せるのは正体の方だけという切り分けになっている。

---

## 6. アイテムの表現（`make_item_json`）

持ち物・装備・床のアイテム・我が家の在庫まで、すべてこの共通関数を通る。**鑑定状態に応じて出るフィールドが増える**のがポイント。

| 条件 | フィールド |
| --- | --- |
| 常に | `name`（`describe_flavor` の表示名）・`count`・`tval`・`aware`・`known`・`fully_known`・`is_equipment`・`weight`・`is_bounty` |
| 「未知の匂い/形」を判別済み（`aware`） | `sval` |
| 擬似鑑定済み（`IdentificationFlag::SENSE`） | `pseudo_feeling`（`broken` / `terrible` / `worthless` / `cursed` / `uncursed` / `average` / `good` / `excellent` / `special` / `none`） |
| 鑑定済み（`known`） | `charges` / `pval` / `fuel` / `timeout` / `is_ego` / `is_artifact` / `is_cursed` / `is_broken` / `inscription` / `to_h` / `to_d` / `to_a` / `ac` / `damage_dice` / `known_flags`（フラグIDの配列）。武器・弓なら `weapon_proficiency`（その武器種の熟練度） |

未鑑定のアイテムから充填回数や修正値が読めないのは、通常プレイのアイテム説明と同じ制約である。`inscription` は**プレイヤー自身が書いた銘**なので開示され、外部Botにとってはセーブファイルに永続する唯一の自前メモ領域として使える。

スロット表記は `inventory` が持ち物欄の記号（`a`, `b`, …）、`equipment` がラベル（`main_hand` / `sub_hand` / `bow` / `main_ring` / `sub_ring` / `neck` / `light` / `body` / `outer` / `head` / `arms` / `feet`）。

---

## 7. `store` ブロック（店の中）

店のコマンド入力待ちで、共通スナップショットに `store` が付く。

- `store_type` … 店種別（`StoreSaleType`）。
- `items[]` … 在庫。`letter` は**現在表示中のページを基準にした相対記号**（`store_top` の商品が `a`）で、ページ外の在庫は出力しない。店側が受け付ける入力と一致させるための仕様。
- 通常の店では `name`（`OD_STORE` 表記）・`price`（`price_item` による実売価格）・`pval` / `charges` を出す。店の在庫は鑑定済みで、充填回数も画面に表示されているため隠す理由がない。
- **我が家・博物館**は売買ではないので価格を出さず、通常のアイテムJSON（第6節）をそのまま並べる。

---

## 8. `character` ブロック（`C` キー）

キャラクター情報画面を開いた瞬間に出る、詳細ステータス一式。

| キー | 内容 |
| --- | --- |
| `skills` | `thn` / `thb` / `sav` / `dev` / `stl` / `dis` / `srh` / `fos` / `dig` の生値 |
| `ranged` | `to_h_b` / `shots` / `shot_frac` / `shooting_multiplier` / `see_infra` |
| `melee` | `expected_damage_x100`（左右の手の期待ダメージ×100）・`expected_damage_per_round_x100`（攻撃回数を掛けたもの）・`bare_hand` / `two_handed` / `monk_stance` |
| `stats` | 能力値ごとの `top` / `maximum` / `at_maximum` |
| `age` / `height` / `weight` / `social_class` / `alignment` | 身上・属性値 |
| `realms` | 使用魔法領域（ID＋名称） |
| `chaos_patron` | カオスパトロン |
| `mutations` | 保有する突然変異IDの配列 |
| `characteristics` | 耐性・能力フラグ表（下記） |

`characteristics` はキャラクター画面の耐性表そのもので、**136種のフラグ**について次を出力する。

- `flag_id` … `tr_type` のID。
- `equipment[]` … 装備スロットごとの `{ slot, has }`。**鑑定済みフラグのみ**（`get_flags_known()`）。
- `player` / `temporary` … 内在フラグ／一時効果。
- `immunity` / `temporary_immunity` / `vulnerability` … 免疫・一時免疫・弱点。

`stats` の `maximum`（能力値の上限）は、`KNOW_STAT` を得ているか既に上限に達している場合のみ数値を出し、それ以外は `null` になる。ここも画面表示（`?` 表示になる）と同じ扱い。期待ダメージと射撃性能は、表示用の `calc_player_two_hands()` / `calc_player_shot_params()` を再利用して算出している（この2関数はBot出力のために `src/view/status-first-page.h` へ公開された）。

---

## 9. `knowledge` ブロック（`~` の知識メニュー）

知識メニューでカテゴリを選ぶと、その内容がJSONでも出る。`category`（スラッグ）と `menu_key`（選択に使ったキー）が必ず付く。

| キー | `category` | 内容キー |
| --- | --- | --- |
| `1` | `artifacts_known` | `artifacts`（既知のアーティファクト） |
| `2` | `artifacts_identified` | `artifacts`（鑑定済みのアーティファクト） |
| `3` | `objects_known` | `objects`（`id` / `tval` / `sval` / `name`） |
| `4` | `uniques_alive` | `uniques`（生存ユニーク） |
| `5` | `uniques_dead` | `uniques`（撃破済みユニーク） |
| `8` | `bounty` | `today`（本日の賞金首。未確認なら `null`）・`wanted`（未達成の賞金首） |
| `9` | `home` | `items`（我が家の在庫） |
| `0` | `equip_resistances` | `equipment`（装備・持ち物・我が家の**完全鑑定済み**装備品を `source` 付きで列挙） |
| `a` | `features` | `features`（地形一覧） |
| `b` | `self_info` | `life_rating`（`KNOW_HPRATE` が無ければ `null`）・`stat_limits` |
| `c` | `mutations` | `mutation_ids` |
| `d` | `weapon_exp` | `weapons`（武器種ごとの `exp` / `max` / `rank`） |
| `e` | `spell_exp` | `spells`（領域・呪文ごとの `exp` / `rank`） |
| `f` | `skill_exp` | `skills` |
| `g` | `virtues` | `virtues`（徳の種類と値） |
| `h` | `dungeons` | `dungeons`（入場済みダンジョンの `max_level` / `conquered`） |
| `i` | `quests` | `quests`（第3節と同じ開示規則） |
| `j` | `pets` | `pets`（現フロアのペット） |
| `k` | `autopick` | `rules`（自動拾い設定を1行の書式に戻したもの） |

`6`（モンスターの思い出）と `7`（撃破数）はJSON出力の対象外。`spell_exp` では**剣術（`HISSATSU`）だけ `exp` と `rank` が `null` になり `masked: true` が付く**。剣術は熟練度の概念が画面上も表示されないためで、これも画面と出力を一致させる措置である。

---

## 10. `look` ブロック（`l` / `x` の周辺確認）

look コマンドの巡回対象（`target_set_prepare(TARGET_LOOK)`）を**そのままの順序**で配列にしたもの。

- `hallucinated` … 幻覚中フラグ。
- `panel` … 現在の表示パネル範囲（`row_min` / `row_max` / `col_min` / `col_max`）。
- `grids[]` … `index`（巡回順）・`y` / `x`・`distance`・`is_player_position`・`terrain`・`monster`・`items[]`・`carried_items[]`（モンスターが持っているアイテム）。

地形は、マーク済みでもなく `player_can_see_bold()` でもないマスでは `TerrainTag::NONE` に差し替えられ、`redacted: true` が付く。look で「何かが見えているが地形は分からない」状況を再現するための伏せ字である。

---

## 11. 出力ファイルの扱い

| 項目 | 仕様 |
| --- | --- |
| 既定の出力先 | `bot-state.jsonl`（`--bot-json-output=-` なら標準出力） |
| 形式 | JSON Lines。1スナップショット＝1行、書き込みごとに `flush` |
| セッション開始時 | ファイルを **truncate** して開き直す（過去実行分は残さない） |
| サイズ上限 | `BOT_JSON_OUTPUT_MAX_BYTES` = **256MiB**。超えたら再度 truncate して書き直す |
| 文字コード | `sys_to_utf8()` でUTF-8化。変換失敗時は `<encoding-error>`、`dump()` も `error_handler_t::replace` |

全マップを含むスナップショットは大きいため、履歴を貯めずに**最新行だけを消費する前提**で上限打ち切りにしている。Bot側はファイルが縮んだことを検知して先頭から読み直せばよい。

`messages` の作り方にも状態がある（`make_recent_messages_json()`）。

- 前回スナップショット時のメッセージ総数と最新行を静的に保持し、**増分だけ**を古い順に出す。
- 総数が同じでも最新行の内容が変わっていれば1件だけ出す（同じ行がまとめられた場合の取りこぼし防止）。
- 1回のスナップショットで最大 `BOT_JSON_MAX_MESSAGES` = **32件**。
- **最初の呼び出しは基準値を取るだけで空配列**を返す。

---

## 12. フェアプレイ設計のまとめ

このモードは「Botに有利な情報を足す」のではなく「**プレイヤーが画面から読める情報だけを機械可読にする**」ことを目的としており、次の伏せ字が入っている。

- 知覚できないマスは `nearby_grids` に**出さない**（未知＝欠落）。盲目中は記憶済み地形以外は出ない。
- 幻覚中はモンスターの正体・HP帯・状態異常、床のアイテムの種類（`object_tvals`）を伏せる。位置は伏せない。
- 未鑑定アイテムの充填回数・修正値・ダイス・フラグは出さない。未判別なら `sval` すら出さない。
- 能力値の上限は `KNOW_STAT`、命の格付けは `KNOW_HPRATE` を得ているときだけ。
- クエストは「遂行中のクエスト」画面の開示規則（沈黙クエスト非表示・遂行中ランダムクエストは最も浅い1件のみ）に従う。
- 剣術の熟練度は画面同様マスクする。
- 直接視認・感知・lookでモンスターの可視判定を分けており、常時出力の `visible_monsters` にはESPで見えているだけの相手を混ぜない。
- 店の在庫記号は実際に押せるページ相対の記号だけを出す。

一方で、`inscription`（プレイヤーが書いた銘）、制覇済みダンジョン、帰還可能階層、行き方を知っている街など、**キャラクター画面や宿屋のメニューで確認できる情報は開示する**。

---

## まとめ

- `--bot-json-output[=パス]` を付けたときだけ有効な、読み取り専用のJSONL出力モード。無効時のコストは分岐1つ。
- 出力タイミングは**入力待ちの直前**の5か所（通常ターン・店・キャラクター情報・知識メニュー・look）。共通スナップショットに種別ごとのブロックが加わる。
- 共通スナップショットには、プレイヤー状態・フロア・進行状況・記憶マップ全域・可視/感知モンスター・増分メッセージ・持ち物・装備が入る。
- すべての開示範囲は「画面で見える情報」に揃えられており、未知・幻覚・未鑑定・未取得の知識は明示的に伏せられる。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/bot/bot-json-output.cpp`, `src/bot/bot-json-output.h`, `src/game-option/runtime-arguments.cpp`, `src/main.cpp`, `src/main-win/commandline-win.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-08-02 09:58 UTC · hengband `d489d37bb8` · `tools/generate-wiki.mjs`
