# 変愚蛮怒 データ仕様 Wiki / Hengband Data Reference

変愚蛮怒 (Hengband) のゲームデータ (`lib/edit/*.jsonc`) から自動生成した、日英併記のリファレンスです。

Bilingual (Japanese / English) reference tables auto-generated from Hengband's game data (`lib/edit/*.jsonc`).

## データ仕様 / Data Reference

- 🧬 **[種族 / Races](Races)** — 38 種族 / races
- 🧑‍🚀 **[職業 / Classes](Classes)** — 能力値・技能・魔法適性の職業補正
  - 🎓 **[クラス別魔法 / Class Magic](Class-Magic)** — 29 職業 / classes
- 🙂 **[性格 / Personalities](Personalities)** — 能力値・技能・内部フラグの性格補正
- 👹 **[モンスター / Monsters](Monsters)** — 1407 種 / entries
  - 🔤 [記号から / By symbol](Monsters-by-Symbol) ・ 🔎 [名前で検索 / By name](Monsters-by-Name)
- 🗡️ **[アイテム / Items](Items)** — 642
- 💎 **[アーティファクト / Artifacts](Artifacts)** — 270
- 🏰 **[ダンジョン / Dungeons](Dungeons)** — 21
- 📜 **[クエスト / Quests](Quests)** — 固定＋ランダム
- 🌲 **[地形 / Terrain](Terrain)** — 190
- ✨ **[呪文 / Spells](Spells)** — 13 領域 / realms
- 🏟️ **[アリーナ（テルモラ闘技場） / Telmora Arena](Arena)** — 対戦相手と報酬の一覧
- 🎮 **[ゲームモード / Game Modes](GameModes)** — 出生オプションと高難度モード
- ⚙️ **[ゲームオプション / Game Options](GameOptions)** — 入力・表示・ゲーム進行・記録設定
- 🛡️ **[鉄人オプション / Ironman Options](Ironman)** — 高難度オプション各種
  - [店を使用しない](Ironman-Shops) ・ [最小フロア](Ironman-SmallestFloor) ・ [アリーナフロア強制](Ironman-ForceArenaFloor) ・ [常に特殊な部屋](Ironman-Rooms) ・ [悪夢モード](Nightmare) ・ [帰還・上り階段なし](Ironman-Downward)

## 解析 / Analysis

- 🔬 **[解析 / Analysis](Analysis)** — ソースコードから再導出したゲーム内部仕様の解説（戦闘・モンスター・キャラクター・システム）
  - 🧮 [スコアの算出方法 / Scoring](Score) ・ 🗂️ [AttributeType 一覧](Analysis-AttributeTypes) ・ 🛡️ [プレイヤー耐性一覧](Resistances) ・ 🧬 [突然変異一覧](Mutations)

---

> 🤖 全ページ自動生成。手動編集しないでください（`tools/generate-wiki.mjs` で再生成）。
> All pages auto-generated — do not edit by hand (regenerate via `tools/generate-wiki.mjs`).
> 生成 / Generated: 2026-07-09 02:09 UTC · hengband `fb8802bf02`
