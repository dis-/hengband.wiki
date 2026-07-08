# 鉄人オプション / Ironman Options

鉄人（ironman）オプションは、キャラクター作成時にのみ設定できる高難度化オプション群です。いずれも取り消し不可（説明文の `(*)` 印）で、有効にするとゲームが大きく難しくなる代わりに [スコア](Score) 倍率が上がります。

| オプション | 効果 | スコア |
| --- | --- | --- |
| [店を使用しない](Ironman-Shops) (`ironman_shops`) | 全店舗が常に施錠、売買・鑑定不可 | 倍率 +50 |
| [最小フロアの強制生成](Ironman-SmallestFloor) (`ironman_smallest_floor`) | 常に最小サイズのフロアを生成 | 倍率 +10 |
| [アリーナフロアの強制生成](Ironman-ForceArenaFloor) (`ironman_force_arena_floor`) | 全ての階を空のアリーナフロアに | 倍率 +20 |
| [常に特殊な部屋を生成](Ironman-Rooms) (`ironman_rooms`) | 部屋が全てグレーターヴォールト | 倍率 +100 |
| [悪夢モード](Nightmare) (`ironman_nightmare`) | 敵の大幅強化・各種悪夢演出 | 倍率 +100 |
| [帰還と上り階段なし](Ironman-Downward) (`ironman_downward`) | 一方通行（下りのみ・帰還不可） | スコア ×2 |

各オプションの詳細は上記リンク先を参照してください。スコア倍率の仕組みは [スコアの算出方法](Score) にまとめています。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/game-option/option-types-table.cpp`（鉄人オプション定義））。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
