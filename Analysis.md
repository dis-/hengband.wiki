# 解析 / Analysis

変愚蛮怒のソースコードを読んで分かる内部仕様を、項目ごとに解説します。旧 Wiki（`mars.kmc.gr.jp/~dis/heng_wiki` の「解析」）の内容を **現行ソースから再検証** して移植したものです。

| 項目 | 内容 |
| --- | --- |
| [会心の一撃](Analysis-Critical) | 近接・射撃のクリティカル判定式と威力倍率 |
| [経験値](Analysis-Experience) | レベルアップ閾値とモンスター撃破経験値の計算 |
| [攻撃回数](Analysis-Blows) | 近接の攻撃回数（num_blow）の決定ルール |

※ 順次追加中です。関連: [スコアの算出方法](Score) ・ [鉄人オプション](Ironman)。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `mars.kmc.gr.jp/~dis/heng_wiki` 解析/* を現行ソースで再検証）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 03:02 UTC · hengband `5ebae9734` · `tools/generate-wiki.mjs`
