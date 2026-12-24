# アーティファクト一覧 / Artifact List

**固定アーティファクト**は、ゲーム世界に一つだけ存在する伝説の武具・装飾品です。この表は変愚蛮怒に登場する271種の固定アーティファクトを定義し、それぞれのベースアイテム種別、出現階層（level）、希少度（rarity。値が大きいほど出現しにくい）、重量、売値、命中・ダメージ・AC補正、能力フラグ、発動能力を管理します。多くはトールキンやゼラズニイのアンバー・シリーズなどに由来する名を持ち、`INSTA_ART`（瞬間生成）フラグや専用のフレーバーテキストを備えています。武器には打撃ダイス（base_dice）と命中/ダメージ補正が、防具にはベースAC（base_ac）とAC補正が設定されます。

**Fixed artifacts** are the legendary, one-of-a-kind weapons and equipment of the game world. This table defines all 271 fixed artifacts in Hengband, governing each item's base-item type, native depth (level), rarity (higher = rarer), weight, value, to-hit/to-damage/AC bonuses, ability flags, and activation power. Many draw their names from Tolkien or Zelazny's Amber series, and carry the `INSTA_ART` (instant-generation) flag along with dedicated flavor text. Weapons carry damage dice (base_dice) plus to-hit/to-dam bonuses, while armor pieces carry a base AC (base_ac) and an AC bonus.

全 272 種をベースアイテムの種別(tval)ごとのページに分割しています。種別名をクリックで各ページへ、アーティファクト名をクリックで個別ページへ。 / 272 fixed artifacts, split into one page per base-item type (tval); artifact names link to per-artifact detail pages.

| 種別 / Type | tval | 種数 / Count |
| --- | --- | --- |
| [矢/Arrow](Artifacts-17-arrow) | 17 | [1](Artifacts-17-arrow) |
| [クロスボウの矢/Bolt](Artifacts-18-bolt) | 18 | [1](Artifacts-18-bolt) |
| [弓/Bow](Artifacts-19-bow) | 19 | [18](Artifacts-19-bow) |
| [シャベル/つるはし/Digger](Artifacts-20-digger) | 20 | [1](Artifacts-20-digger) |
| [鈍器/Hafted Weapon](Artifacts-21-hafted-weapon) | 21 | [36](Artifacts-21-hafted-weapon) |
| [長柄/斧/Polearm](Artifacts-22-polearm) | 22 | [32](Artifacts-22-polearm) |
| [刀剣/Sword](Artifacts-23-sword) | 23 | [74](Artifacts-23-sword) |
| [靴/Boots](Artifacts-30-boots) | 30 | [7](Artifacts-30-boots) |
| [籠手/Gloves](Artifacts-31-gloves) | 31 | [9](Artifacts-31-gloves) |
| [兜/Helm](Artifacts-32-helm) | 32 | [10](Artifacts-32-helm) |
| [冠/Crown](Artifacts-33-crown) | 33 | [4](Artifacts-33-crown) |
| [盾/Shield](Artifacts-34-shield) | 34 | [8](Artifacts-34-shield) |
| [クローク/Cloak](Artifacts-35-cloak) | 35 | [10](Artifacts-35-cloak) |
| [軽鎧/Soft Armor](Artifacts-36-soft-armor) | 36 | [13](Artifacts-36-soft-armor) |
| [重鎧/Hard Armor](Artifacts-37-hard-armor) | 37 | [13](Artifacts-37-hard-armor) |
| [ドラゴン・スケイルメイル/Dragon Scale Mail](Artifacts-38-dragon-scale-mail) | 38 | [5](Artifacts-38-dragon-scale-mail) |
| [光源/Lite](Artifacts-39-lite) | 39 | [9](Artifacts-39-lite) |
| [アミュレット/Amulet](Artifacts-40-amulet) | 40 | [13](Artifacts-40-amulet) |
| [指輪/Ring](Artifacts-45-ring) | 45 | [7](Artifacts-45-ring) |
| [エクスプレスカード/Express Card](Artifacts-50-express-card) | 50 | [1](Artifacts-50-express-card) |

---

> 🤖 このページは `lib/edit/ArtifactDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/ArtifactDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-12-24 04:21 UTC · hengband `6eb7c9624b` · `tools/generate-wiki.mjs`
