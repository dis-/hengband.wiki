# 常に特殊な部屋を生成

[← 鉄人オプション / Ironman Options](Ironman) ・ [スコアの算出方法 / Scoring](Score)

`ironman_rooms` は「(鉄人用)常に普通でない部屋を生成する」オプションです。

## 効果

- 部屋の生成が **グレーターヴォールト（Greater Vault）のみ** に限定されます（BEGINNER / CHAMELEON / SMALLEST 属性のないダンジョンの場合）。
- グレーターヴォールトは強力なモンスターと財宝が密集する、ゲーム内でも最高難度の部屋構造です。それが毎フロア出現します。
- 格上のモンスターに囲まれる危険と引き換えに、優れた戦利品を得る機会が増える、ハイリスク・ハイリターンなオプションです。
- [最小フロア](Ironman-SmallestFloor)（`ironman_smallest_floor`）併用時は、ヴォールトを収めるためフロアが 2×1 ブロックに拡張されます。

## スコアへの影響

難易度倍率（mult）に **+100** が加算されます（最大級の加点）。詳しくは [スコアの算出方法](Score) を参照してください。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/room/room-generator.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
