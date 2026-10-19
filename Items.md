# ベースアイテム一覧 / Base Item List

**ベースアイテム定義**は、変愚蛮怒に登場するすべての「素の」アイテム種別（全643種）を定義します。武器・防具・薬・巻物・魔法棒・杖・ロッド・指輪・アミュレット・魔法書・食料など、ゲーム内のあらゆる物品の基礎データがここに含まれます。各エントリは表示記号と色、種別（tval/sval）、出現階層と重量・売値、武器のダメージダイスや防具のAC、命中・ダメージ補正、そして能力フラグや発動能力を持ちます。エゴアイテムやアーティファクトは、これらのベースアイテムを土台として生成されます。

補足: 実データには全エントリに `symbol`（表示文字と色）フィールドが存在しますが、これはスキーマ (`BaseitemDefinitions.schema.json`) には未記載です。本表では `@symbol` 列として扱います。

**Baseitem definitions** describe every "plain" item kind in Hengband (643 in total). This is the foundational data for all in-game objects — weapons, armor, potions, scrolls, wands, staves, rods, rings, amulets, spellbooks, food and more. Each entry carries a display symbol and color, its type/subtype (tval/sval), its native depth, weight and cost, damage dice for weapons or AC for armor, plus-to-hit / plus-to-dam / plus-to-ac bonuses, and any innate ability flags or activation power. Ego items and artifacts are generated on top of these base items.

Note: every real entry contains a `symbol` field (display character + color) that is absent from the authoritative schema (`BaseitemDefinitions.schema.json`); it is surfaced here as the `@symbol` column.

全 643 種を種別(tval)ごとのページに分割しています。種別名をクリックで各ページへ。 / 643 base items, split into one page per item type (tval).

| 種別 / Type | tval | 種数 / Count |
| --- | --- | --- |
| [骨/Skeleton](Items-1-skeleton) | 1 | [8](Items-1-skeleton) |
| [空きビン/Bottle](Items-2-bottle) | 2 | [1](Items-2-bottle) |
| [がらくた/Junk](Items-3-junk) | 3 | [2](Items-3-junk) |
| [笛/Whistle](Items-4-whistle) | 4 | [1](Items-4-whistle) |
| [くさび/Spike](Items-5-spike) | 5 | [1](Items-5-spike) |
| [箱/Chest](Items-7-chest) | 7 | [8](Items-7-chest) |
| [人形/Magical Figurine](Items-8-magical-figurine) | 8 | [1](Items-8-magical-figurine) |
| [像/Statue](Items-9-statue) | 9 | [11](Items-9-statue) |
| [死体/Corpse/Remains](Items-10-corpse-remains) | 10 | [2](Items-10-corpse-remains) |
| [モンスター・ボール/Capture Ball](Items-11-capture-ball) | 11 | [1](Items-11-capture-ball) |
| [弾/Shots](Items-16-shots) | 16 | [3](Items-16-shots) |
| [矢/Arrows](Items-17-arrows) | 17 | [5](Items-17-arrows) |
| [クロスボウの矢/Bolts](Items-18-bolts) | 18 | [3](Items-18-bolts) |
| [弓/Bow](Items-19-bow) | 19 | [8](Items-19-bow) |
| [シャベル/つるはし/Digger](Items-20-digger) | 20 | [7](Items-20-digger) |
| [鈍器/Hafted Weapon](Items-21-hafted-weapon) | 21 | [20](Items-21-hafted-weapon) |
| [長柄/斧/Polearm](Items-22-polearm) | 22 | [26](Items-22-polearm) |
| [刀剣/Sword](Items-23-sword) | 23 | [32](Items-23-sword) |
| [靴/Boots](Items-30-boots) | 30 | [4](Items-30-boots) |
| [籠手/Gloves](Items-31-gloves) | 31 | [4](Items-31-gloves) |
| [兜/Helm](Items-32-helm) | 32 | [7](Items-32-helm) |
| [冠/Crown](Items-33-crown) | 33 | [4](Items-33-crown) |
| [盾/Shield](Items-34-shield) | 34 | [8](Items-34-shield) |
| [クローク/Cloak](Items-35-cloak) | 35 | [6](Items-35-cloak) |
| [軽鎧/Soft Armor](Items-36-soft-armor) | 36 | [18](Items-36-soft-armor) |
| [重鎧/Hard Armor](Items-37-hard-armor) | 37 | [20](Items-37-hard-armor) |
| [ドラゴン・スケイルメイル/Dragon Scale Mail](Items-38-dragon-scale-mail) | 38 | [13](Items-38-dragon-scale-mail) |
| [光源/Lite](Items-39-lite) | 39 | [12](Items-39-lite) |
| [アミュレット/Amulet](Items-40-amulet) | 40 | [31](Items-40-amulet) |
| [指輪/Ring](Items-45-ring) | 45 | [56](Items-45-ring) |
| [エクスプレスカード/Express Card](Items-50-express-card) | 50 | [1](Items-50-express-card) |
| [杖/Staff](Items-55-staff) | 55 | [33](Items-55-staff) |
| [魔法棒/Wand](Items-65-wand) | 65 | [32](Items-65-wand) |
| [ロッド/Rod](Items-66-rod) | 66 | [31](Items-66-rod) |
| [羊皮紙/Parchment](Items-69-parchment) | 69 | [8](Items-69-parchment) |
| [巻物/Scroll](Items-70-scroll) | 70 | [54](Items-70-scroll) |
| [薬/Potion](Items-75-potion) | 75 | [62](Items-75-potion) |
| [油つぼ/Flask](Items-77-flask) | 77 | [1](Items-77-flask) |
| [食料/Food](Items-80-food) | 80 | [27](Items-80-food) |
| [生命の魔法書/Life Spellbook](Items-90-life-spellbook) | 90 | [4](Items-90-life-spellbook) |
| [仙術の魔法書/Sorcery Spellbook](Items-91-sorcery-spellbook) | 91 | [4](Items-91-sorcery-spellbook) |
| [自然の魔法書/Nature Spellbook](Items-92-nature-spellbook) | 92 | [4](Items-92-nature-spellbook) |
| [カオスの魔法書/Chaos Spellbook](Items-93-chaos-spellbook) | 93 | [4](Items-93-chaos-spellbook) |
| [暗黒の魔法書/Death Spellbook](Items-94-death-spellbook) | 94 | [4](Items-94-death-spellbook) |
| [トランプの魔法書/Trump Spellbook](Items-95-trump-spellbook) | 95 | [4](Items-95-trump-spellbook) |
| [秘術の魔法書/Arcane Spellbook](Items-96-arcane-spellbook) | 96 | [4](Items-96-arcane-spellbook) |
| [匠の魔法書/Craft Spellbook](Items-97-craft-spellbook) | 97 | [4](Items-97-craft-spellbook) |
| [悪魔の魔法書/Daemon Spellbook](Items-98-daemon-spellbook) | 98 | [4](Items-98-daemon-spellbook) |
| [破邪の魔法書/Crusade Spellbook](Items-99-crusade-spellbook) | 99 | [4](Items-99-crusade-spellbook) |
| [歌集/Music Spellbook](Items-105-music-spellbook) | 105 | [4](Items-105-music-spellbook) |
| [武芸の書/Book of Kendo](Items-106-book-of-kendo) | 106 | [4](Items-106-book-of-kendo) |
| [呪術の魔法書/Hex Spellbook](Items-107-hex-spellbook) | 107 | [4](Items-107-hex-spellbook) |
| [金塊/Gold](Items-127-gold) | 127 | [19](Items-127-gold) |

---

> 🤖 このページは `lib/edit/BaseitemDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/BaseitemDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-10-19 12:41 UTC · hengband `c125b7fbc1` · `tools/generate-wiki.mjs`
