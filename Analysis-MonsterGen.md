# モンスター生成

[← 解析 / Analysis](Analysis)

## 概要

モンスターは (1) **フロア生成時の初期配置** と (2) **探索中の継続スポーン**（画面外での自然湧き）の2経路で生成される。どのモンスターが出るかは基本的に **現在の階（`dun_level`）** で決まり、ゲーム内経過日数に応じて格上（階層外＝out-of-depth, OOD）モンスターが混じるようになる。

## フロア生成時の初期配置

`cave-generator.cpp` がフロア生成の最後に配置数を決める。

```
配置数 = ダンジョンの min_monster_count_on_floor
配置数 = 配置数 × (フロア高 / MAX_HGT) × (フロア幅 / MAX_WID) + 1   （小さい階は減る。上限は元の値）
配置数 += randint1(8)
```

この回数だけ `alloc_monster()` を呼んで配置する（アイテム配置数も加算してループ）。

## 探索中の継続スポーン

`decide_alloc_monster()`（`src/world/world-turn-processor.cpp`）が毎ゲームターン判定する。

- `one_in_(ダンジョンの additional_monster_spawn_chance)` を引くと、**画面外（プレイヤーから視界+5マス以遠）に1体** を `alloc_monster` で配置する。
- **アリーナ内・クエスト内・phase out 中は湧かない**。
- 湧き頻度はダンジョンごとの `additional_monster_spawn_chance`（値が小さいほど頻繁）に依存する。

## 配置位置の決定（alloc_monster）

1. 最下層の**固定守護者**（`final_guardian`）が未討伐でその階なら最深部に配置。
2. プレイヤーから距離が `(min_dis, max_dis]` に入るランダムな空きグリッドを最大10000回試行して探す。
3. `randint1(5000) <= 階` の確率（＝階/5000）で **モンスターの大群（horde）** を発生させる。深い階ほど群れが出やすい。
4. それ以外は `place_random_monster`（グループ生成を許可）で1体（＋グループ）配置。

## どのモンスターが出るか（get_mon_num）

`get_mon_num()`（`src/monster/monster-list.cpp`）が階層に応じて抽選する。基準となる `max_level` は原則その階（`dun_level`）。

### 経過日数による階層外（OOD）モンスターの深化

長時間プレイするほど、現在の階より深いモンスターが混じるようになる（「nasty」生成）。

- **基準日**: `delay = √(max_level×10000) + max_level×5` から算出。深い階ほど基準日が遅い。目安は 1F=約5日 / 10F=約18日 / 30F=約34日 / 60F=約53日 / 90F=約69日。
- **経過日数** `over_days = max(0, 経過日数 − 基準日)`。
- **OOD発生確率** `chance_nasty = max(3, 25 − over_days/2)`。基準日直後は **1/25**、約44日後に上限 **1/3** まで上がる。
- 発生時、`max_level` を **`nasty_level = min(25, over_days/3)`** だけ引き上げる（+0 から約75日後に **+25** まで）。
- **迷路ダンジョン**（MAZE）は nasty 確率が上がり `max_level +3`。
- **悪夢モード**（ironman_nightmare）はさらに大きく OOD 化する（`max_level = 1 + max_level×MAX_DEPTH/randint1(MAX_DEPTH)`）。

### 抽選

- アロケーションテーブルから、`min_level ≤ 種族レベル ≤ max_level` の種族を出現確率 `prob2` で重み付け抽選。
- 除外されるもの: 討伐済みユニーク（分離ユニークは別個体を選択）、生成不可、`ONLY_ONE` で既に場にいる種族、選択不可種族など。
- **多重抽選で深いモンスターに偏る**: 40% で1回・50% で2回・10% で3回抽選し、その中で **最もレベルの高い** モンスターを採用する。

## グループ・大群の頭数（place_monster_group）

群れを作るモンスターは複数体で出現する。

```
extra = 0
種族レベル < 階 なら  extra = +randint1(階 − 種族レベル)
種族レベル > 階 なら  extra = −randint1(種族レベル − 階)
extra は ±9 で頭打ち
頭数 = randint1(10) + extra   （1〜32体にクランプ）
```

中心の周囲へ散布して配置する。格下（階より浅い）モンスターほど大群になりやすい。

## 護衛・分隊・変装（place_specific_monster）

- グループ許可時、種族が持つ **護衛（reinforce）** や **分隊（ESCORT フラグ）** のモンスターを周囲に配置する。
- `one_in_(333)` で **影による変装体（kage）** になる（`PM_NO_KAGE` 指定時は抑止）。

## 生成直後の状態（place_monster_one）

- **睡眠**: `PM_ALLOW_SLEEP` かつ種族の `sleep > 0` かつ非悪夢モードのとき、`csleep = sleep×2 + randint1(sleep×10)` で **眠った状態** で出現する。悪夢モードでは常に起きている。
- 個体ごとに速度がわずかに変動する。
- ユニークは `max_num`（多くは1体）まで。討伐済みユニークは再生成されない。

## まとめ

- 出現モンスターは基本「現在の階」で決まるが、**プレイ日数が経つほど格上（OOD）が混じる**（最大 +25 階相当、確率最大 1/3）。
- 多重抽選により、同じ階でも **やや深いモンスターへ偏る**。
- 群れ・護衛・大群により、1回の生成で複数体まとまって出ることがある。
- 生成時は種族の `sleep` に応じて眠っていることが多い（悪夢モードを除く）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/monster-floor/monster-generator.cpp`, `src/monster/monster-list.cpp`（get_mon_num）, `src/monster-floor/one-monster-placer.cpp`, `src/floor/cave-generator.cpp`, `src/world/world-turn-processor.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-05 12:40 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
