# ゲームオプション / Game Options

ゲーム中に `=` から開く「ゲームオプション」は、入力方法、画面表示、ゲーム進行、自動破壊、記録、出生オプションなどをまとめて変更する設定画面です。このページでは通常プレイで触る項目を、実装上の区分（`GameOptionPage`）に沿って整理します。

項目名・初期値・メニュー区分は `src/game-option/option-types-table.cpp` と `src/cmd-io/cmd-gameoption.cpp` に基づきます。出生オプションのうちスコアやプレイモードを大きく変えるものは [ゲームモード](GameModes) と [鉄人オプション](Ironman) に詳しく分けています。

## メインメニュー

| キー | メニュー | 内容 |
| --- | --- | --- |
| `1` | Input Options | 入力・確認・自動操作の補助。 |
| `2` | Map Screen Options | マップの中央寄せ、記憶表示、描画更新。 |
| `3` | Text Display Options | アイテム説明、一覧、ステータス表示などの文字情報。 |
| `4` | Game-Play Options | フロア生成、スタック、死亡時ダンプなどの進行設定。 |
| `5` | Disturbance Options | 休憩・連続行動・探索を中断する条件。 |
| `6` | Easy Auto-Destroyer Options | 簡易自動破壊と保護対象。 |
| `r` | Play record Options | プレイ記録へ残すイベント。 |
| `p` | Auto-picker/destroyer editor | 自動拾い/自動破壊の詳細ルール編集。 |
| `d` | Base Delay Factor | 画面演出などの基本ウェイト。 |
| `h` | Hitpoint Warning | HP 警告しきい値。`0`-`9` で 0%-90%。 |
| `m` | Mana Color Threshold | MP 色変更しきい値。`0`-`9` で 0%-90%。 |
| `a` | Autosave Options | 階移動時・一定ターンごとの自動セーブ。 |
| `w` | Window Flags | サブウィンドウに表示する情報。 |
| `b` | Birth Options | 出生オプション。通常は閲覧のみ。 |
| `c` | Cheat Options | デバッグ/詐欺オプション。スコア登録を放棄する設定。 |

## 入力オプション / Input Options

| オプション | 初期値 | 解説 |
| --- | --- | --- |
| `rogue_like_commands` | OFF | ローグライク風キー配置を使います。 |
| `always_pickup` | OFF | 移動時にアイテムを拾う動作を標準にします。 |
| `carry_query_flag` | OFF | 拾う前に確認します。 |
| `quick_messages` | ON | クイックメッセージを有効にします。 |
| `auto_more` | OFF | `-more-` を自動で進めます。 |
| `skip_more` | OFF | メッセージをまとめて読み飛ばします。重要な通知を見落としやすくなります。 |
| `command_menu` | ON | コマンド選択メニューを有効にします。 |
| `other_query_flag` | OFF | 床上アイテムを使う時に選択確認します。 |
| `use_old_target` | OFF | 直前のターゲットを標準で再利用します。 |
| `always_repeat` | ON | 明らかなコマンドを繰り返し入力として扱います。 |
| `confirm_destroy` | OFF | 無価値と分かっているアイテムを壊す時に確認します。 |
| `confirm_wear` | ON | 呪われていると分かっている装備を身に着ける時に確認します。 |
| `confirm_quest` | ON | クエスト階から出る前に確認します。 |
| `target_pet` | OFF | ペットをターゲット指定できるようにします。 |
| `easy_open` | ON | 移動時に扉を自動で開けます。 |
| `easy_disarm` | ON | 移動時に罠解除を自動で試みます。 |
| `easy_floor` | ON | 床上スタックを一覧で表示します。 |
| `use_command` | OFF | 統一された「使う」コマンドで複数種類のアイテムを扱えるようにします。 |
| `over_exert` | OFF | MP 不足でも呪文詠唱を試みられるようにします。 |
| `numpad_as_cursorkey` | ON | エディタ内でテンキーをカーソルキーとして扱います。 |

## マップ画面オプション / Map Screen Options

| オプション | 初期値 | 解説 |
| --- | --- | --- |
| `center_player` | OFF | 歩行中も常にプレイヤーを画面中央に寄せます。遅くなる設定です。 |
| `center_running` | ON | 走行中も中央寄せします。 |
| `view_yellow_lite` | ON | 松明で照らされたマスを特別な色で表示します。 |
| `view_bright_lite` | ON | 視界内の明るいマスを特別な色で表示します。 |
| `view_granite_lite` | ON | 壁を特別な色で表示します。遅くなる設定です。 |
| `view_special_lite` | ON | 床を特別な色で表示します。遅くなる設定です。 |
| `view_perma_grids` | ON | 永久光源のあるマスを記憶します。 |
| `view_torch_grids` | OFF | 松明で照らしたマスを記憶します。 |
| `view_unsafe_grids` | ON | 罠感知済みでない場所を表示します。 |
| `view_hidden_walls` | ON | 壁の中に隠れた壁を表示します。 |
| `view_unsafe_walls` | OFF | 罠未感知領域の隠れ壁も表示します。 |
| `view_reduce_view` | OFF | 街で視界半径を小さくします。 |
| `fresh_before` | ON | 連続コマンド中に画面を更新します。 |
| `fresh_after` | OFF | モンスター行動後に画面を更新します。 |
| `fresh_once` | OFF | キー入力ごとに画面を更新します。 |
| `fresh_message` | OFF | メッセージごとに画面を更新します。 |
| `hilite_player` | OFF | プレイヤー位置にカーソルを重ねて強調します。 |
| `display_path` | ON | 射撃や魔法の軌道を実行前に表示します。 |

## テキスト表示オプション / Text Display Options

| オプション | 初期値 | 解説 |
| --- | --- | --- |
| `plain_descriptions` | ON | アイテム説明を簡潔にします。 |
| `plain_pickup` | OFF | 拾得メッセージを簡略化します。日本語版向けの項目です。 |
| `always_show_list` | ON | アイテム選択時に一覧を常に表示します。 |
| `depth_in_feet` | OFF | ダンジョン深度をフィートで表示します。 |
| `show_labels` | ON | 装備一覧で装備部位ラベルを表示します。 |
| `show_weights` | ON | アイテム一覧で重量を表示します。 |
| `show_item_graph` | ON | アイテムのシンボルを表示します。 |
| `equippy_chars` | ON | ステータス欄に装備シンボルを表示します。 |
| `display_mutations` | OFF | `C` のキャラクター表示に突然変異を出します。 |
| `compress_savefile` | OFF | セーブファイル内のメッセージを圧縮します。 |
| `abbrev_extra` | OFF | 追加耐性/能力を略称で表示します。 |
| `abbrev_all` | ON | すべての耐性/能力を略称で表示します。 |
| `exp_need` | OFF | 次レベルまでに必要な経験値を表示します。 |
| `ignore_unview` | OFF | 視界外モンスターの行動表示を無視します。 |
| `show_ammo_detail` | ON | 矢弾ダメージの説明を表示します。 |
| `show_ammo_no_crit` | OFF | 会心なしの場合の矢弾ダメージを表示します。 |
| `show_ammo_crit_ratio` | OFF | 矢弾の会心発生率を表示します。 |
| `show_actual_value` | ON | 技能値などに実値を併記します。 |
| `show_lore_summary` | ON | モンスターの思い出を要約表示にします。 |

## ゲームプレイオプション / Game-Play Options

| オプション | 初期値 | 解説 |
| --- | --- | --- |
| `stack_force_notes` | ON | 銘が違うアイテムもスタック時にまとめます。 |
| `stack_force_costs` | OFF | 割引表示が違うアイテムもスタック時にまとめます。 |
| `expand_list` | ON | 一覧系コマンドを拡張します。 |
| `allow_smallest_floor` | ON | 極小フロアの自然生成を許可します。 |
| `allow_largest_floor` | ON | 極大フロアの自然生成を許可します。 |
| `always_small_floor` | OFF | 常に小さめのフロアを生成します。 |
| `always_large_floor` | OFF | 常に大きめのフロアを生成します。 |
| `allow_arena_floor` | ON | 空のアリーナフロアの自然生成を許可します。 |
| `bound_walls_perm` | ON | ダンジョン外周壁を永久壁にします。 |
| `last_words` | ON | 死亡時に辞世の句を残します。 |
| `auto_dump` | OFF | キャラクター記録を自動でファイルに出力します。 |
| `send_score` | OFF | スコアサーバーへ送信します。`WORLD_SCORE` ビルド時は初期値が ON になります。 |
| `allow_debug_opts` | OFF | デバッグ/詐欺オプションの使用を許可します。 |

## 行動中断オプション / Disturbance Options

| オプション | 初期値 | 解説 |
| --- | --- | --- |
| `find_ignore_stairs` | OFF | 走行中に階段を通過します。 |
| `find_ignore_doors` | ON | 走行中に開いた扉を通過します。 |
| `find_cut` | OFF | 既知の角を斜めに最短距離で通過します。 |
| `check_abort` | ON | 連続コマンド中のキー入力で中断します。 |
| `flush_failure` | ON | 失敗時に入力をクリアします。 |
| `flush_disturb` | OFF | 中断発生時に入力をクリアします。 |
| `disturb_move` | OFF | どのモンスターが動いても行動を中断します。 |
| `disturb_high` | ON | 高レベルモンスターの移動で中断します。 |
| `disturb_unknown` | ON | レベル不明モンスターの移動で中断します。 |
| `disturb_near` | ON | 視界内モンスターの移動で中断します。 |
| `disturb_pets` | OFF | 視界内ペットの移動で中断します。 |
| `disturb_panel` | ON | マップパネルが切り替わると中断します。 |
| `disturb_state` | ON | プレイヤー状態が変わると中断します。 |
| `disturb_minor` | ON | 些細な出来事でも中断します。 |
| `ring_bell` | OFF | エラー時などにベルを鳴らします。 |
| `disturb_trap_detect` | ON | 罠感知範囲を出る前に中断します。 |
| `alert_trap_detect` | ON | 罠感知範囲を出る前に警告します。 |

## 簡易自動破壊オプション / Easy Auto-Destroyer Options

最初の 3 項目は簡易自動破壊をいつ適用するか、以降は破壊から保護する対象です。`do_cmd_options_aux()` ではこのページだけ、保護系項目の前に注意文が表示されます。

| オプション | 初期値 | 解説 |
| --- | --- | --- |
| `destroy_items` | OFF | 簡易自動破壊を使います。 |
| `destroy_feeling` | OFF | 雰囲気鑑定時に自動破壊を適用します。 |
| `destroy_identify` | OFF | 鑑定時に自動破壊を適用します。 |
| `leave_worth` | ON | 価値があると分かっているアイテムを残します。 |
| `leave_equip` | OFF | 武器・防具を残します。 |
| `leave_chest` | ON | 未開封の箱を残します。 |
| `leave_wanted` | ON | 賞金首の死体/骨を残します。 |
| `leave_corpse` | OFF | 死体と骨を残します。 |
| `leave_junk` | OFF | がらくたを残します。 |
| `leave_special` | ON | 種族/職業で特別に必要なアイテムを残します。 |

## プレイ記録オプション / Play record Options

| オプション | 初期値 | 解説 |
| --- | --- | --- |
| `record_fix_art` | ON | 固定アーティファクトの入手を記録します。 |
| `record_rand_art` | ON | ランダムアーティファクトの入手を記録します。 |
| `record_destroy_uniq` | ON | ユニークモンスター撃破を記録します。 |
| `record_fix_quest` | ON | 固定クエスト達成を記録します。 |
| `record_rand_quest` | ON | ランダムクエスト達成を記録します。 |
| `record_maxdepth` | ON | 最深階更新を記録します。 |
| `record_stair` | ON | 帰還と階段移動を記録します。 |
| `record_buy` | ON | アイテム購入を記録します。 |
| `record_sell` | OFF | アイテム売却を記録します。 |
| `record_danger` | ON | HP 警告状態を記録します。 |
| `record_arena` | ON | 闘技場勝利を記録します。 |
| `record_ident` | ON | 初鑑定アイテムを記録します。 |
| `record_named_pet` | OFF | 名前付きペットの情報を記録します。 |

## 出生・自動セーブ・詐欺オプション

- 出生オプションはキャラクター作成後には通常変更できず、ゲーム中メニューでは閲覧のみです。スコアや難易度に関わる主要項目は [ゲームモード](GameModes) を参照してください。
- 自動セーブは `autosave_l`（新しい階へ入る時）と `autosave_t`（一定ターンごと）の 2 項目です。`F` で頻度を `0, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 25000` ターンの順に切り替えます。
- 詐欺オプションは `cheat_*` 系です。一度でも ON にすると `InnerGameData::add_no_score()` によりスコア登録対象外になります。

## 関連ページ

- [ゲームモード](GameModes)
- [鉄人オプション](Ironman)
- [自動拾い](Analysis-Autopick)
- [スコアの算出方法](Score)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/game-option/option-types-table.cpp`, `src/cmd-io/cmd-gameoption.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
