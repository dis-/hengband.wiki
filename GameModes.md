# ゲームモード / Game Modes

ここではキャラクター作成時の「出生オプション」（`GameOptionPage::BIRTH`）を、プレイ内容を大きく変えるゲームモードとして整理します。項目名・初期値は `src/game-option/option-types-table.cpp`、スコア倍率は `src/player/player-status.cpp` の `calc_score()`、キャラクターダンプ上の表示は `src/io-dump/character-dump.cpp` に基づきます。

説明文に `(*)` が付くものは出生時設定として扱われ、開始後に気軽に切り替える前提ではありません。難易度やスコアが変わる項目は、ハイスコア狙いの条件にも直結します。

## 一覧

| 分類 | オプション | 初期値 | 内容 | スコア影響 |
| --- | --- | --- | --- | --- |
| 世界 | `vanilla_town` | OFF | 元祖の街/クエストと荒野なし。街・荒野・クエスト構造をシンプルにする。 | なし |
| 世界 | `lite_town` | OFF | 小規模な街/荒野なし。荒野を使わない軽量な街構成。 | なし |
| 鉄人 | [`ironman_shops`](Ironman-Shops) | OFF | 店を使用しない。全店舗が常に施錠される。 | 倍率 +50 |
| 鉄人 | [`ironman_smallest_floor`](Ironman-SmallestFloor) | OFF | 常に非常に小さいフロアを生成。 | 倍率 +10 |
| 鉄人 | [`ironman_downward`](Ironman-Downward) | OFF | 帰還と上り階段なし。一方通行で潜る。 | 最終スコア ×2 |
| 鉄人 | [`ironman_force_arena_floor`](Ironman-ForceArenaFloor) | OFF | 常に空っぽのアリーナフロアを生成。 | 倍率 +20 |
| 鉄人 | [`ironman_rooms`](Ironman-Rooms) | OFF | 常に普通でない部屋を生成。 | 倍率 +100 |
| 鉄人 | [`ironman_nightmare`](Nightmare) | OFF | 悪夢モード。敵強化や各種悪夢効果が有効。 | 倍率 +100 |
| 操作/生成 | `left_hander` | OFF | 左利き。装備表示や主手/副手の表示が左右反転する。 | なし |
| 難易度 | `preserve_mode` | ON | 伝説のアイテムを取り逃しても再生成される。OFF では未鑑定で消えた固定アーティファクトも失われやすい。 | OFF で倍率 +10 |
| 生成 | `autoroller` | ON | 能力値にオートローラーを使用できる。 | OFF で倍率 +10 |
| 生成 | `autochara` | OFF | 体格/地位にオートローラーを使用する。 | なし |
| 拠点 | `powerup_home` | ON | 我が家を拡張する。OFF では我が家の容量が小さい。 | OFF で倍率 +50 |
| セーブ | `keep_savefile` | ON | 同一のセーブファイルでゲームを開始する。 | なし |
| AI | `smart_learn` | ON | モンスターは失敗を学習する。 | OFF で倍率 -20 |
| AI | `smart_cheat` | OFF | モンスターはプレイヤーの弱みを突く。 | ON で倍率 +30 |

## 鉄人モード

鉄人系オプションは高難度化の中心です。店なし、最小フロア、一方通行、常時アリーナ、特殊部屋、悪夢モードがあり、個別の挙動は [鉄人オプション](Ironman) と各詳細ページにまとめています。

- [店を使用しない](Ironman-Shops)
- [最小フロアの強制生成](Ironman-SmallestFloor)
- [帰還と上り階段なし](Ironman-Downward)
- [アリーナフロアの強制生成](Ironman-ForceArenaFloor)
- [常に特殊な部屋を生成](Ironman-Rooms)
- [悪夢モード](Nightmare)

## スコアに関わる設定

`calc_score()` では基準倍率 100 に対して、出生オプションの状態に応じた補正を加えます。鉄人系以外では、`preserve_mode` OFF、`autoroller` OFF、`powerup_home` OFF、`smart_learn` OFF、`smart_cheat` ON が倍率に影響します。`ironman_downward` は倍率加算ではなく、最終スコアを 2 倍にします。

詳しい計算順と式は [スコアの算出方法](Score) を参照してください。

## ダンプに表示される主なモード

キャラクターダンプでは、保存モード、街構成、鉄人系、アリーナフロア許可などが `[オプション設定]` に表示されます。`ironman_smallest_floor` が ON の場合、通常のフロアサイズ系設定は `IGNORED` として扱われます。

## 関連ページ

- [鉄人オプション](Ironman)
- [悪夢モード](Nightmare)
- [スコアの算出方法](Score)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/game-option/option-types-table.cpp`, `src/player/player-status.cpp`, `src/io-dump/character-dump.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
