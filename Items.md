# ベースアイテム一覧 / Base Item List

**ベースアイテム定義**は、変愚蛮怒に登場するすべての「素の」アイテム種別（全643種）を定義します。武器・防具・薬・巻物・魔法棒・杖・ロッド・指輪・アミュレット・魔法書・食料など、ゲーム内のあらゆる物品の基礎データがここに含まれます。各エントリは表示記号と色、種別（tval/sval）、出現階層と重量・売値、武器のダメージダイスや防具のAC、命中・ダメージ補正、そして能力フラグや発動能力を持ちます。エゴアイテムやアーティファクトは、これらのベースアイテムを土台として生成されます。

補足: 実データには全エントリに `symbol`（表示文字と色）フィールドが存在しますが、これはスキーマ (`BaseitemDefinitions.schema.json`) には未記載です。本表では `@symbol` 列として扱います。

**Baseitem definitions** describe every "plain" item kind in Hengband (643 in total). This is the foundational data for all in-game objects — weapons, armor, potions, scrolls, wands, staves, rods, rings, amulets, spellbooks, food and more. Each entry carries a display symbol and color, its type/subtype (tval/sval), its native depth, weight and cost, damage dice for weapons or AC for armor, plus-to-hit / plus-to-dam / plus-to-ac bonuses, and any innate ability flags or activation power. Ego items and artifacts are generated on top of these base items.

Note: every real entry contains a `symbol` field (display character + color) that is absent from the authoritative schema (`BaseitemDefinitions.schema.json`); it is surfaced here as the `@symbol` column.

## 骨/Skeleton (tval 1)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 391 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-126.svg" width="10" height="16" alt="~" title="~ · White"> | 頭蓋骨の破片<br>Broken Skull | 骨/Skeleton | 1 | 0 | 0:1 | 1 | 0 | 1d1 | 0 |  | 0 |  |  |  |
| 392 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-126.svg" width="10" height="16" alt="~" title="~ · White"> | 骨の破片<br>Broken Bone | 骨/Skeleton | 2 | 0 | 0:1 | 2 | 0 | 1d1 | 0 |  | 0 |  |  |  |
| 394 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-126.svg" width="10" height="16" alt="~" title="~ · White"> | ネズミの骨<br>Rodent Skeleton | 骨/Skeleton | 3 | 1 | 1:1 | 10 | 0 | 1d1 | 0 |  | 0 |  |  |  |
| 393 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-126.svg" width="10" height="16" alt="~" title="~ · White"> | 犬の骨<br>Canine Skeleton | 骨/Skeleton | 4 | 1 | 1:1 | 10 | 0 | 1d1 | 0 |  | 0 |  |  |  |
| 398 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-126.svg" width="10" height="16" alt="~" title="~ · White"> | ノームの骨<br>Gnome Skeleton | 骨/Skeleton | 5 | 5 | 5:1 | 30 | 0 | 1d2 | 0 |  | 0 |  |  |  |
| 397 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-126.svg" width="10" height="16" alt="~" title="~ · White"> | エルフの骨<br>Elf Skeleton | 骨/Skeleton | 6 | 5 | 5:1 | 40 | 0 | 1d2 | 0 |  | 0 |  |  |  |
| 396 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-126.svg" width="10" height="16" alt="~" title="~ · White"> | ドワーフの骨<br>Dwarf Skeleton | 骨/Skeleton | 7 | 5 | 5:1 | 50 | 0 | 1d2 | 0 |  | 0 |  |  |  |
| 395 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-126.svg" width="10" height="16" alt="~" title="~ · White"> | 人間の骨<br>Human Skeleton | 骨/Skeleton | 8 | 5 | 5:1 | 60 | 0 | 1d2 | 0 |  | 0 |  |  |  |

## 空きビン/Bottle (tval 2)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 349 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-33.svg" width="10" height="16" alt="!" title="! · White"> | 空のビン<br>Empty Bottle | 空きビン/Bottle | 1 | 0 | 0:1 | 2 | 1 | 1d1 | 0 |  | 0 |  |  |  |

## がらくた/Junk (tval 3)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 389 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-126.svg" width="10" height="16" alt="~" title="~ · Red"> | 陶器のかけら<br>Shard of Pottery | がらくた/Junk | 3 | 0 | 0:1 | 5 | 0 | 1d1 | 0 |  | 0 |  |  |  |
| 390 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-126.svg" width="10" height="16" alt="~" title="~ · Red"> | 折れた棒<br>Broken Stick | がらくた/Junk | 6 | 0 | 0:1 | 3 | 0 | 1d1 | 0 |  | 0 |  |  |  |

## 笛/Whistle (tval 4)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 651 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-126.svg" width="10" height="16" alt="~" title="~ · Orange"> | 魔法の笛<br>Magic Whistle | 笛/Whistle | 1 | 15 | 15:2 | 3 | 1000 |  |  |  | 0 |  | ペット呼び寄せ/Whistle (call pet) |  |

## くさび/Spike (tval 5)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 345 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-126.svg" width="10" height="16" alt="~" title="~ · Light Gray"> | 鉄のくさび<br>Iron Spike | くさび/Spike | 0 | 1 | 1:1 | 10 | 1 | 1d1 | 0 |  | 0 |  |  |  |

## 箱/Chest (tval 7)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 344 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-38.svg" width="10" height="16" alt="&amp;" title="&amp; · Brown"> | あばかれた箱<br>Ruined chest | 箱/Chest | 0 | 0 | 75:2 | 250 | 0 |  |  |  | 0 |  |  |  |
| 338 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-38.svg" width="10" height="16" alt="&amp;" title="&amp; · Orange"> | 小さな木の箱<br>Small wooden chest | 箱/Chest | 1 | 5 | 5:2 | 250 | 20 | 2d3 | 0 |  | 0 |  |  |  |
| 340 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-38.svg" width="10" height="16" alt="&amp;" title="&amp; · Dark Gray"> | 小さな鉄の箱<br>Small iron chest | 箱/Chest | 2 | 25 | 25:2 | 300 | 100 | 2d4 | 0 |  | 0 |  |  |  |
| 342 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-38.svg" width="10" height="16" alt="&amp;" title="&amp; · Gray"> | 小さな鋼鉄の箱<br>Small steel chest | 箱/Chest | 3 | 45 | 45:2 | 500 | 200 | 2d4 | 0 |  | 0 |  |  |  |
| 339 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-38.svg" width="10" height="16" alt="&amp;" title="&amp; · Light Brown"> | 大きな木の箱<br>Large wooden chest | 箱/Chest | 5 | 15 | 15:2 | 500 | 60 | 2d5 | 0 |  | 0 |  |  |  |
| 341 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-38.svg" width="10" height="16" alt="&amp;" title="&amp; · Gray"> | 大きな鉄の箱<br>Large iron chest | 箱/Chest | 6 | 35 | 35:2 | 1000 | 150 | 2d6 | 0 |  | 0 |  |  |  |
| 343 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-38.svg" width="10" height="16" alt="&amp;" title="&amp; · Light Gray"> | 大きな鋼鉄の箱<br>Large steel chest | 箱/Chest | 7 | 55 | 55:2 | 1000 | 250 | 2d6 | 0 |  | 0 |  |  |  |
| 620 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-38.svg" width="10" height="16" alt="&amp;" title="&amp; · Yellow"> | おもちゃのカンヅメ<br>Can of Toys | 箱/Chest | 50 | 1 | 1:255 | 50 | 500000 |  |  |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |

## 人形/Magical Figurine (tval 8)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 567 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-96.svg" width="10" height="16" alt="`" title="` · Blue"> | #の人形<br>Magical Figurine of # | 人形/Magical Figurine | 0 | 32 | 15:6, 30:3, 65:1 | 50 | 100 | 1d1 | 0 |  | 0 |  |  |  |

## 像/Statue (tval 9)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 568 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-96.svg" width="10" height="16" alt="`" title="` · Brown"> | #の木の像<br>Wooden Statue of # | 像/Statue | 0 | 5 | 5:3 | 200 | 75 | 1d1 | 0 |  | 0 |  |  |  |
| 569 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-96.svg" width="10" height="16" alt="`" title="` · Light Brown"> | #の粘土像<br>Clay Statue of # | 像/Statue | 1 | 10 | 10:3 | 500 | 50 | 1d1 | 0 |  | 0 |  |  |  |
| 570 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-96.svg" width="10" height="16" alt="`" title="` · Gray"> | #の石像<br>Stone Statue of # | 像/Statue | 2 | 15 | 15:3 | 500 | 100 | 1d1 | 0 |  | 0 |  |  |  |
| 571 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-96.svg" width="10" height="16" alt="`" title="` · Dark Gray"> | #の鉄の像<br>Iron Statue of # | 像/Statue | 3 | 20 | 20:3 | 500 | 200 | 1d1 | 0 |  | 0 |  |  |  |
| 572 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-96.svg" width="10" height="16" alt="`" title="` · Orange"> | #の銅像<br>Copper Statue of # | 像/Statue | 4 | 25 | 25:3 | 500 | 500 | 1d1 | 0 |  | 0 |  |  |  |
| 573 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-96.svg" width="10" height="16" alt="`" title="` · Light Gray"> | #の銀の像<br>Silver Statue of # | 像/Statue | 5 | 30 | 30:3 | 500 | 1000 | 1d1 | 0 |  | 0 |  |  |  |
| 574 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-96.svg" width="10" height="16" alt="`" title="` · Yellow"> | #の金の像<br>Golden Statue of # | 像/Statue | 6 | 40 | 40:3 | 500 | 2500 | 1d1 | 0 |  | 0 |  |  |  |
| 575 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-96.svg" width="10" height="16" alt="`" title="` · White"> | #の象牙の像<br>Ivory Statue of # | 像/Statue | 7 | 45 | 45:3 | 500 | 2000 | 1d1 | 0 |  | 0 |  |  |  |
| 576 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-96.svg" width="10" height="16" alt="`" title="` · Light Blue"> | #のミスリル像<br>Mithril Statue of # | 像/Statue | 8 | 80 | 80:3 | 500 | 10000 | 1d1 | 0 |  | 0 |  |  |  |
| 577 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-96.svg" width="10" height="16" alt="`" title="` · Violet"> | #の装飾された像<br>Ornate Statue of # | 像/Statue | 9 | 50 | 50:3 | 500 | 5000 | 1d1 | 0 |  | 0 |  |  |  |
| 643 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-126.svg" width="10" height="16" alt="~" title="~ · Gray"> | #の写真<br>Photograph of # | 像/Statue | 50 | 0 | 0:255 | 1 | 0 | 1d1 | 0 |  | 0 |  |  |  |

## 死体/Corpse/Remains (tval 10)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 578 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-126.svg" width="10" height="16" alt="~" title="~ · White"> | の骨<br>Skeleton | 死体/Corpse/Remains | 0 | 1 | 1:2 | 20 | 0 | 1d1 | 0 |  | 0 |  |  |  |
| 579 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-black-126.svg" width="10" height="16" alt="~" title="~ · Black"> | の死体<br>Corpse | 死体/Corpse/Remains | 1 | 1 | 1:2 | 40 | 0 | 1d1 | 0 |  | 0 |  |  |  |

## モンスター・ボール/Capture Ball (tval 11)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 593 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-126.svg" width="10" height="16" alt="~" title="~ · Light Blue"> | モンスター・ボール#<br>Capture Ball# | モンスター・ボール/Capture Ball | 0 | 15 | 15:4 | 120 | 1000 | 1d1 | 0 |  | 0 |  | モンスター捕獲/Capture monster |  |

## 弾/Shots (tval 16)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 82 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-123.svg" width="10" height="16" alt="{" title="{ · Gray"> | 丸い小石<br>Rounded Pebble | 弾/Shots | 0 | 0 | 0:1 | 4 | 1 | 1d2 | 0 |  | 0 |  |  |  |
| 83 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-123.svg" width="10" height="16" alt="{" title="{ · Gray"> | 鉄弾<br>Iron Shot | 弾/Shots | 1 | 3 | 3:1 | 5 | 2 | 1d3 | 0 |  | 0 |  |  |  |
| 196 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-123.svg" width="10" height="16" alt="{" title="{ · Light Blue"> | ミスリルの弾<br>Mithril Shot | 弾/Shots | 2 | 25 | 30:3 | 5 | 15 | 4d3 | 0 |  | 0 | 酸で劣化しない, 冷気で劣化しない, 火炎で劣化しない, 電撃で劣化しない |  |  |

## 矢/Arrows (tval 17)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 78 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-123.svg" width="10" height="16" alt="{" title="{ · Light Brown"> | 矢<br>Arrow | 矢/Arrows | 1 | 3 | 3:1, 15:1 | 2 | 1 | 1d4 | 0 |  | 0 |  |  |  |
| 79 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-123.svg" width="10" height="16" alt="{" title="{ · Light Green"> | 追尾の矢<br>Seeker Arrow | 矢/Arrows | 2 | 55 | 55:3 | 2 | 20 | 6d4 | 0 |  | 0 | 酸で劣化しない, 冷気で劣化しない, 火炎で劣化しない, 電撃で劣化しない |  |  |
| 195 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-123.svg" width="10" height="16" alt="{" title="{ · Orange"> | 束矢<br>Sheaf Arrow | 矢/Arrows | 3 | 10 | 20:4, 40:2, 50:2 | 4 | 3 | 2d4 | 0 |  | 0 |  |  |  |
| 293 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-123.svg" width="10" height="16" alt="{" title="{ · Yellow"> | 細矢<br>Flight Arrow | 矢/Arrows | 4 | 3 | 3:2 | 1 | 1 | 1d3 | 0 |  | 0 |  |  |  |
| 613 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-123.svg" width="10" height="16" alt="{" title="{ · Light Brown"> | 矢<br>Black Arrow | 矢/Arrows | 10 | 35 |  | 2 | 1 | 1d4 | 0 |  | 0 | 即アーティファクト化 |  |  |

## クロスボウの矢/Bolts (tval 18)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 80 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-123.svg" width="10" height="16" alt="{" title="{ · Gray"> | クロスボウの矢<br>Bolt | クロスボウの矢/Bolts | 1 | 3 | 3:1, 25:1 | 3 | 2 | 1d5 | 0 |  | 0 |  |  |  |
| 81 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-123.svg" width="10" height="16" alt="{" title="{ · Light Blue"> | 追尾クロスボウの矢<br>Seeker Bolt | クロスボウの矢/Bolts | 2 | 65 | 65:4 | 3 | 25 | 6d5 | 0 |  | 0 | 酸で劣化しない, 冷気で劣化しない, 火炎で劣化しない, 電撃で劣化しない |  |  |
| 619 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-123.svg" width="10" height="16" alt="{" title="{ · White"> | 鋼鉄のクロスボウの矢<br>Steel Bolt | クロスボウの矢/Bolts | 3 | 10 | 25:4, 50:2, 60:2 | 4 | 10 | 3d5 | 0 |  | 0 |  |  |  |

## 弓/Bow (tval 19)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 77 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-125.svg" width="10" height="16" alt="}" title="} · Brown"> | スリング<br>Sling | 弓/Bow | 2 | 1 | 1:1 | 5 | 5 |  |  |  | 0 |  |  |  |
| 73 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-125.svg" width="10" height="16" alt="}" title="} · Light Brown"> | ショート・ボウ<br>Short Bow | 弓/Bow | 12 | 3 | 3:1 | 30 | 50 |  |  |  | 0 |  |  |  |
| 74 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-125.svg" width="10" height="16" alt="}" title="} · Light Brown"> | ロング・ボウ<br>Long Bow | 弓/Bow | 13 | 30 | 30:2, 40:2 | 40 | 400 |  |  |  | 0 |  |  |  |
| 75 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-125.svg" width="10" height="16" alt="}" title="} · Gray"> | ライト・クロスボウ<br>Light Crossbow | 弓/Bow | 23 | 10 | 10:1 | 110 | 140 |  |  |  | 0 |  |  |  |
| 76 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-125.svg" width="10" height="16" alt="}" title="} · Gray"> | ヘヴィ・クロスボウ<br>Heavy Crossbow | 弓/Bow | 24 | 30 | 30:2, 40:2 | 200 | 500 |  |  |  | 0 |  |  |  |
| 588 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-125.svg" width="10" height="16" alt="}" title="} · Red"> | 進化する銃<br>Gun | 弓/Bow | 50 | 15 |  | 100 | 1000 |  |  |  | 0 | 即アーティファクト化 |  |  |
| 671 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-125.svg" width="10" height="16" alt="}" title="} · Light Blue"> | ハープ<br>Harp | 弓/Bow | 51 | 20 |  | 0 | 2000 |  |  |  | 0 | 即アーティファクト化 |  |  |
| 622 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-125.svg" width="10" height="16" alt="}" title="} · Yellow"> | 弓<br>Yumi | 弓/Bow | 63 | 1 |  | 50 | 1000000 |  |  |  | 0 | 即アーティファクト化 |  |  |

## シャベル/つるはし/Digger (tval 20)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 84 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-92.svg" width="10" height="16" alt="\" title="\ · Gray"> | シャベル<br>Shovel | シャベル/つるはし/Digger | 1 | 1 | 5:16 | 60 | 10 | 1d2 | 0 |  | 1 | 採掘 |  |  |
| 85 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-92.svg" width="10" height="16" alt="\" title="\ · Light Green"> | ノームのシャベル<br>Gnomish Shovel | シャベル/つるはし/Digger | 2 | 20 | 15:4 | 60 | 100 | 1d2 | 0 |  | 2 | 採掘 |  |  |
| 86 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-92.svg" width="10" height="16" alt="\" title="\ · Light Blue"> | ドワーフのシャベル<br>Dwarven Shovel | シャベル/つるはし/Digger | 3 | 40 | 20:1 | 120 | 200 | 1d3 | 0 |  | 3 | 採掘 |  |  |
| 87 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-92.svg" width="10" height="16" alt="\" title="\ · Gray"> | つるはし<br>Pick | シャベル/つるはし/Digger | 4 | 5 | 10:16 | 150 | 50 | 1d3 | 0 |  | 1 | 採掘 |  |  |
| 88 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-92.svg" width="10" height="16" alt="\" title="\ · Green"> | オークのつるはし<br>Orcish Pick | シャベル/つるはし/Digger | 5 | 30 | 15:4 | 150 | 300 | 1d3 | 0 |  | 2 | 採掘 |  |  |
| 89 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-92.svg" width="10" height="16" alt="\" title="\ · Blue"> | ドワーフのつるはし<br>Dwarven Pick | シャベル/つるはし/Digger | 6 | 50 | 20:1 | 200 | 600 | 1d4 | 0 |  | 3 | 採掘 |  |  |
| 28 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-92.svg" width="10" height="16" alt="\" title="\ · Dark Gray"> | 戦闘用つるはし<br>Mattock | シャベル/つるはし/Digger | 7 | 50 | 30:1 | 250 | 700 | 1d8 | 0 |  | 2 | 採掘 |  |  |

## 鈍器/Hafted Weapon (tval 21)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 542 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-92.svg" width="10" height="16" alt="\" title="\ · Brown"> | 棍棒<br>Club | 鈍器/Hafted Weapon | 1 | 0 | 0:1 | 100 | 3 | 1d4 | 0 |  | 0 |  |  |  |
| 49 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-92.svg" width="10" height="16" alt="\" title="\ · Dark Gray"> | ムチ<br>Whip | 鈍器/Hafted Weapon | 2 | 3 | 3:1 | 30 | 30 | 1d6 | 0 |  | 0 |  |  |  |
| 54 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-92.svg" width="10" height="16" alt="\" title="\ · Light Brown"> | クォータースタッフ<br>Quarterstaff | 鈍器/Hafted Weapon | 3 | 10 | 10:1 | 150 | 200 | 1d9 | 0 |  | 0 |  |  |  |
| 539 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-92.svg" width="10" height="16" alt="\" title="\ · Brown"> | ヌンチャク<br>Nunchaku | 鈍器/Hafted Weapon | 4 | 10 | 10:2 | 60 | 120 | 2d3 | 0 |  | 0 |  |  |  |
| 53 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-92.svg" width="10" height="16" alt="\" title="\ · Dark Gray"> | メイス<br>Mace | 鈍器/Hafted Weapon | 5 | 5 | 5:1 | 120 | 130 | 2d4 | 0 |  | 0 |  |  |  |
| 48 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-92.svg" width="10" height="16" alt="\" title="\ · Dark Gray"> | 鎖つき鉄球<br>Ball-and-Chain | 鈍器/Hafted Weapon | 6 | 10 | 10:1 | 150 | 200 | 2d4 | 0 |  | 0 | 騎乗武器 |  |  |
| 541 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-92.svg" width="10" height="16" alt="\" title="\ · Light Brown"> | 錫杖<br>Jo Staff | 鈍器/Hafted Weapon | 7 | 10 | 10:2 | 70 | 200 | 1d7 | 0 |  | 0 |  |  |  |
| 55 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-92.svg" width="10" height="16" alt="\" title="\ · Dark Gray"> | ウォー・ハンマー<br>War Hammer | 鈍器/Hafted Weapon | 8 | 5 | 5:1 | 120 | 225 | 3d3 | 0 |  | 0 | 騎乗武器 |  |  |
| 529 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-92.svg" width="10" height="16" alt="\" title="\ · Brown"> | 三節棍<br>Three Piece Rod | 鈍器/Hafted Weapon | 11 | 15 | 15:3 | 120 | 350 | 3d3 | 0 |  | 0 |  |  |  |
| 52 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-92.svg" width="10" height="16" alt="\" title="\ · Dark Gray"> | モーニング・スター<br>Morning Star | 鈍器/Hafted Weapon | 12 | 10 | 10:1 | 150 | 396 | 2d6 | 0 |  | 0 |  |  |  |
| 50 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-92.svg" width="10" height="16" alt="\" title="\ · Dark Gray"> | フレイル<br>Flail | 鈍器/Hafted Weapon | 13 | 10 | 10:1 | 150 | 353 | 2d6 | 0 |  | 0 | 騎乗武器 |  |  |
| 540 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-92.svg" width="10" height="16" alt="\" title="\ · Light Brown"> | 六尺棒<br>Bo Staff | 鈍器/Hafted Weapon | 14 | 15 | 15:1 | 160 | 310 | 1d11 | 0 |  | 0 |  |  |  |
| 56 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-92.svg" width="10" height="16" alt="\" title="\ · Dark Gray"> | 鉛詰めメイス<br>Lead-Filled Mace | 鈍器/Hafted Weapon | 15 | 15 | 15:1 | 180 | 502 | 3d4 | 0 |  | 0 |  |  |  |
| 538 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-92.svg" width="10" height="16" alt="\" title="\ · Brown"> | 鉄棒<br>Tetsubo | 鈍器/Hafted Weapon | 16 | 25 | 15:2 | 190 | 570 | 2d7 | 0 |  | 0 |  |  |  |
| 51 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-92.svg" width="10" height="16" alt="\" title="\ · Yellow"> | ヘヴィ・フレイル<br>Two-Handed Flail | 鈍器/Hafted Weapon | 18 | 45 | 20:1 | 280 | 590 | 3d6 | 0 |  | 0 |  |  |  |
| 399 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-92.svg" width="10" height="16" alt="\" title="\ · Dark Gray"> | グレート・ハンマー<br>Great Hammer | 鈍器/Hafted Weapon | 19 | 45 | 30:3 | 300 | 350 | 4d6 | 0 |  | 0 |  |  |  |
| 57 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-92.svg" width="10" height="16" alt="\" title="\ · Violet"> | 粉砕のメイス<br>Mace of Disruption | 鈍器/Hafted Weapon | 20 | 80 | 80:8 | 400 | 4300 | 5d8 | 0 |  | 0 | SLAY_UNDEAD |  |  |
| 581 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-92.svg" width="10" height="16" alt="\" title="\ · Yellow"> | 魔術師の杖<br>Wizardstaff | 鈍器/Hafted Weapon | 21 | 25 | 25:4, 50:4 | 40 | 4000 | 1d2 | 0 |  | 0 | DEC_MANA |  |  |
| 498 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-92.svg" width="10" height="16" alt="\" title="\ · Dark Gray"> | 冥界の大鉄杖<br>Mighty Hammer | 鈍器/Hafted Weapon | 50 | 15 |  | 200 | 1000 | 3d9 | 0 |  | 0 | 即アーティファクト化, 騎乗武器 |  |  |
| 621 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-92.svg" width="10" height="16" alt="\" title="\ · Yellow"> | 棒<br>Stick | 鈍器/Hafted Weapon | 63 | 1 |  | 333 | 1000000 |  |  |  | 0 | 即アーティファクト化 |  |  |

## 長柄/斧/Polearm (tval 22)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 533 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | ハチェット<br>Hatchet | 長柄/斧/Polearm | 1 | 5 | 5:3 | 60 | 120 | 1d5 | 0 |  | 0 |  |  |  |
| 64 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | スピア<br>Spear | 長柄/斧/Polearm | 2 | 5 | 5:1 | 50 | 36 | 1d6 | 0 |  | 0 | 騎乗武器 |  |  |
| 537 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | 鎌<br>Sickle | 長柄/斧/Polearm | 3 | 5 | 5:3 | 70 | 110 | 2d3 | 0 |  | 0 |  |  |  |
| 62 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | オウル・パイク<br>Awl-Pike | 長柄/斧/Polearm | 4 | 10 | 10:1 | 160 | 340 | 1d8 | 0 |  | 0 |  |  |  |
| 65 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-47.svg" width="10" height="16" alt="/" title="/ · Yellow"> | トライデント<br>Trident | 長柄/斧/Polearm | 5 | 5 | 5:1 | 70 | 120 | 1d8 | 0 |  | 0 | 騎乗武器 |  |  |
| 551 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | フォシャール<br>Fauchard | 長柄/斧/Polearm | 6 | 10 | 10:2 | 155 | 301 | 1d10 | 0 |  | 0 | 騎乗武器 |  |  |
| 543 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-47.svg" width="10" height="16" alt="/" title="/ · White"> | ブロード・スピア<br>Broad Spear | 長柄/斧/Polearm | 7 | 10 | 10:1 | 100 | 240 | 1d9 | 0 |  | 0 | 騎乗武器 |  |  |
| 63 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | パイク<br>Pike | 長柄/斧/Polearm | 8 | 15 | 10:1 | 160 | 358 | 2d5 | 0 |  | 0 |  |  |  |
| 550 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | 薙刀<br>Naginata | 長柄/斧/Polearm | 9 | 15 | 15:2 | 150 | 408 | 2d6 | 0 |  | 0 |  |  |  |
| 59 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | ビークド・アックス<br>Beaked Axe | 長柄/斧/Polearm | 10 | 15 | 15:1 | 120 | 408 | 2d6 | 0 |  | 0 |  |  |  |
| 70 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | ブロード・アックス<br>Broad Axe | 長柄/斧/Polearm | 11 | 15 | 15:1 | 130 | 304 | 2d6 | 0 |  | 0 |  |  |  |
| 58 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-47.svg" width="10" height="16" alt="/" title="/ · Light Blue"> | ルツェルン・ハンマー<br>Lucerne Hammer | 長柄/斧/Polearm | 12 | 10 | 10:1 | 120 | 376 | 2d5 | 0 |  | 0 |  |  |  |
| 60 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | グレイブ<br>Glaive | 長柄/斧/Polearm | 13 | 20 | 15:1 | 190 | 363 | 2d6 | 0 |  | 0 | 騎乗武器 |  |  |
| 532 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | ラジャタン<br>Lajatang | 長柄/斧/Polearm | 14 | 25 | 15:2 | 175 | 330 | 2d7 | 0 |  | 0 |  |  |  |
| 61 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | ハルベルト<br>Halberd | 長柄/斧/Polearm | 15 | 25 | 15:1 | 190 | 430 | 3d5 | 0 |  | 0 |  |  |  |
| 552 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | ギザルム<br>Guisarme | 長柄/斧/Polearm | 16 | 10 | 10:1 | 165 | 320 | 2d5 | 0 |  | 0 |  |  |  |
| 71 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | 大鎌<br>Scythe | 長柄/斧/Polearm | 17 | 45 | 20:1 | 250 | 800 | 5d3 | 0 |  | 0 |  |  |  |
| 66 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | ランス<br>Lance | 長柄/斧/Polearm | 20 | 10 | 10:1 | 300 | 230 | 2d8 | 0 |  | 0 | 騎乗武器 |  |  |
| 68 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | バトル・アックス<br>Battle Axe | 長柄/斧/Polearm | 22 | 15 | 15:1 | 170 | 334 | 2d8 | 0 |  | 0 |  |  |  |
| 67 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | グレート・アックス<br>Great Axe | 長柄/斧/Polearm | 25 | 40 | 20:1 | 230 | 500 | 4d4 | 0 |  | 0 |  |  |  |
| 528 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-47.svg" width="10" height="16" alt="/" title="/ · Orange"> | 三叉槍<br>Trifurcate Spear | 長柄/斧/Polearm | 26 | 35 | 20:3 | 140 | 400 | 2d9 | 0 |  | 0 | 騎乗武器 |  |  |
| 69 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-47.svg" width="10" height="16" alt="/" title="/ · Dark Gray"> | ロッホアーバー・アックス<br>Lochaber Axe | 長柄/斧/Polearm | 28 | 45 | 20:1 | 250 | 750 | 3d8 | 0 |  | 0 |  |  |  |
| 553 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-47.svg" width="10" height="16" alt="/" title="/ · Gray"> | ヘヴィ・ランス<br>Heavy Lance | 長柄/斧/Polearm | 29 | 43 | 30:4 | 400 | 700 | 4d8 | 0 |  | 0 | 騎乗武器 |  |  |
| 72 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-47.svg" width="10" height="16" alt="/" title="/ · Red"> | 切り裂きの大鎌<br>Scythe of Slicing | 長柄/斧/Polearm | 30 | 60 | 60:4 | 250 | 3500 | 8d4 | 0 |  | 0 | 騎乗武器 |  |  |
| 615 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-47.svg" width="10" height="16" alt="/" title="/ · Light Blue"> | 釣り竿<br>Fishingpole | 長柄/斧/Polearm | 40 | 10 |  | 30 | 30 | 1d1 | 0 |  | 0 | 即アーティファクト化 |  |  |
| 594 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-47.svg" width="10" height="16" alt="/" title="/ · Light Red"> | 死の大鎌<br>Death Scythe | 長柄/斧/Polearm | 50 | 70 | 70:6 | 350 | 10000 | 10d10 | 0 | (-50,+30) | 0 | 切れ味, 呪い, HEAVY_CURSE, SLAY_DRAGON, SLAY_ANIMAL, 邪悪倍打, SLAY_HUMAN, VAMPIRIC, SLAY_UNDEAD, SLAY_DEMON, SLAY_TROLL, SLAY_GIANT, SLAY_ORC, BRAND_FIRE, BRAND_ELEC, BRAND_COLD, BRAND_ACID, BRAND_POIS, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない, 騎乗武器 |  |  |

## 刀剣/Sword (tval 23)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 30 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Dark Gray"> | 折れたダガー<br>Broken Dagger | 刀剣/Sword | 1 | 0 | 0:1 | 5 | 1 | 1d1 | 0 | (-2,-4) | 0 |  |  |  |
| 47 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Dark Gray"> | 折れた剣<br>Broken Sword | 刀剣/Sword | 2 | 0 | 0:1 | 30 | 2 | 1d2 | 0 | (-2,-4) | 0 |  |  |  |
| 43 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | ダガー<br>Dagger | 刀剣/Sword | 4 | 0 | 0:1, 20:1 | 12 | 10 | 1d4 | 0 |  | 0 |  |  |  |
| 38 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | マン・ゴーシュ<br>Main Gauche | 刀剣/Sword | 5 | 3 | 3:1 | 30 | 25 | 1d5 | 0 |  | 0 | SUPPORTIVE |  |  |
| 525 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | 短刀<br>Tanto | 刀剣/Sword | 6 | 3 | 3:2 | 20 | 30 | 1d5 | 0 |  | 0 |  |  |  |
| 44 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | レイピア<br>Rapier | 刀剣/Sword | 7 | 5 | 5:1 | 40 | 42 | 1d6 | 0 |  | 0 |  |  |  |
| 46 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | スモール・ソード<br>Small Sword | 刀剣/Sword | 8 | 5 | 5:1 | 75 | 48 | 1d6 | 0 |  | 0 |  |  |  |
| 554 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-124.svg" width="10" height="16" alt="&#124;" title="&#124; · White"> | バゼラード<br>Basillard | 刀剣/Sword | 9 | 10 | 10:3 | 80 | 220 | 1d8 | 0 |  | 0 |  |  |  |
| 35 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | ショート・ソード<br>Short Sword | 刀剣/Sword | 10 | 5 | 5:1 | 80 | 90 | 1d7 | 0 |  | 0 |  |  |  |
| 45 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | サーベル<br>Sabre | 刀剣/Sword | 11 | 5 | 5:1 | 50 | 50 | 1d7 | 0 |  | 0 | 騎乗武器 |  |  |
| 39 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | カットラス<br>Cutlass | 刀剣/Sword | 12 | 5 | 5:1 | 110 | 85 | 1d7 | 0 |  | 0 |  |  |  |
| 549 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | 脇差し<br>Wakizashi | 刀剣/Sword | 13 | 10 | 10:3 | 90 | 210 | 2d4 | 0 |  | 0 | SUPPORTIVE |  |  |
| 544 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | コペシュ<br>Khopesh | 刀剣/Sword | 14 | 10 | 10:2 | 130 | 190 | 2d4 | 0 |  | 0 |  |  |  |
| 33 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | タルワール<br>Tulwar | 刀剣/Sword | 15 | 5 | 5:1 | 100 | 200 | 2d4 | 0 |  | 0 | 騎乗武器 |  |  |
| 34 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | ブロード・ソード<br>Broad Sword | 刀剣/Sword | 16 | 10 | 10:1, 15:1 | 150 | 255 | 2d5 | 0 |  | 0 | 騎乗武器 |  |  |
| 42 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | ロング・ソード<br>Long Sword | 刀剣/Sword | 17 | 10 | 10:1, 20:1 | 130 | 300 | 2d5 | 0 |  | 0 | 騎乗武器 |  |  |
| 32 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | シミター<br>Scimitar | 刀剣/Sword | 18 | 10 | 10:1 | 130 | 250 | 2d5 | 0 |  | 0 |  |  |  |
| 555 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Gray"> | 忍者刀<br>Ninjato | 刀剣/Sword | 19 | 10 | 10:3 | 100 | 265 | 1d9 | 0 |  | 0 |  |  |  |
| 41 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | カタナ<br>Katana | 刀剣/Sword | 20 | 20 | 15:1 | 120 | 400 | 3d4 | 0 |  | 0 |  |  |  |
| 31 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | バスタード・ソード<br>Bastard Sword | 刀剣/Sword | 21 | 15 | 15:1 | 140 | 350 | 3d4 | 0 |  | 0 |  |  |  |
| 548 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | 青龍刀<br>Falchion | 刀剣/Sword | 22 | 40 | 30:3 | 240 | 500 | 4d5 | 0 |  | 0 | 騎乗武器 |  |  |
| 546 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | クレイモア<br>Claymore | 刀剣/Sword | 23 | 40 | 30:2 | 200 | 600 | 2d8 | 0 |  | 0 |  |  |  |
| 547 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | エスパドン<br>Espadon | 刀剣/Sword | 24 | 40 | 30:3 | 200 | 600 | 2d9 | 0 |  | 0 |  |  |  |
| 37 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | グレート・ソード<br>Two-Handed Sword | 刀剣/Sword | 25 | 30 | 20:1, 40:1 | 200 | 775 | 3d6 | 0 |  | 0 |  |  |  |
| 545 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | フランベルジュ<br>Flamberge | 刀剣/Sword | 26 | 40 | 30:2 | 230 | 600 | 3d7 | 0 |  | 0 |  |  |  |
| 29 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Light Gray"> | 野太刀<br>No-dachi | 刀剣/Sword | 27 | 35 | 20:3 | 190 | 579 | 5d4 | 0 |  | 0 |  |  |  |
| 40 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Red"> | 首切りソード<br>Executioner's Sword | 刀剣/Sword | 28 | 40 | 20:1 | 260 | 850 | 4d5 | 0 |  | 0 |  |  |  |
| 524 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-124.svg" width="10" height="16" alt="&#124;" title="&#124; · White"> | ツヴァイハンダー<br>Zweihander | 刀剣/Sword | 29 | 40 | 30:3 | 280 | 580 | 4d6 | 0 |  | 0 |  |  |  |
| 36 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Violet"> | カオス・ブレード<br>Blade of Chaos | 刀剣/Sword | 30 | 70 | 70:8 | 180 | 4000 | 6d5 | 0 |  | 0 | 耐カオス |  |  |
| 565 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-124.svg" width="10" height="16" alt="&#124;" title="&#124; · White"> | ダイヤモンド・エッジ<br>Diamond Edge | 刀剣/Sword | 31 | 90 | 90:16 | 150 | 50000 | 7d5 | 0 | (+10,+10) | 4 | 切れ味, 採掘 |  |  |
| 592 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Green"> | 毒針<br>Poison Needle | 刀剣/Sword | 32 | 0 | 30:6 | 5 | 2000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 635 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-124.svg" width="10" height="16" alt="&#124;" title="&#124; · Yellow"> | 隼の剣<br>Falcon Sword | 刀剣/Sword | 33 | 55 | 65:8 | 30 | 3500 | 1d6 | 0 |  | 1 | BLOWS |  |  |

## 靴/Boots (tval 30)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 91 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-93.svg" width="10" height="16" alt="]" title="] · Light Brown"> | 軟革ブーツ<br>Pair of Soft Leather Boots | 靴/Boots | 2 | 3 | 3:1 | 20 | 7 | 1d1 | 2 |  | 0 |  |  |  |
| 92 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-93.svg" width="10" height="16" alt="]" title="] · Light Brown"> | 硬革ブーツ<br>Pair of Hard Leather Boots | 靴/Boots | 3 | 5 | 5:1 | 40 | 12 | 1d1 | 3 |  | 0 |  |  |  |
| 585 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-93.svg" width="10" height="16" alt="]" title="] · Light Green"> | ドラゴン・ブーツ<br>Pair of Dragon Boots | 靴/Boots | 4 | 60 | 40:5, 60:5 | 60 | 10000 | 1d3 | 5 | [+10] | 0 | 酸で劣化しない, 火炎で劣化しない, 電撃で劣化しない, 冷気で劣化しない |  |  |
| 93 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-93.svg" width="10" height="16" alt="]" title="] · Gray"> | 鉄鋲底の靴<br>Pair of Metal Shod Boots | 靴/Boots | 6 | 20 | 15:1 | 80 | 50 | 1d1 | 6 |  | 0 |  |  |  |

## 籠手/Gloves (tval 31)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 125 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-93.svg" width="10" height="16" alt="]" title="] · Light Brown"> | 革グローブ<br>Set of Leather Gloves | 籠手/Gloves | 1 | 1 | 1:1 | 5 | 3 |  | 1 |  | 0 |  |  |  |
| 126 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-93.svg" width="10" height="16" alt="]" title="] · Light Brown"> | ガントレット<br>Set of Gauntlets | 籠手/Gloves | 2 | 10 | 10:1 | 25 | 35 | 1d1 | 2 |  | 0 |  |  |  |
| 584 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-93.svg" width="10" height="16" alt="]" title="] · Light Green"> | ドラゴン・グローブ<br>Set of Dragon Gloves | 籠手/Gloves | 3 | 60 | 40:5, 60:5 | 30 | 10000 | 1d3 | 4 | [+10] | 0 | 酸で劣化しない, 火炎で劣化しない, 電撃で劣化しない, 冷気で劣化しない |  |  |
| 127 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-93.svg" width="10" height="16" alt="]" title="] · Light Gray"> | セスタス<br>Set of Cesti | 籠手/Gloves | 5 | 50 | 20:1 | 40 | 100 | 1d1 | 5 |  | 0 |  |  |  |

## 兜/Helm (tval 32)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 94 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-93.svg" width="10" height="16" alt="]" title="] · Brown"> | 硬革帽子<br>Hard Leather Cap | 兜/Helm | 2 | 3 | 3:1 | 15 | 12 |  | 2 |  | 0 |  |  |  |
| 95 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-93.svg" width="10" height="16" alt="]" title="] · Gray"> | 金属帽子<br>Metal Cap | 兜/Helm | 3 | 10 | 10:1 | 20 | 30 | 1d1 | 3 |  | 0 |  |  |  |
| 562 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-93.svg" width="10" height="16" alt="]" title="] · Gray"> | 陣笠<br>Jingasa | 兜/Helm | 4 | 15 | 15:2 | 30 | 60 | 1d2 | 4 |  | 0 |  |  |  |
| 96 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-93.svg" width="10" height="16" alt="]" title="] · Gray"> | 鉄ヘルメット<br>Iron Helm | 兜/Helm | 5 | 20 | 15:1 | 75 | 75 | 1d3 | 5 |  | 0 |  |  |  |
| 97 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-93.svg" width="10" height="16" alt="]" title="] · Light Gray"> | 鋼鉄ヘルメット<br>Steel Helm | 兜/Helm | 6 | 40 | 20:1 | 60 | 200 | 1d3 | 6 |  | 0 |  |  |  |
| 413 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-93.svg" width="10" height="16" alt="]" title="] · Light Green"> | ドラゴン・ヘルム<br>Dragon Helm | 兜/Helm | 7 | 60 | 40:5, 60:5 | 50 | 10000 | 1d3 | 8 | [+10] | 0 | 酸で劣化しない, 火炎で劣化しない, 電撃で劣化しない, 冷気で劣化しない |  |  |
| 560 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-93.svg" width="10" height="16" alt="]" title="] · Dark Gray"> | 星兜<br>Kabuto | 兜/Helm | 8 | 35 | 20:3 | 80 | 300 | 1d2 | 7 |  | 0 |  |  |  |

## 冠/Crown (tval 33)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 98 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-93.svg" width="10" height="16" alt="]" title="] · Gray"> | 鉄冠<br>Iron Crown | 冠/Crown | 10 | 40 | 15:1 | 20 | 500 | 1d1 | 0 |  | 0 |  |  |  |
| 99 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-93.svg" width="10" height="16" alt="]" title="] · Yellow"> | 金の冠<br>Golden Crown | 冠/Crown | 11 | 45 | 25:1 | 30 | 1000 | 1d1 | 0 |  | 0 | 酸で劣化しない |  |  |
| 100 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-93.svg" width="10" height="16" alt="]" title="] · Violet"> | 宝冠<br>Jewel Encrusted Crown | 冠/Crown | 12 | 50 | 50:1 | 40 | 2000 | 1d1 | 0 |  | 0 | 酸で劣化しない |  |  |
| 499 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-93.svg" width="10" height="16" alt="]" title="] · Dark Gray"> | 堂々たる鉄冠<br>Massive Iron Crown | 冠/Crown | 50 | 44 |  | 20 | 1000 | 1d1 | 0 |  | 0 | 即アーティファクト化 |  |  |

## 盾/Shield (tval 34)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 128 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-41.svg" width="10" height="16" alt=")" title=") · Light Brown"> | 革製スモール・シールド<br>Small Leather Shield | 盾/Shield | 2 | 3 | 3:1 | 50 | 15 | 1d1 | 3 |  | 0 |  |  |  |
| 130 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-41.svg" width="10" height="16" alt=")" title=") · Gray"> | 金属製スモール・シールド<br>Small Metal Shield | 盾/Shield | 3 | 10 | 10:1 | 65 | 40 | 1d2 | 5 |  | 0 |  |  |  |
| 129 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-41.svg" width="10" height="16" alt=")" title=") · Light Brown"> | 革製ラージ・シールド<br>Large Leather Shield | 盾/Shield | 4 | 15 | 15:1 | 100 | 100 | 1d2 | 6 |  | 0 |  |  |  |
| 131 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-41.svg" width="10" height="16" alt=")" title=") · Gray"> | 金属製ラージ・シールド<br>Large Metal Shield | 盾/Shield | 5 | 20 | 20:1 | 120 | 200 | 1d3 | 8 |  | 0 |  |  |  |
| 414 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-91.svg" width="10" height="16" alt="[" title="[ · Light Green"> | ドラゴン・シールド<br>Dragon Shield | 盾/Shield | 6 | 60 | 40:5, 60:5 | 100 | 10000 | 1d3 | 8 | [+10] | 0 | 酸で劣化しない, 火炎で劣化しない, 電撃で劣化しない, 冷気で劣化しない |  |  |
| 627 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-41.svg" width="10" height="16" alt=")" title=") · Light Gray"> | ナイト・シールド<br>Knight's Shield | 盾/Shield | 7 | 40 | 25:2 | 160 | 250 | 1d6 | 10 |  | 0 |  |  |  |
| 122 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-91.svg" width="10" height="16" alt="[" title="[ · Light Blue"> | ミラー・シールド<br>Mirror Shield | 盾/Shield | 10 | 70 | 40:8 | 100 | 10000 | 1d1 | 10 | [+10] | 0 | 酸で劣化しない, 反射 |  |  |
| 612 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-42.svg" width="10" height="16" alt="*" title="* · Blue"> | 鏡<br>Mirror | 盾/Shield | 50 | 65 |  | 50 | 10000 | 1d1 | 0 | [+10] | 0 | 酸で劣化しない, 反射, 即アーティファクト化 |  |  |

## クローク/Cloak (tval 35)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 123 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-40.svg" width="10" height="16" alt="(" title="( · Green"> | クローク<br>Cloak | クローク/Cloak | 1 | 1 | 1:1, 20:1 | 10 | 3 |  | 1 |  | 0 |  |  |  |
| 90 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-40.svg" width="10" height="16" alt="(" title="( · Light Green"> | エルフのクローク<br>Elven Cloak | クローク/Cloak | 2 | 30 | 30:4 | 5 | 1500 |  | 4 | [+4] | 1 | 酸で劣化しない, 冷気で劣化しない, 火炎で劣化しない, 電撃で劣化しない, STEALTH, 探索 |  |  |
| 531 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-40.svg" width="10" height="16" alt="(" title="( · Light Gray"> | 毛皮のクローク<br>Fur Cloak | クローク/Cloak | 3 | 20 | 20:2, 30:2 | 30 | 200 |  | 3 |  | 0 |  |  |  |
| 672 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-40.svg" width="10" height="16" alt="(" title="( · Gray"> | 魔法を防ぐクローク<br>Cloak of Magic Resistance | クローク/Cloak | 4 | 20 | 20:4, 50:4 | 10 | 2500 |  | 1 |  | 0 | RES_CURSE |  |  |
| 611 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-40.svg" width="10" height="16" alt="(" title="( · Light Gray"> | 天上のクローク<br>Ethereal Cloak | クローク/Cloak | 5 | 50 | 25:8, 50:4 | 0 | 2500 |  | 0 | [+10] | 0 | LEVITATION, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 124 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-40.svg" width="10" height="16" alt="(" title="( · Dark Gray"> | 影のクローク<br>Shadow Cloak | クローク/Cloak | 6 | 60 | 30:5, 60:5 | 5 | 7500 |  | 6 | [+4] | 0 | 耐暗黒, 耐閃光 |  |  |

## 軽鎧/Soft Armor (tval 36)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 580 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-126.svg" width="10" height="16" alt="~" title="~ · White"> | Ｔシャツ<br>T-shirt | 軽鎧/Soft Armor | 0 | 1 | 1:255 | 10 | 0 | 1d1 | 1 |  | 0 |  |  |  |
| 102 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-40.svg" width="10" height="16" alt="(" title="( · Dark Gray"> | 汚れたボロ服<br>Filthy Rag | 軽鎧/Soft Armor | 1 | 0 | 0:1 | 20 | 1 |  | 1 | [-1] | 0 |  |  |  |
| 101 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-40.svg" width="10" height="16" alt="(" title="( · Blue"> | ローブ<br>Robe | 軽鎧/Soft Armor | 2 | 1 | 1:1, 50:1 | 20 | 4 |  | 2 |  | 0 |  |  |  |
| 558 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-40.svg" width="10" height="16" alt="(" title="( · White"> | 紙甲<br>Paper Armour | 軽鎧/Soft Armor | 3 | 5 | 7:2 | 30 | 50 | 1d1 | 4 |  | 0 |  |  |  |
| 103 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-40.svg" width="10" height="16" alt="(" title="( · Light Brown"> | 軟革よろい<br>Soft Leather Armour | 軽鎧/Soft Armor | 4 | 3 | 3:1 | 80 | 18 |  | 4 |  | 0 |  |  |  |
| 104 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-40.svg" width="10" height="16" alt="(" title="( · Light Brown"> | 鋲付軟革よろい<br>Soft Studded Leather | 軽鎧/Soft Armor | 5 | 3 | 3:1 | 90 | 35 | 1d1 | 5 |  | 0 |  |  |  |
| 105 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-40.svg" width="10" height="16" alt="(" title="( · Light Brown"> | 硬革よろい<br>Hard Leather Armour | 軽鎧/Soft Armor | 6 | 5 | 5:1 | 100 | 150 | 1d1 | 6 | (-1,+0) | 0 |  |  |  |
| 106 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-40.svg" width="10" height="16" alt="(" title="( · Light Brown"> | 鋲付硬革よろい<br>Hard Studded Leather | 軽鎧/Soft Armor | 7 | 10 | 10:1 | 110 | 200 | 1d2 | 7 | (-1,+0) | 0 |  |  |  |
| 535 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-40.svg" width="10" height="16" alt="(" title="( · Gray"> | サイ皮よろい<br>Rhino Hide Armour | 軽鎧/Soft Armor | 8 | 15 | 15:1 | 110 | 400 | 1d1 | 8 | (-1,+0) | 0 |  |  |  |
| 557 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-40.svg" width="10" height="16" alt="(" title="( · Yellow"> | 防護服<br>Cord Armour | 軽鎧/Soft Armor | 9 | 5 | 7:1 | 80 | 200 | 1d1 | 6 |  | 0 |  |  |  |
| 559 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-40.svg" width="10" height="16" alt="(" title="( · Yellow"> | 厚布よろい<br>Padded Armour | 軽鎧/Soft Armor | 10 | 2 | 5:1 | 60 | 50 | 1d1 | 5 |  | 0 |  |  |  |
| 107 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-40.svg" width="10" height="16" alt="(" title="( · Light Brown"> | 革製スケイル・メイル<br>Leather Scale Mail | 軽鎧/Soft Armor | 11 | 15 | 15:1 | 140 | 450 | 1d1 | 11 | (-1,+0) | 0 |  |  |  |
| 536 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-40.svg" width="10" height="16" alt="(" title="( · Light Brown"> | 皮ジャケット<br>Leather Jacket | 軽鎧/Soft Armor | 12 | 20 | 15:3 | 130 | 700 | 1d2 | 12 | (-1,+0) | 0 |  |  |  |
| 653 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-40.svg" width="10" height="16" alt="(" title="( · Dark Gray"> | 黒装束<br>Black Clothes | 軽鎧/Soft Armor | 13 | 15 | 40:4 | 80 | 5000 | 1d1 | 4 | [+12] | 1 | STEALTH, 火炎で劣化しない |  |  |
| 561 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-40.svg" width="10" height="16" alt="(" title="( · Light Brown"> | 皮石よろい<br>Stone and Hide Armour | 軽鎧/Soft Armor | 15 | 15 | 15:7 | 200 | 1000 | 1d1 | 15 | (-1,+0) | 0 |  |  |  |
| 614 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-40.svg" width="10" height="16" alt="(" title="( · Violet"> | 危ない水着<br>Sexy Swimsuit | 軽鎧/Soft Armor | 50 | 30 | 30:20, 50:8 | 2 | 78000 |  | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない, AGGRAVATE |  |  |
| 645 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-40.svg" width="10" height="16" alt="(" title="( · Dark Gray"> | ローブ<br>Robe | 軽鎧/Soft Armor | 60 | 1 | 1:255 | 20 | 4 |  | 0 |  | 0 |  |  |  |
| 623 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-40.svg" width="10" height="16" alt="(" title="( · Yellow"> | 服<br>Clothes | 軽鎧/Soft Armor | 63 | 1 |  | 10 | 1000000 |  |  |  | 0 | 即アーティファクト化 |  |  |

## 重鎧/Hard Armor (tval 37)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 110 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-91.svg" width="10" height="16" alt="[" title="[ · Red"> | 錆びた鎖かたびら<br>Rusty Chain Mail | 重鎧/Hard Armor | 1 | 25 | 15:1 | 200 | 550 | 1d4 | 14 | (-5,+0) [-8] | 0 |  |  |  |
| 556 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-91.svg" width="10" height="16" alt="[" title="[ · Gray"> | リング・メイル<br>Ring Mail | 重鎧/Hard Armor | 2 | 15 | 15:1 | 200 | 500 | 1d4 | 12 | (-2,+0) | 0 |  |  |  |
| 108 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-91.svg" width="10" height="16" alt="[" title="[ · Gray"> | 金属製スケイル・メイル<br>Metal Scale Mail | 重鎧/Hard Armor | 3 | 25 | 15:1 | 250 | 550 | 1d4 | 13 | (-2,+0) | 0 |  |  |  |
| 109 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-91.svg" width="10" height="16" alt="[" title="[ · Gray"> | 鎖かたびら<br>Chain Mail | 重鎧/Hard Armor | 4 | 25 | 15:1 | 220 | 750 | 1d4 | 14 | (-2,+0) | 0 |  |  |  |
| 170 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-91.svg" width="10" height="16" alt="[" title="[ · Gray"> | 二重リングメイル<br>Double Ring Mail | 重鎧/Hard Armor | 5 | 25 | 15:1 | 230 | 700 | 1d4 | 15 | (-2,+0) | 0 |  |  |  |
| 111 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-91.svg" width="10" height="16" alt="[" title="[ · Gray"> | 重鎖かたびら<br>Augmented Chain Mail | 重鎧/Hard Armor | 6 | 30 | 15:1 | 270 | 900 | 1d4 | 16 | (-2,+0) | 0 |  |  |  |
| 121 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-91.svg" width="10" height="16" alt="[" title="[ · Gray"> | 二重鎖かたびら<br>Double Chain Mail | 重鎧/Hard Armor | 7 | 30 | 15:1 | 250 | 1000 | 1d4 | 16 | (-2,+0) | 0 |  |  |  |
| 112 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-91.svg" width="10" height="16" alt="[" title="[ · Gray"> | 強化鎖かたびら<br>Bar Chain Mail | 重鎧/Hard Armor | 8 | 35 | 20:1 | 280 | 1020 | 1d4 | 18 | (-2,+0) | 0 |  |  |  |
| 113 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-91.svg" width="10" height="16" alt="[" title="[ · Gray"> | 金属製ブリガンダイン・アーマー<br>Metal Brigandine Armour | 重鎧/Hard Armor | 9 | 35 | 20:1 | 290 | 1100 | 1d4 | 19 | (-3,+0) | 0 |  |  |  |
| 526 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-91.svg" width="10" height="16" alt="[" title="[ · Dark Gray"> | スプリント・メイル<br>Splint Mail | 重鎧/Hard Armor | 10 | 35 | 20:1 | 250 | 1300 | 1d4 | 19 | (-2,+0) | 0 |  |  |  |
| 527 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-91.svg" width="10" height="16" alt="[" title="[ · Gray"> | 当世具足<br>Do-maru | 重鎧/Hard Armor | 11 | 40 | 20:2 | 290 | 1250 | 1d4 | 20 | (-2,+0) | 0 |  |  |  |
| 114 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-91.svg" width="10" height="16" alt="[" title="[ · Light Gray"> | パーシャル・プレート・メイル<br>Partial Plate Armour | 重鎧/Hard Armor | 12 | 45 | 25:1 | 260 | 1200 | 1d6 | 22 | (-3,+0) | 0 |  |  |  |
| 115 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-91.svg" width="10" height="16" alt="[" title="[ · Light Gray"> | 金属製ラメラー・アーマー<br>Metal Lamellar Armour | 重鎧/Hard Armor | 13 | 45 | 25:1 | 340 | 1150 | 1d6 | 23 | (-3,+0) | 0 |  |  |  |
| 563 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-91.svg" width="10" height="16" alt="[" title="[ · Dark Gray"> | 胴丸<br>Haramakido | 重鎧/Hard Armor | 14 | 32 | 15:2 | 280 | 920 | 1d4 | 17 | (-2,+0) | 0 |  |  |  |
| 116 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-91.svg" width="10" height="16" alt="[" title="[ · Light Gray"> | フル・プレート・メイル<br>Full Plate Armour | 重鎧/Hard Armor | 15 | 45 | 25:1 | 380 | 1350 | 2d4 | 25 | (-3,+0) | 0 |  |  |  |
| 530 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-91.svg" width="10" height="16" alt="[" title="[ · Dark Gray"> | 大鎧<br>O-yoroi | 重鎧/Hard Armor | 16 | 45 | 25:2 | 320 | 1300 | 1d4 | 24 | (-2,+0) | 0 |  |  |  |
| 117 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-91.svg" width="10" height="16" alt="[" title="[ · Light Gray"> | 強化プレート・アーマー<br>Ribbed Plate Armour | 重鎧/Hard Armor | 18 | 50 | 25:1 | 380 | 1500 | 2d4 | 28 | (-3,+0) | 0 |  |  |  |
| 120 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-91.svg" width="10" height="16" alt="[" title="[ · Light Blue"> | ミスリル製鎖かたびら<br>Mithril Chain Mail | 重鎧/Hard Armor | 20 | 55 | 35:4 | 150 | 7000 | 1d4 | 28 | (-1,+0) | 0 | 酸で劣化しない |  |  |
| 119 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-91.svg" width="10" height="16" alt="[" title="[ · Light Blue"> | ミスリル製プレート・メイル<br>Mithril Plate Mail | 重鎧/Hard Armor | 25 | 60 | 35:4 | 300 | 15000 | 2d4 | 35 | (-3,+0) | 0 | 酸で劣化しない |  |  |
| 118 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-91.svg" width="10" height="16" alt="[" title="[ · Light Green"> | アダマンタイト製プレート・メイル<br>Adamantite Plate Mail | 重鎧/Hard Armor | 30 | 75 | 35:8 | 420 | 20000 | 2d4 | 40 | (-4,+0) | 0 | 酸で劣化しない |  |  |

## ドラゴン・スケイルメイル/Dragon Scale Mail (tval 38)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 400 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-91.svg" width="10" height="16" alt="[" title="[ · Gray"> | ブラックドラゴン・スケイルメイル<br>Black Dragon Scale Mail | ドラゴン・スケイルメイル/Dragon Scale Mail | 1 | 40 | 40:8 | 200 | 30000 | 2d4 | 40 | (-2,+0) [+10] | 0 | 耐酸, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない | ドラゴンブレス/Dragon breath |  |
| 401 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-91.svg" width="10" height="16" alt="[" title="[ · Blue"> | ブルードラゴン・スケイルメイル<br>Blue Dragon Scale Mail | ドラゴン・スケイルメイル/Dragon Scale Mail | 2 | 40 | 40:8 | 200 | 35000 | 2d4 | 40 | (-2,+0) [+10] | 0 | 耐電撃, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない | ドラゴンブレス/Dragon breath |  |
| 402 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-91.svg" width="10" height="16" alt="[" title="[ · White"> | ホワイトドラゴン・スケイルメイル<br>White Dragon Scale Mail | ドラゴン・スケイルメイル/Dragon Scale Mail | 3 | 40 | 40:8 | 200 | 40000 | 2d4 | 40 | (-2,+0) [+10] | 0 | 耐冷気, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない | ドラゴンブレス/Dragon breath |  |
| 403 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-91.svg" width="10" height="16" alt="[" title="[ · Red"> | レッドドラゴン・スケイルメイル<br>Red Dragon Scale Mail | ドラゴン・スケイルメイル/Dragon Scale Mail | 4 | 45 | 45:8 | 200 | 100000 | 2d4 | 40 | (-2,+0) [+10] | 0 | 耐火炎, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない | ドラゴンブレス/Dragon breath |  |
| 404 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-91.svg" width="10" height="16" alt="[" title="[ · Green"> | グリーンドラゴン・スケイルメイル<br>Green Dragon Scale Mail | ドラゴン・スケイルメイル/Dragon Scale Mail | 5 | 45 | 45:8 | 200 | 80000 | 2d4 | 40 | (-2,+0) [+10] | 0 | 耐毒, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない | ドラゴンブレス/Dragon breath |  |
| 405 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-91.svg" width="10" height="16" alt="[" title="[ · Violet"> | 万色ドラゴン・スケイルメイル<br>Multi-Hued Dragon Scale Mail | ドラゴン・スケイルメイル/Dragon Scale Mail | 6 | 100 | 100:16 | 200 | 150000 | 2d4 | 40 | (-2,+0) [+10] | 0 | 耐酸, 耐電撃, 耐火炎, 耐冷気, 耐毒, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない | ドラゴンブレス/Dragon breath |  |
| 406 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-91.svg" width="10" height="16" alt="[" title="[ · Violet"> | ドラゴンモドキ・スケイルメイル<br>Pseudo Dragon Scale Mail | ドラゴン・スケイルメイル/Dragon Scale Mail | 10 | 65 | 50:16 | 200 | 60000 | 2d4 | 40 | (-2,+0) [+10] | 0 | 耐閃光, 耐暗黒, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない | ドラゴンブレス/Dragon breath |  |
| 407 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-91.svg" width="10" height="16" alt="[" title="[ · Light Blue"> | ロードラゴン・スケイルメイル<br>Law Dragon Scale Mail | ドラゴン・スケイルメイル/Dragon Scale Mail | 12 | 80 | 80:16 | 200 | 80000 | 2d4 | 40 | (-2,+0) [+10] | 0 | 耐轟音, 耐破片, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない | ドラゴンブレス/Dragon breath |  |
| 408 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-91.svg" width="10" height="16" alt="[" title="[ · Light Brown"> | ブロンズドラゴン・スケイルメイル<br>Bronze Dragon Scale Mail | ドラゴン・スケイルメイル/Dragon Scale Mail | 14 | 55 | 40:8 | 200 | 30000 | 2d4 | 40 | (-2,+0) [+10] | 0 | 耐混乱, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない | ドラゴンブレス/Dragon breath |  |
| 409 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-91.svg" width="10" height="16" alt="[" title="[ · Yellow"> | ゴールドドラゴン・スケイルメイル<br>Gold Dragon Scale Mail | ドラゴン・スケイルメイル/Dragon Scale Mail | 16 | 65 | 40:8 | 200 | 40000 | 2d4 | 40 | (-2,+0) [+10] | 0 | 耐轟音, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない | ドラゴンブレス/Dragon breath |  |
| 410 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-91.svg" width="10" height="16" alt="[" title="[ · Violet"> | カオスドラゴン・スケイルメイル<br>Chaos Dragon Scale Mail | ドラゴン・スケイルメイル/Dragon Scale Mail | 18 | 75 | 75:16 | 200 | 70000 | 2d4 | 40 | (-2,+0) [+10] | 0 | 耐カオス, 耐劣化, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない | ドラゴンブレス/Dragon breath |  |
| 411 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-91.svg" width="10" height="16" alt="[" title="[ · Violet"> | バランスドラゴン・スケイルメイル<br>Balance Dragon Scale Mail | ドラゴン・スケイルメイル/Dragon Scale Mail | 20 | 90 | 90:16 | 200 | 100000 | 2d4 | 40 | (-2,+0) [+10] | 0 | 耐カオス, 耐劣化, 耐轟音, 耐破片, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない | ドラゴンブレス/Dragon breath |  |
| 412 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-91.svg" width="10" height="16" alt="[" title="[ · Violet"> | パワードラゴン・スケイルメイル<br>Power Dragon Scale Mail | ドラゴン・スケイルメイル/Dragon Scale Mail | 30 | 110 | 110:64 | 200 | 350000 | 2d4 | 40 | (-3,+0) [+15] | 0 | 耐酸, 耐火炎, 耐冷気, 耐電撃, 耐毒, RES_NETHER, 耐因果混乱, 耐カオス, 耐閃光, 耐暗黒, 耐破片, 耐轟音, 耐劣化, 耐混乱, RES_TIME, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない | エレメントボール/Elemental ball |  |

## 光源/Lite (tval 39)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 346 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-126.svg" width="10" height="16" alt="~" title="~ · Brown"> | 松明<br>Wooden Torch | 光源/Lite | 0 | 1 | 1:1 | 30 | 2 | 1d1 | 0 |  | 0 | LITE, LITE_FUEL |  |  |
| 347 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-126.svg" width="10" height="16" alt="~" title="~ · Light Brown"> | 真鍮のランタン<br>Brass Lantern | 光源/Lite | 1 | 3 | 3:1 | 50 | 35 | 1d1 | 0 |  | 0 | 火炎で劣化しない, LITE_2, LITE_FUEL |  |  |
| 582 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-126.svg" width="10" height="16" alt="~" title="~ · Orange"> | フェアノールのランプ<br>Feanorian Lamp | 光源/Lite | 2 | 15 | 15:1 | 60 | 450 | 1d1 | 0 |  | 0 | 火炎で劣化しない, LITE_2 |  |  |
| 564 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-33.svg" width="10" height="16" alt="!" title="! · Yellow"> | 白熱灯<br>Incandescent Light | 光源/Lite | 3 | 20 |  | 5 | 20000 | 1d1 | 0 |  | 0 | 即アーティファクト化 |  |  |
| 500 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-33.svg" width="10" height="16" alt="!" title="! · Yellow"> | 玻璃瓶<br>Phial | 光源/Lite | 4 | 30 |  | 10 | 10000 | 1d1 | 0 |  | 0 | 即アーティファクト化 |  |  |
| 501 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-42.svg" width="10" height="16" alt="*" title="* · Yellow"> | 星<br>Star | 光源/Lite | 5 | 50 |  | 5 | 25000 | 1d1 | 0 |  | 0 | 即アーティファクト化 |  |  |
| 502 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-42.svg" width="10" height="16" alt="*" title="* · Light Red"> | 宝石<br>Jewel | 光源/Lite | 6 | 70 |  | 5 | 60000 | 1d1 | 0 |  | 0 | 即アーティファクト化 |  |  |
| 590 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-42.svg" width="10" height="16" alt="*" title="* · Light Red"> | 石<br>Stone | 光源/Lite | 7 | 15 |  | 5 | 60000 | 1d1 | 0 |  | 0 | 即アーティファクト化 |  |  |
| 589 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-42.svg" width="10" height="16" alt="*" title="* · Yellow"> | 石<br>Crystal Ball | 光源/Lite | 8 | 60 |  | 10 | 60000 | 1d1 | 0 |  | 0 | 即アーティファクト化 |  |  |
| 609 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-42.svg" width="10" height="16" alt="*" title="* · Light Blue"> | 石<br>Levitation Stone | 光源/Lite | 9 | 60 |  | 10 | 60000 | 1d1 | 0 |  | 0 | 即アーティファクト化 |  |  |
| 669 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-42.svg" width="10" height="16" alt="*" title="* · Light Gray"> | オーブ<br>Orb | 光源/Lite | 10 | 60 |  | 10 | 55000 | 1d1 | 0 |  | 0 | 即アーティファクト化 |  |  |

## アミュレット/Amulet (tval 40)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 172 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Light Brown"> | 破壊<br>Destruction | アミュレット/Amulet | 0 | 50 | 50:1 | 3 | 0 | 7d7 | 0 | (-5,-5) [+5] | -5 | 呪い, HEAVY_CURSE, 腕力, 知能, 賢さ, 器用さ, 耐久力, 魅力, TY_CURSE, NO_TELE, NO_MAGIC, REGEN, RANDOM_CURSE2 |  | 青銅の<br>Bronze |
| 166 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Light Gray"> | テレポート<br>Teleportation | アミュレット/Amulet | 1 | 15 | 15:1 | 3 | 250 |  |  |  | 0 | テレポート, 呪い |  | めのうの<br>Agate |
| 169 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-34.svg" width="10" height="16" alt="&quot;" title="&quot; · White"> | 装飾<br>Adornment | アミュレット/Amulet | 2 | 15 | 15:1 | 3 | 20 |  |  |  | 0 |  |  | 骨の<br>Bone |
| 167 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-34.svg" width="10" height="16" alt="&quot;" title="&quot; · White"> | 遅消化<br>Slow Digestion | アミュレット/Amulet | 3 | 15 | 15:255 | 3 | 200 |  |  |  | 0 | SLOW_DIGEST |  | 象牙の<br>Ivory |
| 168 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Dark Gray"> | 耐酸<br>Resist Acid | アミュレット/Amulet | 4 | 20 | 20:1 | 3 | 300 |  |  |  | 0 | 耐酸, 酸で劣化しない |  | 黒曜石の<br>Obsidian |
| 165 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-34.svg" width="10" height="16" alt="&quot;" title="&quot; · White"> | 探索<br>Searching | アミュレット/Amulet | 5 | 15 | 15:8, 30:4 | 3 | 1500 |  |  |  | 0 | 探索, INFRA |  | サンゴの<br>Coral |
| 163 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Yellow"> | 知性<br>Brilliance | アミュレット/Amulet | 6 | 50 | 30:4 | 3 | 5000 |  |  |  | 0 | 知能, 賢さ, 魅力, 知能維持, 賢さ維持, 魅力維持 |  | 琥珀の<br>Amber |
| 164 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Light Brown"> | 魅力<br>Charisma | アミュレット/Amulet | 7 | 20 | 20:1 | 3 | 500 |  |  |  | 0 | 魅力 |  | 流木の<br>Driftwood |
| 171 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Light Brown"> | 賢者<br>the Magi | アミュレット/Amulet | 8 | 50 | 30:4, 60:3 | 3 | 30000 |  | 0 | [+3] | 0 | 麻痺知らず, 透明視認, 探索, INFRA, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  | 真鍮の<br>Brass |
| 520 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Light Blue"> | 反射<br>Reflection | アミュレット/Amulet | 9 | 60 | 40:3 | 3 | 30000 |  |  |  | 0 | 反射, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  | 瑠璃の<br>Azure |
| 503 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Gray"> | アミュレット<br>Amulet | アミュレット/Amulet | 10 | 50 |  | 3 | 60000 |  |  |  | 0 | 即アーティファクト化 |  | しろめの<br>Pewter |
| 504 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Green"> | アミュレット<br>Amulet | アミュレット/Amulet | 11 | 60 |  | 3 | 90000 |  |  |  | 0 | 即アーティファクト化 |  | べっ甲の<br>Tortoise Shell |
| 505 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Yellow"> | 頸飾り<br>Necklace | アミュレット/Amulet | 12 | 70 |  | 3 | 75000 |  |  |  | 0 | 即アーティファクト化 |  | 金の<br>Golden |
| 521 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Light Blue"> | 反魔法<br>Anti-Magic | アミュレット/Amulet | 13 | 40 | 30:4, 50:4 | 3 | 10000 |  |  |  | 0 | NO_MAGIC, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  | 水晶の<br>Crystal |
| 522 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Light Gray"> | 反テレポート<br>Anti-Teleportation | アミュレット/Amulet | 14 | 30 | 30:4 | 3 | 5000 |  |  |  | 0 | NO_TELE, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  | 銀の<br>Silver |
| 523 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Light Brown"> | 耐性<br>Resistance | アミュレット/Amulet | 15 | 50 | 35:4, 50:4 | 3 | 25000 |  |  |  | 0 | 耐酸, 耐電撃, 耐火炎, 耐冷気, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  | 銅の<br>Copper |
| 587 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Violet"> | テレパシー<br>Telepathy | アミュレット/Amulet | 16 | 60 | 50:3 | 3 | 50000 |  |  |  | 0 | TELEPATHY, 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  | 卍の<br>Swastika |
| 591 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-34.svg" width="10" height="16" alt="&quot;" title="&quot; · White"> | アミュレット<br>Amulet | アミュレット/Amulet | 17 | 30 |  | 3 | 25000 |  |  |  | 0 | 即アーティファクト化 |  | プラチナの<br>Platinum |
| 602 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Red"> | 金の首飾り<br>Torque | アミュレット/Amulet | 18 | 30 |  | 3 | 25000 |  |  |  | 0 | 即アーティファクト化 |  | 錆びた<br>Rusty |
| 610 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Green"> | 勾玉<br>Bead | アミュレット/Amulet | 19 | 60 |  | 3 | 90000 |  |  |  | 0 | 即アーティファクト化 |  | 曲がった<br>Curved |
| 616 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Light Green"> | 印籠<br>Inro | アミュレット/Amulet | 20 | 50 |  | 3 | 100000 |  |  |  | 0 | 即アーティファクト化 |  | ドラゴンの爪の<br>Dragon's claw |
| 624 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Light Green"> | 知能<br>Intelligence | アミュレット/Amulet | 21 | 20 | 20:1 | 3 | 500 |  |  |  | 0 | 知能 |  | 数珠の<br>Rosary |
| 625 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Green"> | 賢さ<br>Wisdom | アミュレット/Amulet | 22 | 20 | 20:1 | 3 | 500 |  |  |  | 0 | 賢さ |  | ひすいの<br>Jade |
| 644 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Light Blue"> | 魔法道具支配<br>Magic Device Mastery | アミュレット/Amulet | 23 | 35 | 20:4, 35:4 | 3 | 1000 |  |  |  | 0 | MAGIC_MASTERY |  | ミスリルの<br>Mithril |
| 652 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Red"> | アミュレット<br>Amulet | アミュレット/Amulet | 24 | 50 |  | 3 | 25000 |  |  |  | 0 | 即アーティファクト化 |  | ルビーの<br>Ruby |
| 659 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Green"> | 首飾り<br>Amulet | アミュレット/Amulet | 25 | 50 |  | 2 | 77777 |  |  |  | 0 | 即アーティファクト化 |  | エメラルドの<br>Emerald |
| 660 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Blue"> | 首輪<br>Collar Harness | アミュレット/Amulet | 26 | 50 |  | 30 | 66666 |  |  |  | 0 | 即アーティファクト化 |  | サファイアの<br>Sapphire |
| 661 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Red"> | ペンダント<br>Pendant | アミュレット/Amulet | 27 | 50 |  | 2 | 100000 |  |  |  | 0 | 即アーティファクト化 |  | ガーネットの<br>Garnet |
| 662 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-34.svg" width="10" height="16" alt="&quot;" title="&quot; · White"> | ペンダント<br>Pendant | アミュレット/Amulet | 28 | 50 |  | 2 | 55555 |  |  |  | 0 | 即アーティファクト化 |  | ダイアモンドの<br>Diamond |
| 670 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-124.svg" width="10" height="16" alt="&#124;" title="&#124; · White"> | 針<br>Needle | アミュレット/Amulet | 29 | 70 |  | 3 | 75000 |  |  |  | 0 | 即アーティファクト化 |  |  |
| 683 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-34.svg" width="10" height="16" alt="&quot;" title="&quot; · Light Blue"> | 耐電<br>Resist Elec | アミュレット/Amulet | 30 | 12 | 12:1 | 2 | 300 |  |  |  | 0 | 耐電撃, 電撃で劣化しない |  | 竜骨の<br>Dragonbone |

## 指輪/Ring (tval 45)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 149 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-61.svg" width="10" height="16" alt="=" title="= · Green"> | 苦悩<br>Woe | 指輪/Ring | 0 | 50 | 50:1 | 2 | 0 |  |  |  | -5 | 呪い, テレポート, 賢さ, 魅力, RANDOM_CURSE0 |  | クジャク石の<br>Malachite |
| 154 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-61.svg" width="10" height="16" alt="=" title="= · White"> | エキサイト・モンスター<br>Aggravate Monster | 指輪/Ring | 1 | 5 | 5:1 | 2 | 0 |  |  |  | 0 | 呪い, AGGRAVATE |  | 真珠の<br>Pearl |
| 145 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-61.svg" width="10" height="16" alt="=" title="= · Dark Gray"> | 脆弱<br>Weakness | 指輪/Ring | 2 | 5 | 5:1 | 2 | 0 |  |  |  | -5 | 呪い, 腕力 |  | 御影石の<br>Granite |
| 150 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-61.svg" width="10" height="16" alt="=" title="= · White"> | 無知<br>Stupidity | 指輪/Ring | 3 | 5 | 5:1 | 2 | 0 |  |  |  | -5 | 呪い, 知能 |  | 大理石の<br>Marble |
| 138 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-61.svg" width="10" height="16" alt="=" title="= · White"> | テレポート<br>Teleportation | 指輪/Ring | 4 | 5 | 5:1 | 2 | 250 |  |  |  | 0 | テレポート, 呪い |  | 方解石の<br>Calcite |
| 139 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-61.svg" width="10" height="16" alt="=" title="= · Red"> | 遅消化<br>Slow Digestion | 指輪/Ring | 6 | 5 | 5:255 | 2 | 250 |  |  |  | 0 | SLOW_DIGEST |  | 赤めのうの<br>Carnelian |
| 142 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-61.svg" width="10" height="16" alt="=" title="= · Green"> | 浮遊<br>Levitation | 指輪/Ring | 7 | 5 | 5:1 | 2 | 200 |  |  |  | 0 | LEVITATION |  | エメラルドの<br>Emerald |
| 140 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-61.svg" width="10" height="16" alt="=" title="= · Gray"> | 耐火<br>Resist Fire | 指輪/Ring | 8 | 10 | 10:1 | 2 | 250 |  |  |  | 0 | 耐火炎, 火炎で劣化しない |  | 綱玉の<br>Corundum |
| 141 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-61.svg" width="10" height="16" alt="=" title="= · White"> | 耐冷<br>Resist Cold | 指輪/Ring | 9 | 10 | 10:1 | 2 | 250 |  |  |  | 0 | 耐冷気, 冷気で劣化しない |  | ダイアモンドの<br>Diamond |
| 156 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-61.svg" width="10" height="16" alt="=" title="= · Light Gray"> | 腕力維持<br>Sustain Strength | 指輪/Ring | 10 | 30 | 30:1 | 2 | 750 |  |  |  | 0 | 腕力維持 |  | 石英岩の<br>Quartzite |
| 157 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-61.svg" width="10" height="16" alt="=" title="= · Light Red"> | 知能維持<br>Sustain Intelligence | 指輪/Ring | 11 | 30 | 30:1 | 2 | 600 |  |  |  | 0 | 知能維持 |  | ザクロ石の<br>Rhodonite |
| 158 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-61.svg" width="10" height="16" alt="=" title="= · Red"> | 賢さ維持<br>Sustain Wisdom | 指輪/Ring | 12 | 30 | 30:1 | 2 | 600 |  |  |  | 0 | 賢さ維持 |  | ルビーの<br>Ruby |
| 159 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-61.svg" width="10" height="16" alt="=" title="= · Blue"> | 耐久力維持<br>Sustain Constitution | 指輪/Ring | 13 | 30 | 30:1 | 2 | 750 |  |  |  | 0 | SUST_CON |  | サファイアの<br>Sapphire |
| 160 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-61.svg" width="10" height="16" alt="=" title="= · Yellow"> | 器用さ維持<br>Sustain Dexterity | 指輪/Ring | 14 | 30 | 30:1 | 2 | 750 |  |  |  | 0 | SUST_DEX |  | 虎目石の<br>Tiger Eye |
| 161 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-61.svg" width="10" height="16" alt="=" title="= · Yellow"> | 魅力維持<br>Sustain Charisma | 指輪/Ring | 15 | 30 | 30:1 | 2 | 500 |  |  |  | 0 | 魅力維持 |  | トパーズの<br>Topaz |
| 153 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-61.svg" width="10" height="16" alt="=" title="= · Light Gray"> | 守り<br>Protection | 指輪/Ring | 16 | 10 | 10:1 | 2 | 500 |  |  |  | 0 |  |  | オパールの<br>Opal |
| 147 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-61.svg" width="10" height="16" alt="=" title="= · Brown"> | 酸<br>Acid | 指輪/Ring | 17 | 35 | 50:1 | 2 | 3000 |  | 0 | [+15] | 0 | 耐酸, 酸で劣化しない | 酸球+酸耐性/Ball of acid & resist acid | ジャスパーの<br>Jasper |
| 146 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-61.svg" width="10" height="16" alt="=" title="= · Light Green"> | 火炎<br>Flames | 指輪/Ring | 18 | 35 | 50:1 | 2 | 3000 |  | 0 | [+15] | 0 | 耐火炎, 火炎で劣化しない | 火炎球+火炎耐性/Ball of fire & resist fire | ひすいの<br>Jade |
| 148 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-61.svg" width="10" height="16" alt="=" title="= · Blue"> | 氷<br>Ice | 指輪/Ring | 19 | 35 | 50:1 | 2 | 3000 |  | 0 | [+15] | 0 | 耐冷気, 冷気で劣化しない | 冷気球+冷気耐性/Ball of cold & resist cold | 青瑠璃の<br>Lapis Lazuli |
| 143 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-61.svg" width="10" height="16" alt="=" title="= · Light Green"> | 耐毒<br>Poison Resistance | 指輪/Ring | 20 | 40 | 30:4, 40:4 | 2 | 16000 |  |  |  | 0 | 耐毒 |  | ホタル石の<br>Fluorite |
| 144 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-61.svg" width="10" height="16" alt="=" title="= · Red"> | 麻痺知らず<br>Free Action | 指輪/Ring | 21 | 20 | 20:1 | 2 | 1500 |  |  |  | 0 | 麻痺知らず |  | ガーネットの<br>Garnet |
| 155 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-61.svg" width="10" height="16" alt="=" title="= · Light Gray"> | 透明物体感知<br>See Invisible | 指輪/Ring | 22 | 30 | 30:1 | 2 | 340 |  |  |  | 0 | 透明視認 |  | 水晶の<br>Quartz |
| 137 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-61.svg" width="10" height="16" alt="=" title="= · Red"> | 探索<br>Searching | 指輪/Ring | 23 | 5 | 5:1 | 2 | 250 |  |  |  | 0 | 探索 |  | 血玉随の<br>Bloodstone |
| 132 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-61.svg" width="10" height="16" alt="=" title="= · Green"> | 腕力<br>Strength | 指輪/Ring | 24 | 30 | 30:1 | 2 | 500 |  |  |  | 0 | 腕力 |  | 金緑石の<br>Alexandrite |
| 135 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-61.svg" width="10" height="16" alt="=" title="= · Light Blue"> | 電撃<br>Lightning | 指輪/Ring | 25 | 35 | 50:1 | 2 | 3000 |  | 0 | [+15] | 0 | 耐電撃, 電撃で劣化しない | 電撃球+電撃耐性/Ball of electricity & resist elec | めのうの<br>Azurite |
| 133 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-61.svg" width="10" height="16" alt="=" title="= · Violet"> | 器用さ<br>Dexterity | 指輪/Ring | 26 | 30 | 30:1 | 2 | 500 |  |  |  | 0 | 器用さ |  | アメジストの<br>Amethyst |
| 134 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-61.svg" width="10" height="16" alt="=" title="= · Light Blue"> | 耐久力<br>Constitution | 指輪/Ring | 27 | 30 | 30:1 | 2 | 500 |  |  |  | 0 | 耐久力 |  | アクアマリンの<br>Aquamarine |
| 152 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-61.svg" width="10" height="16" alt="=" title="= · Light Red"> | 精度<br>Accuracy | 指輪/Ring | 28 | 20 | 20:1 | 2 | 500 |  | 0 | (+1,+0) | 0 |  |  | 縞めのうの<br>Onyx |
| 151 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-61.svg" width="10" height="16" alt="=" title="= · Light Gray"> | ダメージ<br>Damage | 指輪/Ring | 29 | 20 | 20:1 | 2 | 500 |  | 0 | (+0,+1) | 0 |  |  | ムーンストーンの<br>Moonstone |
| 162 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-61.svg" width="10" height="16" alt="=" title="= · Light Blue"> | 殺戮<br>Slaying | 指輪/Ring | 30 | 40 | 40:1 | 2 | 1000 |  | 0 | (+1,+1) | 0 |  |  | トルコ石の<br>Turquoise |
| 136 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-61.svg" width="10" height="16" alt="=" title="= · Light Green"> | スピード<br>Speed | 指輪/Ring | 31 | 80 | 80:1 | 2 | 50000 |  |  |  | 0 | SPEED |  | 緑柱石の<br>Beryl |
| 506 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-61.svg" width="10" height="16" alt="=" title="= · Light Gray"> | 指輪<br>Ring | 指輪/Ring | 32 | 50 |  | 2 | 65000 |  |  |  | 0 | 即アーティファクト化 |  | ディリシウムの<br>Dilithium |
| 507 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-61.svg" width="10" height="16" alt="=" title="= · Brown"> | 指輪<br>Ring | 指輪/Ring | 33 | 70 |  | 2 | 150000 |  |  |  | 0 | 即アーティファクト化 |  | 木の<br>Wooden |
| 508 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-61.svg" width="10" height="16" alt="=" title="= · Green"> | 力の指輪<br>Ring | 指輪/Ring | 34 | 80 |  | 2 | 100000 |  |  |  | 0 | 即アーティファクト化 |  | 蛇の<br>Serpent |
| 509 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-61.svg" width="10" height="16" alt="=" title="= · Yellow"> | 力の指輪<br>Ring | 指輪/Ring | 35 | 90 |  | 2 | 200000 |  |  |  | 0 | 即アーティファクト化 |  | 結婚<br>Wedding |
| 510 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-61.svg" width="10" height="16" alt="=" title="= · Orange"> | 力の指輪<br>Ring | 指輪/Ring | 36 | 100 |  | 2 | 300000 |  |  |  | 0 | 即アーティファクト化 |  | 真鍮の<br>Brass |
| 511 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-61.svg" width="10" height="16" alt="=" title="= · Yellow"> | 力の指輪<br>Ring | 指輪/Ring | 37 | 110 |  | 2 | 5000000 |  |  |  | 0 | 即アーティファクト化, フレーバー固定 |  | 金無垢の<br>Plain Gold |
| 425 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-61.svg" width="10" height="16" alt="=" title="= · Light Brown"> | 恐れ知らず<br>Fear Resistance | 指輪/Ring | 38 | 10 | 10:2 | 2 | 300 |  |  |  | 0 | RES_FEAR |  | ジルコンの<br>Zircon |
| 426 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-61.svg" width="10" height="16" alt="=" title="= · White"> | 耐光耐暗<br>Light and Darkness Resistance | 指輪/Ring | 39 | 30 | 30:2 | 2 | 3000 |  |  |  | 0 | 耐閃光, 耐暗黒 |  | プラチナの<br>Platinum |
| 427 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-61.svg" width="10" height="16" alt="=" title="= · Light Brown"> | 耐地獄<br>Nether Resistance | 指輪/Ring | 40 | 34 | 34:2 | 2 | 14500 |  |  |  | 0 | RES_NETHER, 経験値維持 |  | 青銅の<br>Bronze |
| 428 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-61.svg" width="10" height="16" alt="=" title="= · Yellow"> | 耐因果混乱<br>Nexus Resistance | 指輪/Ring | 41 | 24 | 24:2 | 2 | 3000 |  |  |  | 0 | 耐因果混乱 |  | 金の<br>Gold |
| 429 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-61.svg" width="10" height="16" alt="=" title="= · Dark Gray"> | 耐轟音<br>Sound Resistance | 指輪/Ring | 42 | 26 | 26:2 | 2 | 3000 |  |  |  | 0 | 耐轟音 |  | 黒曜石の<br>Obsidian |
| 430 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-61.svg" width="10" height="16" alt="=" title="= · Light Gray"> | 耐混乱<br>Confusion Resistance | 指輪/Ring | 43 | 22 | 22:2 | 2 | 3000 |  |  |  | 0 | 耐混乱 |  | 銀の<br>Silver |
| 431 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-61.svg" width="10" height="16" alt="=" title="= · Green"> | 耐破片<br>Shard Resistance | 指輪/Ring | 44 | 25 | 25:2 | 2 | 3000 |  |  |  | 0 | 耐破片 |  | べっ甲の<br>Tortoise Shell |
| 432 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-61.svg" width="10" height="16" alt="=" title="= · Light Blue"> | 耐劣化<br>Disenchantment Resistance | 指輪/Ring | 45 | 40 | 40:4 | 2 | 7500 |  |  |  | 0 | 耐劣化 |  | ミスリルの<br>Mithril |
| 433 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-61.svg" width="10" height="16" alt="=" title="= · Dark Gray"> | 耐カオス<br>Chaos Resistance | 指輪/Ring | 46 | 50 | 50:2 | 2 | 13000 |  |  |  | 0 | 耐カオス, 耐混乱 |  | 黒玉の<br>Jet |
| 434 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-61.svg" width="10" height="16" alt="=" title="= · Yellow"> | 耐盲目<br>Blindness Resistance | 指輪/Ring | 47 | 30 | 30:2 | 2 | 4000 |  |  |  | 0 | RES_BLIND |  | 婚約<br>Engagement |
| 435 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-61.svg" width="10" height="16" alt="=" title="= · Violet"> | 王者の加護<br>Lordly Protection | 指輪/Ring | 48 | 100 | 75:6 | 2 | 100000 |  |  |  | 0 | 耐劣化, 耐毒, 経験値維持, 麻痺知らず |  | アダマンタイトの<br>Adamantite |
| 436 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-61.svg" width="10" height="16" alt="=" title="= · Brown"> | 追加攻撃<br>Extra Attacks | 指輪/Ring | 49 | 50 | 50:2 | 2 | 100000 |  |  |  | 0 | BLOWS |  | 針金の<br>Wire |
| 586 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-61.svg" width="10" height="16" alt="=" title="= · Yellow"> | 腐れの指輪<br>Ring | 指輪/Ring | 50 | 100 |  | 2 | 0 |  |  |  | 0 | 即アーティファクト化, フレーバー固定 |  | 金有垢の<br>Plain Goldarn |
| 596 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-61.svg" width="10" height="16" alt="=" title="= · Light Green"> | 追加射撃<br>Extra Shots | 指輪/Ring | 51 | 50 | 50:2 | 2 | 20000 |  |  |  | 0 | XTRA_SHOTS |  | スカラベの<br>Scarab |
| 598 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-61.svg" width="10" height="16" alt="=" title="= · Red"> | 能力維持<br>Sustaining | 指輪/Ring | 52 | 60 | 35:4 | 2 | 10000 |  |  |  | 0 | 腕力維持, 知能維持, 賢さ維持, SUST_DEX, SUST_CON, 魅力維持, RES_TIME, 経験値維持 |  | 錆びた<br>Rusty |
| 599 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-61.svg" width="10" height="16" alt="=" title="= · Light Gray"> | 消費魔力減少<br>Mana | 指輪/Ring | 53 | 80 | 65:6 | 2 | 30000 |  |  |  | 0 | DEC_MANA |  | 鋼鉄の<br>Steel |
| 618 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-61.svg" width="10" height="16" alt="=" title="= · Light Blue"> | 警告<br>Warning | 指輪/Ring | 54 | 10 | 10:2 | 2 | 200 |  |  |  | 0 | WARNING |  | タンザナイトの<br>Tanzanite |
| 626 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-61.svg" width="10" height="16" alt="=" title="= · Green"> | 肉体強化<br>Reinforce Muscle | 指輪/Ring | 55 | 50 | 50:4 | 2 | 5000 |  |  |  | 0 | 腕力, 器用さ, 耐久力 |  | 軟玉の<br>Nephrite |
| 674 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-61.svg" width="10" height="16" alt="=" title="= · Dark Gray"> | 秩序<br>Law | 指輪/Ring | 56 | 65 | 65:4 | 2 | 25000 |  | 0 | (+5,+0) [+5] | 1 | 知能, 賢さ, 知能維持, 賢さ維持, 耐カオス, 耐混乱, 耐因果混乱, 経験値維持 |  | 飴細工の<br>candy |

## エクスプレスカード/Express Card (tval 50)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 597 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-126.svg" width="10" height="16" alt="~" title="~ · Light Green"> | エクスプレスカード<br>Card | エクスプレスカード/Express Card | 0 | 1 |  | 2 | 1000 |  |  |  | 0 | 即アーティファクト化 |  |  |

## 杖/Staff (tval 55)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 322 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | 暗闇<br>Darkness | 杖/Staff | 0 | 5 | 5:1, 50:1 | 50 | 0 | 1d2 | 0 |  | 10 |  |  | イチジクの<br>Sycamore |
| 315 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | のろま<br>Slowness | 杖/Staff | 1 | 40 | 40:1 | 50 | 0 | 1d2 | 0 |  | 10 |  |  | カエデの<br>Maple |
| 309 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | スピード・モンスター<br>Haste Monsters | 杖/Staff | 2 | 10 | 10:1 | 50 | 0 | 1d2 | 0 |  | 12 |  |  | ユーカリの<br>Eucalyptus |
| 305 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | 召喚<br>Summoning | 杖/Staff | 3 | 10 | 10:1, 50:1 | 50 | 0 | 1d2 | 0 |  | 5 |  |  | 檜の<br>Cottonwood |
| 303 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | テレポート<br>Teleportation | 杖/Staff | 4 | 20 | 20:1 | 50 | 2000 | 1d2 | 0 |  | 10 |  |  | カバの<br>Birch |
| 326 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | 鑑定<br>Perception | 杖/Staff | 5 | 10 | 10:1 | 50 | 400 | 1d2 | 0 |  | 21 |  |  | サンザシの<br>Hawthorn |
| 317 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | 解呪<br>Remove Curse | 杖/Staff | 6 | 40 | 40:1 | 50 | 500 | 1d2 | 0 |  | 8 |  |  | カシの<br>Oak |
| 308 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | スターライト<br>Starlight | 杖/Staff | 7 | 20 | 20:1 | 50 | 800 | 1d2 | 0 |  | 12 |  |  | ニレの<br>Elm |
| 306 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | 光<br>Light | 杖/Staff | 8 | 5 | 5:1 | 50 | 250 | 1d2 | 0 |  | 19 |  |  | イトスギの<br>Cypress |
| 328 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-95.svg" width="10" height="16" alt="_" title="_ · Light Gray"> | 周辺感知<br>Enlightenment | 杖/Staff | 9 | 20 | 20:1 | 50 | 750 | 1d2 | 0 |  | 11 |  |  | 銀の<br>Silver |
| 301 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | 財宝感知<br>Treasure Location | 杖/Staff | 10 | 5 | 5:1 | 50 | 200 | 1d2 | 0 |  | 19 |  |  | バルサの<br>Balsa |
| 302 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | アイテム感知<br>Object Location | 杖/Staff | 11 | 5 | 5:1 | 50 | 200 | 1d2 | 0 |  | 15 |  |  | バンヤンの<br>Banyan |
| 300 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | トラップ感知<br>Trap Location | 杖/Staff | 12 | 10 | 10:1 | 50 | 350 | 1d2 | 0 |  | 12 |  |  | ポプラの<br>Aspen |
| 316 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | ドア/階段感知<br>Door/Stair Location | 杖/Staff | 13 | 10 | 10:1 | 50 | 350 | 1d2 | 0 |  | 15 |  |  | クワの<br>Mulberry |
| 313 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | 透明物体感知<br>Detect Invisible | 杖/Staff | 14 | 5 | 5:1 | 50 | 200 | 1d2 | 0 |  | 16 |  |  | アカシアの<br>Locust |
| 318 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | 邪悪存在感知<br>Detect Evil | 杖/Staff | 15 | 20 | 20:1 | 50 | 350 | 1d2 | 0 |  | 14 |  |  | 松の<br>Pine |
| 312 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-95.svg" width="10" height="16" alt="_" title="_ · Brown"> | 軽傷の治癒<br>Cure Light Wounds | 杖/Staff | 16 | 5 | 5:1 | 50 | 350 | 1d2 | 0 |  | 12 |  |  | 黒檀の<br>Ironwood |
| 319 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-95.svg" width="10" height="16" alt="_" title="_ · Red"> | 癒し<br>Curing | 杖/Staff | 17 | 25 | 25:1 | 50 | 1000 | 1d2 | 0 |  | 8 |  |  | 杉の<br>Redwood |
| 329 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-95.svg" width="10" height="16" alt="_" title="_ · Brown"> | 体力回復<br>Healing | 杖/Staff | 18 | 70 | 70:2 | 50 | 15000 | 1d2 | 0 |  | 4 |  |  | ルーンの<br>Runed |
| 325 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-95.svg" width="10" height="16" alt="_" title="_ · Green"> | 賢者<br>the Magi | 杖/Staff | 19 | 100 | 100:255 | 50 | 100000 | 1d2 | 0 |  | 5 |  |  | ヤドリギの<br>Mistletoe |
| 311 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | スリープ・モンスター<br>Sleep Monsters | 杖/Staff | 20 | 10 | 10:1 | 50 | 700 | 1d2 | 0 |  | 12 |  |  | ブナの<br>Hickory |
| 310 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | スロウ・モンスター<br>Slow Monsters | 杖/Staff | 21 | 10 | 10:1 | 50 | 800 | 1d2 | 0 |  | 12 |  |  | ツガの<br>Hemlock |
| 314 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-95.svg" width="10" height="16" alt="_" title="_ · Brown"> | スピード<br>Speed | 杖/Staff | 22 | 40 | 40:1 | 50 | 3000 | 1d2 | 0 |  | 8 |  |  | マホガニーの<br>Mahogany |
| 321 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | 調査<br>Probing | 杖/Staff | 23 | 30 | 30:1 | 50 | 2000 | 1d2 | 0 |  | 9 |  |  | エゾマツの<br>Spruce |
| 320 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-95.svg" width="10" height="16" alt="_" title="_ · Red"> | 邪悪存在退散<br>Dispel Evil | 杖/Staff | 24 | 50 | 35:1, 50:1 | 50 | 1200 | 1d2 | 0 |  | 8 |  |  | 紫檀の<br>Rosewood |
| 324 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-95.svg" width="10" height="16" alt="_" title="_ · Brown"> | 力<br>Power | 杖/Staff | 25 | 70 | 50:4, 60:4, 70:2 | 50 | 4000 | 1d2 | 0 |  | 5 |  |  | クルミの<br>Walnut |
| 327 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | 聖浄<br>Holiness | 杖/Staff | 26 | 70 | 70:2 | 50 | 4500 | 1d2 | 0 |  | 5 |  |  | 竹の<br>Bamboo |
| 323 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | 抹殺<br>Genocide | 杖/Staff | 27 | 80 | 75:5 | 50 | 30000 | 1d2 | 0 |  | 4 |  |  | チークの<br>Teak |
| 304 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | 地震<br>Earthquakes | 杖/Staff | 28 | 40 | 40:1 | 50 | 350 | 1d2 | 0 |  | 9 |  |  | 西洋スギの<br>Cedar |
| 307 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-95.svg" width="10" height="16" alt="_" title="_ · Light Brown"> | *破壊*<br>*Destruction* | 杖/Staff | 29 | 50 | 50:1 | 50 | 7500 | 1d2 | 0 |  | 5 |  |  | ミズキの<br>Dogwood |
| 608 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-95.svg" width="10" height="16" alt="_" title="_ · Yellow"> | 死人返し<br>Animate Dead | 杖/Staff | 30 | 35 | 35:1 | 50 | 800 | 1d2 | 0 |  | 8 |  |  | 金色の<br>Golden |
| 629 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-95.svg" width="10" height="16" alt="_" title="_ · Gray"> | 魔力の嵐<br>Mana Storm | 杖/Staff | 31 | 85 | 85:4 | 50 | 7000 | 1d2 | 0 |  | 5 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  | トネリコの<br>Ashen |
| 658 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-95.svg" width="10" height="16" alt="_" title="_ · Gray"> | 杖<br>Staff | 杖/Staff | 32 | 1 |  | 50 | 20 | 1d2 | 0 |  | 20 | 完全名表示 |  | 月桂樹の<br>Gnarled |

## 魔法棒/Wand (tval 65)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 275 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | 回復モンスター<br>Heal Monster | 魔法棒/Wand | 0 | 2 | 2:1 | 10 | 0 | 1d1 | 0 |  | 6 |  |  | マグネシウムの<br>Magnesium |
| 276 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | スピード・モンスター<br>Haste Monster | 魔法棒/Wand | 1 | 20 | 20:1 | 10 | 1 | 1d1 | 0 |  | 6 |  |  | モリブデンの<br>Molybdenum |
| 283 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-45.svg" width="10" height="16" alt="-" title="- · White"> | クローン・モンスター<br>Clone Monster | 魔法棒/Wand | 2 | 15 | 15:1 | 10 | 0 | 1d1 | 0 |  | 6 |  |  | タングステンの<br>Tungsten |
| 285 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | テレポート・アウェイ<br>Teleport Other | 魔法棒/Wand | 3 | 20 | 20:1 | 10 | 350 | 1d1 | 0 |  | 12 |  |  | 亜鉛の<br>Zinc |
| 286 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-45.svg" width="10" height="16" alt="-" title="- · Light Brown"> | トラップ解除<br>Disarming | 魔法棒/Wand | 4 | 20 | 20:1 | 10 | 700 | 1d1 | 0 |  | 10 |  |  | 銅メッキの<br>Copper-Plated |
| 281 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | トラップ/ドア破壊<br>Trap/Door Destruction | 魔法棒/Wand | 5 | 10 | 10:1 | 10 | 100 | 1d1 | 0 |  | 15 |  |  | ブリキの<br>Tin |
| 273 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-45.svg" width="10" height="16" alt="-" title="- · Yellow"> | 岩石溶解<br>Stone to Mud | 魔法棒/Wand | 6 | 10 | 10:1, 40:1 | 10 | 300 | 1d1 | 0 |  | 12 |  |  | 金の<br>Gold |
| 269 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-45.svg" width="10" height="16" alt="-" title="- · Light Blue"> | 光<br>Light | 魔法棒/Wand | 7 | 3 | 3:1 | 10 | 200 | 1d1 | 0 |  | 17 |  |  | アルミの<br>Aluminum |
| 279 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | スリープ・モンスター<br>Sleep Monster | 魔法棒/Wand | 8 | 5 | 5:1 | 10 | 500 | 1d1 | 0 |  | 16 |  |  | 銀の<br>Silver |
| 277 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-45.svg" width="10" height="16" alt="-" title="- · Light Brown"> | スロウ・モンスター<br>Slow Monster | 魔法棒/Wand | 9 | 5 | 2:1 | 10 | 500 | 1d1 | 0 |  | 17 |  |  | ニッケルの<br>Nickel |
| 278 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-45.svg" width="10" height="16" alt="-" title="- · Red"> | パニック・モンスター<br>Confuse Monster | 魔法棒/Wand | 10 | 5 | 3:1 | 10 | 500 | 1d1 | 0 |  | 15 |  |  | 錆びた<br>Rusty |
| 284 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | 恐慌モンスター<br>Scare Monster | 魔法棒/Wand | 11 | 10 | 10:4 | 10 | 500 | 1d1 | 0 |  | 9 |  |  | ジルコンの<br>Zirconium |
| 280 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | 衰弱<br>Hypodynamia | 魔法棒/Wand | 12 | 50 | 50:1 | 10 | 1200 | 1d1 | 0 |  | 7 |  |  | 鋼鉄の<br>Steel |
| 274 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-45.svg" width="10" height="16" alt="-" title="- · Gray"> | チェンジ・モンスター<br>Polymorph | 魔法棒/Wand | 13 | 20 | 20:1 | 10 | 400 | 1d1 | 0 |  | 15 |  |  | 鉄の<br>Iron |
| 290 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | 悪臭雲<br>Stinking Cloud | 魔法棒/Wand | 14 | 5 | 5:1 | 10 | 400 | 1d1 | 0 |  | 15 |  |  | 亜鉛メッキの<br>Zinc-Plated |
| 282 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-45.svg" width="10" height="16" alt="-" title="- · White"> | マジック・ミサイル<br>Magic Missile | 魔法棒/Wand | 15 | 2 | 2:1 | 10 | 200 | 1d1 | 0 |  | 17 |  |  | チタンの<br>Titanium |
| 294 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-45.svg" width="10" height="16" alt="-" title="- · Light Brown"> | アシッド・ボルト<br>Acid Bolts | 魔法棒/Wand | 16 | 30 | 30:1 | 10 | 950 | 1d1 | 0 |  | 15 |  |  | 真鍮の<br>Brass |
| 270 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-45.svg" width="10" height="16" alt="-" title="- · Dark Gray"> | 懐柔<br>Tame Monster | 魔法棒/Wand | 17 | 30 | 30:2 | 10 | 1500 | 1d1 | 0 |  | 9 |  |  | 鋳鉄の<br>Cast Iron |
| 272 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-45.svg" width="10" height="16" alt="-" title="- · Light Brown"> | ファイア・ボルト<br>Fire Bolts | 魔法棒/Wand | 18 | 30 | 30:1 | 10 | 1000 | 1d1 | 0 |  | 15 |  |  | 銅の<br>Copper |
| 271 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-45.svg" width="10" height="16" alt="-" title="- · White"> | アイス・ボルト<br>Frost Bolts | 魔法棒/Wand | 19 | 20 | 20:1 | 10 | 800 | 1d1 | 0 |  | 12 |  |  | クロムの<br>Chromium |
| 291 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-45.svg" width="10" height="16" alt="-" title="- · Light Blue"> | アシッド・ボール<br>Acid Balls | 魔法棒/Wand | 20 | 50 | 50:1 | 10 | 1650 | 1d1 | 0 |  | 8 | 酸で劣化しない |  | ミスリルの<br>Mithril |
| 287 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-45.svg" width="10" height="16" alt="-" title="- · Yellow"> | サンダー・ボール<br>Lightning Balls | 魔法棒/Wand | 21 | 35 | 35:1 | 10 | 1200 | 1d1 | 0 |  | 13 | 電撃で劣化しない |  | 金メッキの<br>Gold-Plated |
| 289 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | ファイア・ボール<br>Fire Balls | 魔法棒/Wand | 22 | 50 | 50:1 | 10 | 1800 | 1d1 | 0 |  | 7 | 火炎で劣化しない |  | スズメッキの<br>Tin-Plated |
| 288 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | アイス・ボール<br>Cold Balls | 魔法棒/Wand | 23 | 40 | 40:1 | 10 | 1500 | 1d1 | 0 |  | 9 | 冷気で劣化しない |  | 銀メッキの<br>Silver-Plated |
| 292 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-45.svg" width="10" height="16" alt="-" title="- · Light Brown"> | 謎<br>Wonder | 魔法棒/Wand | 24 | 3 | 3:1 | 10 | 250 | 1d1 | 0 |  | 24 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  | 青銅の<br>Bronze |
| 298 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-45.svg" width="10" height="16" alt="-" title="- · White"> | 分解<br>Disintegrate | 魔法棒/Wand | 25 | 60 | 60:4 | 10 | 3000 | 1d1 | 0 |  | 4 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  | 象牙の<br>Ivory |
| 295 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-45.svg" width="10" height="16" alt="-" title="- · White"> | ドラゴンの火炎<br>Dragon's Flame | 魔法棒/Wand | 26 | 50 | 50:4 | 10 | 2400 | 1d1 | 0 |  | 5 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  | プラチナの<br>Platinum |
| 296 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-45.svg" width="10" height="16" alt="-" title="- · Gray"> | ドラゴンの冷気<br>Dragon's Frost | 魔法棒/Wand | 27 | 50 | 50:4 | 10 | 2400 | 1d1 | 0 |  | 5 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  | 鉛の<br>Lead |
| 297 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-45.svg" width="10" height="16" alt="-" title="- · Gray"> | ドラゴン・ブレス<br>Dragon's Breath | 魔法棒/Wand | 28 | 60 | 60:4 | 10 | 2400 | 1d1 | 0 |  | 5 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  | 鉛メッキの<br>Lead-Plated |
| 299 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-45.svg" width="10" height="16" alt="-" title="- · Violet"> | ロケット<br>Rockets | 魔法棒/Wand | 29 | 75 | 75:4 | 10 | 9500 | 1d1 | 0 |  | 4 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  | アダマンタイトの<br>Adamantite |
| 628 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-45.svg" width="10" height="16" alt="-" title="- · Light Red"> | 衝撃<br>Striking | 魔法棒/Wand | 30 | 65 | 65:3 | 10 | 4000 | 1d1 | 0 |  | 6 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  | イリヂウムの<br>Uridium |
| 641 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-45.svg" width="10" height="16" alt="-" title="- · Red"> | 消滅<br>Annihilation | 魔法棒/Wand | 31 | 60 | 60:4 | 10 | 10000 | 1d1 | 0 |  | 4 |  |  | 六角形の<br>Hexagonal |

## ロッド/Rod (tval 66)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 352 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-45.svg" width="10" height="16" alt="-" title="- · White"> | トラップ感知<br>Trap Location | ロッド/Rod | 0 | 5 | 3:4, 5:1 | 15 | 100 | 1d1 | 0 |  | 15 |  |  | クロムの<br>Chromium |
| 351 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-45.svg" width="10" height="16" alt="-" title="- · Dark Gray"> | ドア/階段感知<br>Door/Stair Location | ロッド/Rod | 1 | 15 | 7:4, 15:1 | 15 | 1000 | 1d1 | 0 |  | 70 |  |  | 鋳鉄の<br>Cast Iron |
| 372 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-45.svg" width="10" height="16" alt="-" title="- · Light Blue"> | 鑑定<br>Perception | ロッド/Rod | 2 | 35 | 25:32, 50:8 | 15 | 13000 | 1d1 | 0 |  | 10 |  |  | ミスリルの<br>Mithril |
| 354 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-45.svg" width="10" height="16" alt="-" title="- · Yellow"> | 帰還<br>Recall | ロッド/Rod | 3 | 30 | 15:16, 30:4 | 15 | 4000 | 1d1 | 0 |  | 60 |  |  | 金の<br>Gold |
| 355 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-45.svg" width="10" height="16" alt="-" title="- · Gray"> | イルミネーション<br>Illumination | ロッド/Rod | 4 | 12 | 6:4, 12:1 | 15 | 1000 | 1d1 | 0 |  | 16 |  |  | 鉄の<br>Iron |
| 371 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | 周辺感知<br>Enlightenment | ロッド/Rod | 5 | 65 | 33:16, 65:4 | 15 | 10000 | 1d1 | 0 |  | 99 |  |  | 亜鉛メッキの<br>Zinc-Plated |
| 375 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-45.svg" width="10" height="16" alt="-" title="- · White"> | 全感知<br>Detection | ロッド/Rod | 6 | 30 | 15:32, 30:8 | 15 | 5000 | 1d1 | 0 |  | 99 |  |  | プラチナの<br>Platinum |
| 353 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-45.svg" width="10" height="16" alt="-" title="- · Light Brown"> | 調査<br>Probing | ロッド/Rod | 7 | 40 | 20:16, 40:4 | 15 | 4000 | 1d1 | 0 |  | 50 |  |  | 銅の<br>Copper |
| 373 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-45.svg" width="10" height="16" alt="-" title="- · Light Brown"> | 癒し<br>Curing | ロッド/Rod | 8 | 65 | 33:32, 65:8 | 15 | 15000 | 1d1 | 0 |  | 99 |  |  | 青銅の<br>Bronze |
| 374 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-45.svg" width="10" height="16" alt="-" title="- · Light Brown"> | 体力回復<br>Healing | ロッド/Rod | 9 | 80 | 40:32, 80:8 | 15 | 20000 | 1d1 | 0 |  | 999 |  |  | 真鍮の<br>Brass |
| 376 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-45.svg" width="10" height="16" alt="-" title="- · Gray"> | 全復活<br>Restoration | ロッド/Rod | 10 | 80 | 40:64, 80:16 | 15 | 25000 | 1d1 | 0 |  | 999 |  |  | 鉛の<br>Lead |
| 377 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-45.svg" width="10" height="16" alt="-" title="- · Gray"> | スピード<br>Speed | ロッド/Rod | 11 | 60 | 48:64, 95:16 | 15 | 50000 | 1d1 | 0 |  | 99 |  |  | 鉛メッキの<br>Lead-Plated |
| 378 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-45.svg" width="10" height="16" alt="-" title="- · White"> | 害虫駆除<br>Pesticide | ロッド/Rod | 12 | 3 | 13:8, 25:2 | 15 | 1000 | 1d1 | 0 |  | 2 |  |  | 象牙の<br>Ivory |
| 364 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-45.svg" width="10" height="16" alt="-" title="- · White"> | テレポート・アウェイ<br>Teleport Other | ロッド/Rod | 13 | 45 | 23:8, 45:2 | 15 | 1400 | 1d1 | 0 |  | 25 |  |  | タングステンの<br>Tungsten |
| 365 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | トラップ解除<br>Disarming | ロッド/Rod | 14 | 35 | 18:4, 35:1 | 15 | 2100 | 1d1 | 0 |  | 22 |  |  | ジルコンの<br>Zirconium |
| 356 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | 光<br>Light | ロッド/Rod | 15 | 10 | 5:4, 10:1 | 15 | 500 | 1d1 | 0 |  | 9 |  |  | マグネシウムの<br>Magnesium |
| 362 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | スリープ・モンスター<br>Sleep Monster | ロッド/Rod | 16 | 30 | 15:4, 30:1 | 15 | 1500 | 1d1 | 0 |  | 18 |  |  | ブリキの<br>Tin |
| 361 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | スロウ・モンスター<br>Slow Monster | ロッド/Rod | 17 | 30 | 15:4, 30:1 | 15 | 1500 | 1d1 | 0 |  | 20 |  |  | 鋼鉄の<br>Steel |
| 363 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-45.svg" width="10" height="16" alt="-" title="- · White"> | 衰弱<br>Hypodynamia | ロッド/Rod | 18 | 75 | 38:16, 75:4 | 15 | 3600 | 1d1 | 0 |  | 23 |  |  | チタンの<br>Titanium |
| 360 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | チェンジ・モンスター<br>Polymorph | ロッド/Rod | 19 | 35 | 18:4, 35:1 | 15 | 1200 | 1d1 | 0 |  | 25 |  |  | 銀の<br>Silver |
| 370 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | アシッド・ボルト<br>Acid Bolts | ロッド/Rod | 20 | 40 | 20:4, 40:1 | 15 | 3500 | 1d1 | 0 |  | 12 |  |  | スズメッキの<br>Tin-Plated |
| 357 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | サンダー・ボルト<br>Lightning Bolts | ロッド/Rod | 21 | 20 | 10:4, 20:1 | 15 | 2000 | 1d1 | 0 |  | 11 |  |  | モリブデンの<br>Molybdenum |
| 359 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-45.svg" width="10" height="16" alt="-" title="- · Red"> | ファイア・ボルト<br>Fire Bolts | ロッド/Rod | 22 | 30 | 15:4, 30:1 | 15 | 3000 | 1d1 | 0 |  | 15 |  |  | 錆びた<br>Rusty |
| 358 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-45.svg" width="10" height="16" alt="-" title="- · Light Brown"> | アイス・ボルト<br>Frost Bolts | ロッド/Rod | 23 | 25 | 13:4, 25:1 | 15 | 2500 | 1d1 | 0 |  | 13 |  |  | ニッケルの<br>Nickel |
| 369 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | アシッド・ボール<br>Acid Balls | ロッド/Rod | 24 | 70 | 35:4, 70:1 | 15 | 5500 | 1d1 | 0 |  | 27 |  |  | 銀メッキの<br>Silver-Plated |
| 366 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-45.svg" width="10" height="16" alt="-" title="- · Light Gray"> | サンダー・ボール<br>Lightning Balls | ロッド/Rod | 25 | 55 | 28:4, 55:1 | 15 | 4000 | 1d1 | 0 |  | 23 |  |  | 亜鉛の<br>Zinc |
| 368 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-45.svg" width="10" height="16" alt="-" title="- · Yellow"> | ファイア・ボール<br>Fire Balls | ロッド/Rod | 26 | 75 | 38:4, 75:1 | 15 | 5000 | 1d1 | 0 |  | 30 |  |  | 金メッキの<br>Gold-Plated |
| 367 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-45.svg" width="10" height="16" alt="-" title="- · Light Brown"> | アイス・ボール<br>Cold Balls | ロッド/Rod | 27 | 60 | 30:4, 60:1 | 15 | 4500 | 1d1 | 0 |  | 25 |  |  | 銅メッキの<br>Copper-Plated |
| 350 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-45.svg" width="10" height="16" alt="-" title="- · Light Blue"> | 壊滅<br>Havoc | ロッド/Rod | 28 | 100 | 50:32, 100:8 | 15 | 150000 | 1d1 | 0 |  | 250 |  |  | アルミの<br>Aluminum |
| 583 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-45.svg" width="10" height="16" alt="-" title="- · Violet"> | 岩石溶解<br>Stone to Mud | ロッド/Rod | 29 | 40 | 20:12, 40:3 | 10 | 3000 | 1d1 | 0 |  | 25 |  |  | アダマンタイトの<br>Adamantite |
| 642 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-45.svg" width="10" height="16" alt="-" title="- · Light Red"> | 反感<br>Aggravate Monster | ロッド/Rod | 30 | 30 | 15:8, 30:2 | 10 | 0 | 1d1 | 0 |  | 9 |  |  | イリヂウムの<br>Uridium |

## 羊皮紙/Parchment (tval 69)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 636 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-63.svg" width="10" height="16" alt="?" title="? · Orange"> | 冒険者のための中つ国ガイド<br>Adventurer's guide to Middle Earth | 羊皮紙/Parchment | 0 | 0 | 0:255 | 5 | 1 |  |  |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 675 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-63.svg" width="10" height="16" alt="?" title="? · Orange"> | モルデンカイネン著『洞察の魔法大全』第1巻<br>Mordekainen's Magical Compendium of Deep Thought Vol 1. | 羊皮紙/Parchment | 1 | 0 | 0:255 | 5 | 1 |  |  |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 676 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-63.svg" width="10" height="16" alt="?" title="? · Orange"> | モルデンカイネン著『洞察の魔法大全』第2巻<br>Mordekainen's Magical Compendium of Deep Thought Vol 2. | 羊皮紙/Parchment | 2 | 0 | 0:255 | 5 | 1 |  |  |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 677 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-63.svg" width="10" height="16" alt="?" title="? · Orange"> | モルデンカイネン著『洞察の魔法大全』第3巻<br>Mordekainen's Magical Compendium of Deep Thought Vol 3. | 羊皮紙/Parchment | 3 | 0 | 0:255 | 5 | 1 |  |  |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 678 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-63.svg" width="10" height="16" alt="?" title="? · Orange"> | アーティファクトの伝承　第1巻　武器編<br>Artifact Lore, Vol. I "Ancient Weapons" | 羊皮紙/Parchment | 4 | 0 | 0:255 | 5 | 1 |  |  |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 679 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-63.svg" width="10" height="16" alt="?" title="? · Orange"> | アーティファクトの伝承　第2巻　防具編<br>Artifact Lore, Vol. II, "Ancient Armor" | 羊皮紙/Parchment | 5 | 0 | 0:255 | 5 | 1 |  |  |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 680 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-63.svg" width="10" height="16" alt="?" title="? · Orange"> | アーティファクトの伝承　第3巻　アクセサリ編<br>Artifact Lore, Vol. III, "Ancient Magical Tools" | 羊皮紙/Parchment | 6 | 0 | 0:255 | 5 | 1 |  |  |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 681 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-63.svg" width="10" height="16" alt="?" title="? · Orange"> | 宝の地図<br>Treasure map | 羊皮紙/Parchment | 7 | 0 | 0:255 | 5 | 1 |  |  |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |

## 巻物/Scroll (tval 70)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 208 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 暗闇<br>Darkness | 巻物/Scroll | 0 | 1 | 1:1 | 5 | 0 |  |  |  | 0 |  |  | 骨動 文攫 羅尾<br>fapay doea |
| 202 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | エキサイト・モンスター<br>Aggravate Monster | 巻物/Scroll | 1 | 5 | 5:1 | 5 | 0 |  |  |  | 0 |  |  | 五惨 竜天 実森<br>itemar habyt |
| 215 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 防具呪縛<br>Curse Armor | 巻物/Scroll | 2 | 50 | 50:1 | 5 | 0 |  |  |  | 0 |  |  | 牙感 倒 胆<br>alacre re org |
| 213 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 武器呪縛<br>Curse Weapon | 巻物/Scroll | 3 | 50 | 50:1 | 5 | 0 |  |  |  | 0 |  |  | 知津 羅色 垢<br>prokaks wahish |
| 184 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | サモン・モンスター<br>Summon Monster | 巻物/Scroll | 4 | 1 | 1:1 | 5 | 0 |  |  |  | 0 |  |  | 起武 痍 陽翔<br>binvom cosmung |
| 216 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | サモン・アンデッド<br>Summon Undead | 巻物/Scroll | 5 | 15 | 15:1 | 5 | 0 |  |  |  | 0 |  |  | 毒全 翔完 進事<br>umgar danri |
| 601 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | ペット召喚<br>Summon Pet | 巻物/Scroll | 6 | 30 | 30:2 | 5 | 1000 |  |  |  | 0 |  |  | 武鳴 空 神合<br>he proktab |
| 203 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | トラップ創造<br>Trap Creation | 巻物/Scroll | 7 | 10 | 10:1 | 5 | 0 |  |  |  | 0 |  |  | 文味 倒魑 扈<br>wahx our gre |
| 185 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | ショート・テレポート<br>Phase Door | 巻物/Scroll | 8 | 1 | 1:1 | 5 | 15 |  |  |  | 0 |  |  | 幻収 縫 落牙<br>ankh sanfu bit |
| 186 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | テレポート<br>Teleportation | 巻物/Scroll | 9 | 10 | 10:1 | 5 | 40 |  |  |  | 0 |  |  | 大 尾歌 胆津<br>arzemi zunag |
| 187 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | テレポート・レベル<br>Teleport Level | 巻物/Scroll | 10 | 20 | 20:1 | 5 | 50 |  |  |  | 0 |  |  | 定故 五温 化鳴<br>bie xuxuval |
| 220 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 帰還の詔<br>Word of Recall | 巻物/Scroll | 11 | 5 | 5:1 | 5 | 150 |  |  |  | 0 |  |  | 全 津乱 起起<br>re ab evssna |
| 176 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 鑑定<br>Identify | 巻物/Scroll | 12 | 1 | 1:1, 5:1, 10:1, 30:1 | 5 | 50 |  |  |  | 0 |  |  | 武一 識断 覇澹<br>temeep aks el |
| 177 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | *鑑定*<br>*Identify* | 巻物/Scroll | 13 | 30 | 30:2, 50:2, 80:2, 100:2 | 5 | 1500 |  |  |  | 0 |  |  | 刀 鳴 故幻<br>triapp trolpet |
| 180 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 解呪<br>Remove Curse | 巻物/Scroll | 14 | 10 | 10:2, 20:1 | 5 | 100 |  |  |  | 0 |  |  | 扈 闇歌 身化<br>byti sne |
| 191 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | *解呪*<br>*Remove Curse* | 巻物/Scroll | 15 | 50 | 50:2, 75:2 | 5 | 4000 |  |  |  | 0 |  |  | 食地 臓臓 扈知<br>bluju wex blu |
| 175 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 防具強化<br>Enchant Armor | 巻物/Scroll | 16 | 15 | 15:1 | 5 | 250 |  |  |  | 0 |  |  | 風起 併蛇 用<br>rolsan triple |
| 173 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 武器命中率上昇<br>Enchant Weapon To-Hit | 巻物/Scroll | 17 | 15 | 15:1 | 5 | 250 |  |  |  | 0 |  |  | 尽惨 吸 楚起<br>mipay sun |
| 174 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 武器ダメージ増加<br>Enchant Weapon To-Dam | 巻物/Scroll | 18 | 15 | 15:1 | 5 | 250 |  |  |  | 0 |  |  | 幻横 尽道 万変<br>batuni blaame |
| 214 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | *防具強化*<br>*Enchant Armor* | 巻物/Scroll | 20 | 50 | 50:1 | 5 | 1000 |  |  |  | 0 |  |  | 出惨 体 未合<br>klimon bieder |
| 212 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | *武器強化*<br>*Enchant Weapon* | 巻物/Scroll | 21 | 50 | 50:1 | 5 | 1000 |  |  |  | 0 |  |  | 武没 完毒 八回<br>vlytox |
| 206 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 魔力充填<br>Recharging | 巻物/Scroll | 22 | 40 | 40:1 | 5 | 200 |  |  |  | 0 |  |  | 乱完 根夏 扈鬼<br>klis glenash |
| 566 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 凡庸<br>Mundanity | 巻物/Scroll | 23 | 13 | 13:10 | 5 | 3000 |  |  |  | 0 |  |  | 動起 神落 六魎<br>danseh nejood |
| 181 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 光<br>Light | 巻物/Scroll | 24 | 0 | 0:1, 3:1, 10:1 | 5 | 15 |  |  |  | 0 |  |  | 九 飛腑 魍面<br>misat dernin |
| 189 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 魔法の地図<br>Magic Mapping | 巻物/Scroll | 25 | 5 | 5:1 | 5 | 40 |  |  |  | 0 |  |  | 陰両 腑 神 万<br>rea fri elip |
| 192 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 財宝感知<br>Treasure Detection | 巻物/Scroll | 26 | 0 | 0:1 | 5 | 15 |  |  |  | 0 |  |  | 起転 試覇 柳<br>ner fidtri |
| 193 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | アイテム感知<br>Object Detection | 巻物/Scroll | 27 | 0 | 0:1 | 5 | 15 |  |  |  | 0 |  |  | 覇十 横能 国純<br>for mic rol |
| 194 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | トラップ感知<br>Trap Detection | 巻物/Scroll | 28 | 5 | 5:1, 10:1 | 5 | 35 |  |  |  | 0 |  |  | 魍四 後両 欠縦<br>sri nelgun |
| 197 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | ドア/階段感知<br>Door/Stair Location | 巻物/Scroll | 29 | 5 | 5:1, 10:1 | 5 | 35 |  |  |  | 0 |  |  | 七 乱能 興飛<br>sehsat ulkab |
| 201 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 透明物体感知<br>Detect Invisible | 巻物/Scroll | 30 | 1 | 1:1 | 5 | 15 |  |  |  | 0 |  |  | 無 日翔 惨魍<br>stafoo lechi |
| 210 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 空腹充足<br>Satisfy Hunger | 巻物/Scroll | 32 | 5 |  | 5 | 10 |  |  |  | 0 |  |  | 代風 軽地 感故<br>kli ing tadalf |
| 217 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 天恵<br>Blessing | 巻物/Scroll | 33 | 1 | 1:1 | 5 | 15 |  |  |  | 0 |  |  | 断縦 純 絶根<br>ooder dokrog |
| 218 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 聖唱歌<br>Holy Chant | 巻物/Scroll | 34 | 10 | 10:1 | 5 | 40 |  |  |  | 0 |  |  | 火回 絶胆 柳<br>nihum khomar |
| 219 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 聖祈言<br>Holy Prayer | 巻物/Scroll | 35 | 25 | 25:1 | 5 | 80 |  |  |  | 0 |  |  | 刀 生動 尾毒<br>wexab jahnag |
| 188 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | パニック・モンスター<br>Monster Confusion | 巻物/Scroll | 36 | 5 | 5:1 | 5 | 30 |  |  |  | 0 |  |  | 軽 倒 絶疾 夏<br>blaata arze |
| 209 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 対邪悪結界<br>Protection from Evil | 巻物/Scroll | 37 | 30 | 30:1 | 5 | 250 |  |  |  | 0 |  |  | 頭森 地跳 真骨<br>sefeng danod |
| 190 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 守りのルーン<br>Rune of Protection | 巻物/Scroll | 38 | 50 | 50:4, 90:2 | 5 | 1500 |  |  |  | 0 |  |  | 実 新牙 邪忍<br>sef unag famur |
| 204 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | トラップ/ドア破壊<br>Trap/Door Destruction | 巻物/Scroll | 39 | 10 | 10:1 | 5 | 50 |  |  |  | 0 |  |  | 収生 一 乱<br>erk bieklis |
| 221 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | *破壊*<br>*Destruction* | 巻物/Scroll | 41 | 40 | 40:1 | 5 | 750 |  |  |  | 0 |  |  | 魎故 刀 命 直<br>denmung ishbul |
| 211 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | アンデッド退散<br>Dispel Undead | 巻物/Scroll | 42 | 40 | 40:1 | 5 | 200 |  |  |  | 0 |  |  | 聞 地 退色<br>wah snofoo |
| 600 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 呪文<br>Spell | 巻物/Scroll | 43 | 10 | 10:8 | 5 | 1000 |  |  |  | 0 |  |  | 大嘗 真吸 回<br>nin xuxucre |
| 207 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 抹殺<br>Genocide | 巻物/Scroll | 44 | 40 | 40:4, 80:4 | 5 | 750 |  |  |  | 0 |  |  | 頭 一回 聞 確<br>ashval paylech |
| 200 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 周辺抹殺<br>Mass Genocide | 巻物/Scroll | 45 | 50 | 50:4, 100:4 | 5 | 1000 |  |  |  | 0 |  |  | 衣変 試死 魑<br>trolsee mex |
| 198 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 獲得<br>Acquirement | 巻物/Scroll | 46 | 20 | 20:8 | 5 | 100000 |  |  |  | 0 |  |  | 胆天 嘗面 刀横<br>klinej ere |
| 199 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | *獲得*<br>*Acquirement* | 巻物/Scroll | 47 | 60 | 60:16 | 5 | 200000 |  |  |  | 0 |  |  | 入 痍魑 純闇<br>snetrol uni |
| 182 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 炎<br>Fire | 巻物/Scroll | 48 | 50 | 50:4 | 5 | 1000 |  |  |  | 0 | 火炎で劣化しない |  | 死没 完後 両<br>onip batsat |
| 183 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 氷<br>Ice | 巻物/Scroll | 49 | 75 | 75:6 | 5 | 5000 |  |  |  | 0 | 冷気で劣化しない |  | 転 制 縫尽<br>shu urfor |
| 179 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | ログルス<br>Logrus | 巻物/Scroll | 50 | 100 | 100:8 | 5 | 10000 |  |  |  | 0 | 火炎で劣化しない, 酸で劣化しない, 冷気で劣化しない, 電撃で劣化しない |  | 試 空陽 尽化<br>comp turs |
| 178 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 噂<br>Rumour | 巻物/Scroll | 51 | 1 | 1:1 | 5 | 10 |  |  |  | 0 |  |  | 胆 肉 用竜<br>an gan nagblaa |
| 205 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | アーティファクト生成<br>Artifact Creation | 巻物/Scroll | 52 | 90 | 90:16 | 5 | 200000 |  |  |  | 0 |  |  | 化九 印制 行八<br>engsno argsan |
| 630 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | フロア・リセット<br>Reset Recall | 巻物/Scroll | 53 | 20 | 20:3 | 5 | 500 |  |  |  | 0 |  |  | 併化 万錯 創胆<br>unjah blu comp |
| 650 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 援軍<br>Summon Kin | 巻物/Scroll | 54 | 30 | 30:2 | 5 | 1000 |  |  |  | 0 |  |  | 刀化 縦 武魎<br>bulther valish |
| 667 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | 誰得<br>Amusement | 巻物/Scroll | 55 | 20 | 20:6 | 5 | 100 |  |  |  | 0 |  |  | 云邪 麻 螺彌<br>unjah marlami |
| 668 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | *誰得*<br>*Amusement* | 巻物/Scroll | 56 | 20 | 60:8 | 5 | 500 |  |  |  | 0 |  |  | 挽怒 那 務故<br>bandeo nagmurkho |

## 薬/Potion (tval 75)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 224 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-33.svg" width="10" height="16" alt="!" title="! · White"> | 水<br>Water | 薬/Potion | 0 | 0 | 0:1 | 4 | 1 | 1d1 | 0 |  | 200 | フレーバー固定 |  | 透明な<br>Clear |
| 223 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-33.svg" width="10" height="16" alt="!" title="! · Light Brown"> | リンゴジュース<br>Apple Juice | 薬/Potion | 1 | 0 | 0:1 | 4 | 1 | 1d1 | 0 |  | 250 | フレーバー固定 |  | 薄茶色の<br>Light Brown |
| 222 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-33.svg" width="10" height="16" alt="!" title="! · Green"> | スライムモルドジュース<br>Slime Mold Juice | 薬/Potion | 2 | 0 | 0:1 | 4 | 2 | 1d1 | 0 |  | 400 | フレーバー固定 |  | よどんだ緑の<br>Icky Green |
| 250 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-33.svg" width="10" height="16" alt="!" title="! · Blue"> | のろま<br>Slowness | 薬/Potion | 4 | 1 | 1:1 | 4 | 0 | 1d1 | 0 |  | 50 |  |  | 青く輝く<br>Metallic Blue |
| 255 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-33.svg" width="10" height="16" alt="!" title="! · Orange"> | 塩水<br>Salt Water | 薬/Potion | 5 | 0 | 0:1 | 4 | 0 | 1d1 | 0 |  | 0 |  |  | オレンジ斑の<br>Orange Speckled |
| 248 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-33.svg" width="10" height="16" alt="!" title="! · Light Green"> | 毒<br>Poison | 薬/Potion | 6 | 3 | 3:1 | 4 | 0 | 1d1 | 0 |  | 0 |  |  | 薄い緑色の<br>Light Green |
| 246 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-33.svg" width="10" height="16" alt="!" title="! · Violet"> | 盲目<br>Blindness | 薬/Potion | 7 | 0 | 0:1 | 4 | 0 | 1d1 | 0 |  | 0 |  |  | 藍色の<br>Indigo |
| 247 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-33.svg" width="10" height="16" alt="!" title="! · Light Blue"> | 酔っ払い<br>Booze | 薬/Potion | 9 | 0 | 0:1 | 4 | 0 | 1d1 | 0 |  | 50 |  |  | 薄い青色の<br>Light Blue |
| 245 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-33.svg" width="10" height="16" alt="!" title="! · Light Gray"> | 眠り<br>Sleep | 薬/Potion | 11 | 0 | 0:1 | 4 | 0 | 1d1 | 0 |  | 100 |  |  | ぼやけた色の<br>Hazy |
| 254 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-33.svg" width="10" height="16" alt="!" title="! · Orange"> | 記憶喪失<br>Lose Memories | 薬/Potion | 13 | 10 | 10:1 | 4 | 0 | 1d1 | 0 |  | 0 |  |  | オレンジ色の<br>Orange |
| 416 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-33.svg" width="10" height="16" alt="!" title="! · Light Red"> | 破滅<br>Ruination | 薬/Potion | 15 | 40 | 40:8 | 4 | 0 | 20d20 | 0 |  | 0 |  |  | 刺激臭のする<br>Pungent |
| 226 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-33.svg" width="10" height="16" alt="!" title="! · Blue"> | 脆弱<br>Weakness | 薬/Potion | 16 | 3 | 3:1 | 4 | 0 | 3d12 | 0 |  | 0 |  |  | 青い<br>Blue |
| 229 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-33.svg" width="10" height="16" alt="!" title="! · Brown"> | 無知<br>Stupidity | 薬/Potion | 17 | 20 | 20:1 | 4 | 0 | 1d1 | 0 |  | 0 |  |  | 茶色の<br>Brown |
| 232 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-33.svg" width="10" height="16" alt="!" title="! · Light Green"> | 愚鈍<br>Naivety | 薬/Potion | 18 | 20 | 20:1 | 4 | 0 | 1d1 | 0 |  | 0 |  |  | 薄黄緑色の<br>Chartreuse |
| 438 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-33.svg" width="10" height="16" alt="!" title="! · Brown"> | 不器用<br>Clumsiness | 薬/Potion | 19 | 5 | 5:1 | 4 | 0 | 1d1 | 0 |  | 0 |  |  | 悪臭のする<br>Stinking |
| 439 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-33.svg" width="10" height="16" alt="!" title="! · White"> | 病気<br>Sickliness | 薬/Potion | 20 | 10 | 10:1 | 4 | 0 | 1d1 | 0 |  | 0 |  |  | 象牙色の<br>Ivory White |
| 235 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-33.svg" width="10" height="16" alt="!" title="! · Red"> | 醜悪<br>Ugliness | 薬/Potion | 21 | 20 | 20:1 | 4 | 0 | 1d1 | 0 |  | 0 |  |  | 紅色の<br>Crimson |
| 417 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-33.svg" width="10" height="16" alt="!" title="! · Red"> | 爆発<br>Detonations | 薬/Potion | 22 | 60 | 60:8 | 4 | 10000 | 25d25 | 0 |  | 0 |  |  | よどんだ赤の<br>Clotted Red |
| 415 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-33.svg" width="10" height="16" alt="!" title="! · Violet"> | 死<br>Death | 薬/Potion | 23 | 55 | 55:4 | 4 | 0 | 20d20 | 0 |  | 0 |  |  | 紫斑の<br>Violet Speckled |
| 267 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-33.svg" width="10" height="16" alt="!" title="! · White"> | 赤外線視力<br>Infra-vision | 薬/Potion | 24 | 3 | 3:1 | 4 | 20 | 1d1 | 0 |  | 0 |  |  | 白い<br>White |
| 263 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-33.svg" width="10" height="16" alt="!" title="! · Dark Gray"> | 透明物体感知<br>Detect Invisible | 薬/Potion | 25 | 3 | 3:1 | 4 | 50 | 1d1 | 0 |  | 0 |  |  | 煙った<br>Smoky |
| 264 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-33.svg" width="10" height="16" alt="!" title="! · Orange"> | 減毒<br>Slow Poison | 薬/Potion | 26 | 1 | 1:1 | 4 | 25 | 1d1 | 0 |  | 0 |  |  | 橙色の<br>Tangerine |
| 265 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-33.svg" width="10" height="16" alt="!" title="! · Violet"> | 解毒<br>Neutralize Poison | 薬/Potion | 27 | 5 | 5:1 | 4 | 75 | 1d1 | 0 |  | 0 |  |  | スミレ色の<br>Violet |
| 259 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-33.svg" width="10" height="16" alt="!" title="! · Violet"> | 恐いもの知らず<br>Boldness | 薬/Potion | 28 | 1 | 1:1 | 4 | 10 | 1d1 | 0 |  | 0 |  |  | 紫色の<br>Purple |
| 249 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-33.svg" width="10" height="16" alt="!" title="! · Red"> | スピード<br>Speed | 薬/Potion | 29 | 1 | 1:1, 40:1, 60:1 | 4 | 75 | 1d1 | 0 |  | 0 |  |  | マゼンタ色の<br>Magenta |
| 261 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-33.svg" width="10" height="16" alt="!" title="! · Red"> | 耐火<br>Resist Heat | 薬/Potion | 30 | 1 | 1:1 | 4 | 30 | 1d1 | 0 |  | 0 |  |  | 赤斑の<br>Red Speckled |
| 262 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-33.svg" width="10" height="16" alt="!" title="! · Light Gray"> | 耐冷<br>Resist Cold | 薬/Potion | 31 | 1 | 1:1 | 4 | 30 | 1d1 | 0 |  | 0 |  |  | 銀斑の<br>Silver Speckled |
| 257 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-33.svg" width="10" height="16" alt="!" title="! · Light Red"> | ヒーロー<br>Heroism | 薬/Potion | 32 | 1 | 1:1 | 4 | 35 | 1d1 | 0 |  | 0 |  |  | ピンク斑の<br>Pink Speckled |
| 258 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-33.svg" width="10" height="16" alt="!" title="! · Violet"> | 狂戦士化<br>Berserk Strength | 薬/Potion | 33 | 20 | 20:3 | 4 | 100 | 1d1 | 0 |  | 0 |  |  | 黒褐色の<br>Puce |
| 437 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-33.svg" width="10" height="16" alt="!" title="! · Yellow"> | 軽傷の治癒<br>Cure Light Wounds | 薬/Potion | 34 | 0 | 0:1, 1:1, 3:1 | 4 | 15 | 1d1 | 0 |  | 50 |  |  | 金色の<br>Gold |
| 240 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-33.svg" width="10" height="16" alt="!" title="! · Yellow"> | 重傷の治癒<br>Cure Serious Wounds | 薬/Potion | 35 | 3 | 3:1 | 4 | 40 | 1d1 | 0 |  | 100 |  |  | 金斑の<br>Gold Speckled |
| 241 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-33.svg" width="10" height="16" alt="!" title="! · Gray"> | 致命傷の治癒<br>Cure Critical Wounds | 薬/Potion | 36 | 5 | 5:1 | 4 | 100 | 1d1 | 0 |  | 100 |  |  | 灰色の<br>Gray |
| 242 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-33.svg" width="10" height="16" alt="!" title="! · Gray"> | 体力回復<br>Healing | 薬/Potion | 37 | 15 | 15:1, 30:1, 60:1, 80:1 | 4 | 900 | 1d1 | 0 |  | 200 |  |  | 灰斑の<br>Gray Speckled |
| 419 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-33.svg" width="10" height="16" alt="!" title="! · Yellow"> | *体力回復*<br>*Healing* | 薬/Potion | 38 | 40 | 40:4, 60:2, 80:1 | 4 | 4500 | 1d1 | 0 |  | 0 |  |  | ねばった黄色の<br>Oily Yellow |
| 420 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-33.svg" width="10" height="16" alt="!" title="! · Green"> | 生命<br>Life | 薬/Potion | 39 | 60 | 60:4, 100:2 | 4 | 10000 | 1d1 | 0 |  | 0 |  |  | 暗緑色の<br>Gloopy Green |
| 266 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-33.svg" width="10" height="16" alt="!" title="! · Red"> | 魔力復活<br>Restore Mana | 薬/Potion | 40 | 15 | 25:2, 40:2, 60:2, 90:2 | 4 | 3000 | 1d1 | 0 |  | 0 |  |  | 朱色の<br>Vermilion |
| 260 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-33.svg" width="10" height="16" alt="!" title="! · Red"> | 経験値復活<br>Restore Life Levels | 薬/Potion | 41 | 40 | 40:1 | 4 | 400 | 1d1 | 0 |  | 0 |  |  | 赤い<br>Red |
| 227 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-33.svg" width="10" height="16" alt="!" title="! · Blue"> | 腕力復活<br>Restore Strength | 薬/Potion | 42 | 25 | 25:1 | 4 | 300 | 1d1 | 0 |  | 0 |  |  | 青斑の<br>Blue Speckled |
| 230 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-33.svg" width="10" height="16" alt="!" title="! · Brown"> | 知能復活<br>Restore Intelligence | 薬/Potion | 43 | 25 | 25:1 | 4 | 300 | 1d1 | 0 |  | 0 |  |  | 茶斑の<br>Brown Speckled |
| 233 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-33.svg" width="10" height="16" alt="!" title="! · White"> | 賢さ復活<br>Restore Wisdom | 薬/Potion | 44 | 25 | 25:1 | 4 | 300 | 1d1 | 0 |  | 0 |  |  | 濁った<br>Cloudy |
| 252 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-33.svg" width="10" height="16" alt="!" title="! · Green"> | 器用さ復活<br>Restore Dexterity | 薬/Potion | 45 | 25 | 25:1 | 4 | 300 | 1d1 | 0 |  | 0 |  |  | 緑に輝く<br>Metallic Green |
| 253 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-33.svg" width="10" height="16" alt="!" title="! · Violet"> | 耐久力復活<br>Restore Constitution | 薬/Potion | 46 | 25 | 25:1 | 4 | 300 | 1d1 | 0 |  | 0 |  |  | 紫に輝く<br>Metallic Purple |
| 236 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-33.svg" width="10" height="16" alt="!" title="! · Light Blue"> | 魅力復活<br>Restore Charisma | 薬/Potion | 47 | 20 | 20:1 | 4 | 300 | 1d1 | 0 |  | 0 |  |  | シアン色の<br>Cyan |
| 225 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-33.svg" width="10" height="16" alt="!" title="! · Light Blue"> | 腕力<br>Strength | 薬/Potion | 48 | 20 | 20:8, 30:4, 80:4 | 4 | 20000 | 1d1 | 0 |  | 0 |  |  | 紺碧の<br>Azure |
| 228 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-33.svg" width="10" height="16" alt="!" title="! · Dark Gray"> | 知能<br>Intelligence | 薬/Potion | 49 | 20 | 20:8, 30:4, 80:4 | 4 | 20000 | 1d1 | 0 |  | 0 |  |  | 黒い<br>Black |
| 231 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-33.svg" width="10" height="16" alt="!" title="! · Light Gray"> | 賢さ<br>Wisdom | 薬/Potion | 50 | 20 | 20:8, 30:4, 80:4 | 4 | 20000 | 1d1 | 0 |  | 0 |  |  | 泡だった<br>Bubbling |
| 251 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-33.svg" width="10" height="16" alt="!" title="! · Red"> | 器用さ<br>Dexterity | 薬/Potion | 51 | 20 | 20:8, 30:4, 80:4 | 4 | 20000 | 1d1 | 0 |  | 0 |  |  | 赤く輝く<br>Metallic Red |
| 243 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-33.svg" width="10" height="16" alt="!" title="! · Green"> | 耐久力<br>Constitution | 薬/Potion | 52 | 20 | 20:8, 30:4, 80:4 | 4 | 20000 | 1d1 | 0 |  | 0 |  |  | 緑色の<br>Green |
| 234 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-33.svg" width="10" height="16" alt="!" title="! · Light Brown"> | 魅力<br>Charisma | 薬/Potion | 53 | 20 | 10:8, 20:4, 70:4 | 4 | 3000 | 1d1 | 0 |  | 0 |  |  | 銅斑の<br>Copper Speckled |
| 673 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-33.svg" width="10" height="16" alt="!" title="! · Light Blue"> | 自己変容<br>Self-Polymorph | 薬/Potion | 54 | 50 | 50:4 | 4 | 5000 | 1d1 | 0 |  | 0 |  |  | 虹色に輝く<br>Rainbow colored |
| 418 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-33.svg" width="10" height="16" alt="!" title="! · Light Red"> | 増強<br>Augmentation | 薬/Potion | 55 | 40 | 40:16 | 4 | 80000 | 1d1 | 0 |  | 0 |  |  | ドロドロの<br>Viscous Pink |
| 256 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-33.svg" width="10" height="16" alt="!" title="! · Light Red"> | 啓蒙<br>Enlightenment | 薬/Potion | 56 | 25 | 25:1, 50:1, 100:1 | 4 | 2400 | 1d1 | 0 |  | 0 |  |  | ピンク色の<br>Pink |
| 422 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-33.svg" width="10" height="16" alt="!" title="! · Yellow"> | *啓蒙*<br>*Enlightenment* | 薬/Potion | 57 | 70 | 70:4 | 4 | 60000 | 1d1 | 0 |  | 0 |  |  | 黄斑の<br>Yellow Speckled |
| 421 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-33.svg" width="10" height="16" alt="!" title="! · Violet"> | 自己分析<br>Self Knowledge | 薬/Potion | 58 | 40 | 40:1 | 4 | 2000 | 1d1 | 0 |  | 0 |  |  | 輝く<br>Shimmering |
| 244 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-33.svg" width="10" height="16" alt="!" title="! · Green"> | 経験<br>Experience | 薬/Potion | 59 | 65 | 65:1 | 4 | 25000 | 1d1 | 0 |  | 0 |  |  | 緑斑の<br>Green Speckled |
| 268 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-33.svg" width="10" height="16" alt="!" title="! · Yellow"> | 耐性<br>Resistance | 薬/Potion | 60 | 20 | 20:1, 45:1, 80:1, 100:1 | 4 | 750 | 1d1 | 0 |  | 100 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  | 黄色い<br>Yellow |
| 237 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-33.svg" width="10" height="16" alt="!" title="! · Blue"> | 癒し<br>Curing | 薬/Potion | 61 | 18 | 18:1, 40:1 | 4 | 250 | 1d1 | 0 |  | 100 |  |  | 群青色の<br>Dark Blue |
| 238 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-33.svg" width="10" height="16" alt="!" title="! · Green"> | 無敵<br>Invulnerability | 薬/Potion | 62 | 90 | 90:9 | 4 | 100000 | 1d1 | 0 |  | -2500 |  |  | 深い緑の<br>Dark Green |
| 239 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-33.svg" width="10" height="16" alt="!" title="! · Red"> | 新生<br>New Life | 薬/Potion | 63 | 50 | 30:8 | 4 | 25000 | 1d1 | 0 |  | 100 |  |  | 深い赤色の<br>Dark Red |
| 595 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-33.svg" width="10" height="16" alt="!" title="! · Light Blue"> | ネオ・つよしスペシャル<br>Neo-Tsuyoshi Special | 薬/Potion | 64 | 15 | 15:6 | 4 | 2000 | 1d1 | 0 |  | 0 |  |  | 空色の<br>Sky Blue |
| 603 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-33.svg" width="10" height="16" alt="!" title="! · White"> | つよしスペシャル<br>Tsuyoshi Special | 薬/Potion | 65 | 10 | 10:2 | 4 | 0 | 1d1 | 0 |  | 0 |  |  | 銀色の<br>Silver |
| 617 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-33.svg" width="10" height="16" alt="!" title="! · Red"> | 突然変異<br>Polymorph | 薬/Potion | 66 | 50 | 50:4 | 4 | 5000 | 1d1 | 0 |  | 0 |  |  | 赤銅色の<br>Bronze |

## 油つぼ/Flask (tval 77)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 348 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-33.svg" width="10" height="16" alt="!" title="! · Yellow"> | 油つぼ<br>Flask of oil | 油つぼ/Flask | 0 | 1 | 1:1 | 10 | 3 | 2d6 | 0 |  | 7500 |  |  |  |

## 食料/Food (tval 80)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 15 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-44.svg" width="10" height="16" alt="," title=", · Red"> | 毒<br>Poison | 食料/Food | 0 | 5 | 5:1, 5:1 | 1 | 0 | 4d4 | 0 |  | 500 |  |  | 赤い<br>Red |
| 1 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-44.svg" width="10" height="16" alt="," title=", · Blue"> | 盲目<br>Blindness | 食料/Food | 1 | 5 | 5:1 | 1 | 0 |  |  |  | 500 |  |  | 青い<br>Blue |
| 2 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-44.svg" width="10" height="16" alt="," title=", · Dark Gray"> | 恐怖<br>Paranoia | 食料/Food | 2 | 5 | 5:1 | 1 | 0 |  |  |  | 500 |  |  | 黒い<br>Black |
| 3 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-44.svg" width="10" height="16" alt="," title=", · Dark Gray"> | 混乱<br>Confusion | 食料/Food | 3 | 5 | 5:1 | 1 | 0 |  |  |  | 500 |  |  | 黒斑の<br>Black Spotted |
| 4 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-44.svg" width="10" height="16" alt="," title=", · Brown"> | 幻覚<br>Hallucination | 食料/Food | 4 | 10 | 10:1 | 1 | 0 |  |  |  | 500 |  |  | 茶色の<br>Brown |
| 17 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-44.svg" width="10" height="16" alt="," title=", · Light Brown"> | 麻痺<br>Paralysis | 食料/Food | 5 | 20 | 20:1 | 1 | 0 |  |  |  | 500 |  |  | 黄褐色の<br>Tan |
| 9 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-44.svg" width="10" height="16" alt="," title=", · Light Gray"> | 脆弱<br>Weakness | 食料/Food | 6 | 10 | 10:1 | 1 | 0 | 5d5 | 0 |  | 500 |  |  | 苔むした<br>Furry |
| 16 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-44.svg" width="10" height="16" alt="," title=", · Gray"> | 病気<br>Sickness | 食料/Food | 7 | 10 | 10:1 | 1 | 0 | 4d4 | 0 |  | 500 |  |  | ねばねばした<br>Slimy |
| 13 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-44.svg" width="10" height="16" alt="," title=", · Light Green"> | 無知<br>Stupidity | 食料/Food | 8 | 15 | 15:1 | 1 | 0 |  |  |  | 500 |  |  | 黄緑の<br>Light Green |
| 14 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-44.svg" width="10" height="16" alt="," title=", · Violet"> | 愚鈍<br>Naivety | 食料/Food | 9 | 15 | 15:1 | 1 | 0 |  |  |  | 500 |  |  | スミレ色の<br>Violet |
| 10 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-44.svg" width="10" height="16" alt="," title=", · Green"> | 病弱<br>Unhealth | 食料/Food | 10 | 15 | 15:1 | 1 | 50 | 10d10 | 0 |  | 500 |  |  | 緑の<br>Green |
| 19 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-44.svg" width="10" height="16" alt="," title=", · White"> | 疾病<br>Disease | 食料/Food | 11 | 20 | 20:1 | 1 | 50 | 10d10 | 0 |  | 500 |  |  | 白斑の<br>White Spotted |
| 5 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-44.svg" width="10" height="16" alt="," title=", · Blue"> | 毒消し<br>Cure Poison | 食料/Food | 12 | 10 | 10:1 | 1 | 60 |  |  |  | 500 |  |  | 群青の<br>Dark Blue |
| 6 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-44.svg" width="10" height="16" alt="," title=", · Green"> | 盲目治癒<br>Cure Blindness | 食料/Food | 13 | 10 | 10:1 | 1 | 50 |  |  |  | 500 |  |  | 深緑の<br>Dark Green |
| 7 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-44.svg" width="10" height="16" alt="," title=", · Red"> | 恐怖除去<br>Cure Paranoia | 食料/Food | 14 | 10 | 10:1 | 1 | 25 |  |  |  | 500 |  |  | 紅色の<br>Dark Red |
| 8 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-44.svg" width="10" height="16" alt="," title=", · Yellow"> | 混乱脱出<br>Cure Confusion | 食料/Food | 15 | 10 | 10:1 | 1 | 50 |  |  |  | 500 |  |  | 黄色い<br>Yellow |
| 20 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-44.svg" width="10" height="16" alt="," title=", · Brown"> | 重傷の治癒<br>Cure Serious Wounds | 食料/Food | 16 | 15 | 15:1 | 2 | 75 |  |  |  | 500 |  |  | しわしわの<br>Wrinkled |
| 18 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-44.svg" width="10" height="16" alt="," title=", · White"> | 腕力復活<br>Restore Strength | 食料/Food | 17 | 20 | 20:1 | 1 | 350 |  |  |  | 500 |  |  | 白い<br>White |
| 11 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-44.svg" width="10" height="16" alt="," title=", · Gray"> | 耐久力復活<br>Restore Constitution | 食料/Food | 18 | 20 | 20:1 | 1 | 350 |  |  |  | 500 |  |  | グレーの<br>Grey |
| 12 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-44.svg" width="10" height="16" alt="," title=", · Light Blue"> | 全復活<br>Restoring | 食料/Food | 19 | 20 | 20:8, 30:4, 40:1 | 1 | 1000 |  |  |  | 500 |  |  | 空色の<br>Light Blue |
| 22 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-44.svg" width="10" height="16" alt="," title=", · Light Brown"> | ビスケット<br>Hard Biscuit | 食料/Food | 32 | 0 |  | 2 | 1 |  |  |  | 500 |  |  |  |
| 23 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-44.svg" width="10" height="16" alt="," title=", · Brown"> | 乾し肉<br>Strip of Venison | 食料/Food | 33 | 0 |  | 2 | 2 |  |  |  | 1500 |  |  |  |
| 21 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-44.svg" width="10" height="16" alt="," title=", · Light Brown"> | 食料<br>Ration of Food | 食料/Food | 35 | 0 | 0:1, 5:1, 10:1, 20:1 | 10 | 3 |  |  |  | 5000 |  |  |  |
| 24 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-44.svg" width="10" height="16" alt="," title=", · Green"> | スライムモルド<br>Slime Mold | 食料/Food | 36 | 1 | 1:1 | 5 | 2 |  |  |  | 3000 |  |  |  |
| 25 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-44.svg" width="10" height="16" alt="," title=", · Light Blue"> | エルフの行糧<br>Piece of Elvish Waybread | 食料/Food | 37 | 5 | 5:1, 10:1 | 3 | 30 |  |  |  | 7500 |  |  |  |
| 26 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-44.svg" width="10" height="16" alt="," title=", · Yellow"> | 高級エール<br>Pint of Fine Ale | 食料/Food | 38 | 0 |  | 5 | 1 |  |  |  | 500 |  |  |  |
| 27 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-44.svg" width="10" height="16" alt="," title=", · Red"> | 高級ワイン<br>Pint of Fine Wine | 食料/Food | 39 | 0 |  | 10 | 2 |  |  |  | 1000 |  |  |  |

## 生命の魔法書/Life Spellbook (tval 90)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 330 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-63.svg" width="10" height="16" alt="?" title="? · Light Gray"> | [一般祈祷]<br>[Book of Common Prayer] | 生命の魔法書/Life Spellbook | 0 | 10 | 10:1 | 30 | 100 | 1d1 | 0 |  | 0 |  |  |  |
| 331 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-63.svg" width="10" height="16" alt="?" title="? · Light Gray"> | [上級祈祷]<br>[High Mass] | 生命の魔法書/Life Spellbook | 1 | 20 | 20:1 | 30 | 1000 | 1d1 | 0 |  | 0 |  |  |  |
| 332 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | [一角獣の書]<br>[Book of the Unicorn] | 生命の魔法書/Life Spellbook | 2 | 50 | 50:1 | 30 | 25000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 333 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | [聖杯の加護]<br>[Blessings of the Grail] | 生命の魔法書/Life Spellbook | 3 | 90 | 90:3 | 30 | 100000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |

## 仙術の魔法書/Sorcery Spellbook (tval 91)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 334 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-63.svg" width="10" height="16" alt="?" title="? · Light Blue"> | [入門書]<br>[Beginner's Handbook] | 仙術の魔法書/Sorcery Spellbook | 0 | 10 | 10:1 | 30 | 100 | 1d1 | 0 |  | 0 |  |  |  |
| 335 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-63.svg" width="10" height="16" alt="?" title="? · Light Blue"> | [仙人の書]<br>[Master Sorcerer's Handbook] | 仙術の魔法書/Sorcery Spellbook | 1 | 20 | 20:1 | 30 | 1000 | 1d1 | 0 |  | 0 |  |  |  |
| 336 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-63.svg" width="10" height="16" alt="?" title="? · Blue"> | [紋様仙術]<br>[Pattern Sorcery] | 仙術の魔法書/Sorcery Spellbook | 2 | 50 | 50:1 | 30 | 25000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 337 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-63.svg" width="10" height="16" alt="?" title="? · Blue"> | [力の魔道書]<br>[Grimoire of Power] | 仙術の魔法書/Sorcery Spellbook | 3 | 90 | 90:3 | 30 | 100000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |

## 自然の魔法書/Nature Spellbook (tval 92)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 379 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-63.svg" width="10" height="16" alt="?" title="? · Light Green"> | [野性の召喚]<br>[Call of the Wild] | 自然の魔法書/Nature Spellbook | 0 | 10 | 10:1 | 30 | 100 | 1d1 | 0 |  | 0 |  |  |  |
| 380 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-63.svg" width="10" height="16" alt="?" title="? · Light Green"> | [自然の秘術]<br>[Nature Mastery] | 自然の魔法書/Nature Spellbook | 1 | 20 | 20:1 | 30 | 1000 | 1d1 | 0 |  | 0 |  |  |  |
| 381 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-63.svg" width="10" height="16" alt="?" title="? · Green"> | [自然の恵み]<br>[Nature's Gifts] | 自然の魔法書/Nature Spellbook | 2 | 50 | 50:1 | 30 | 25000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 382 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-63.svg" width="10" height="16" alt="?" title="? · Green"> | [自然の脅威]<br>[Nature's Wrath] | 自然の魔法書/Nature Spellbook | 3 | 80 | 80:2 | 30 | 100000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |

## カオスの魔法書/Chaos Spellbook (tval 93)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 383 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-63.svg" width="10" height="16" alt="?" title="? · Light Red"> | [カオスの徴]<br>[Sign of Chaos] | カオスの魔法書/Chaos Spellbook | 0 | 10 | 10:1 | 30 | 100 | 1d1 | 0 |  | 0 |  |  |  |
| 384 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-63.svg" width="10" height="16" alt="?" title="? · Light Red"> | [カオス秘術]<br>[Chaos Mastery] | カオスの魔法書/Chaos Spellbook | 1 | 20 | 20:1 | 30 | 1000 | 1d1 | 0 |  | 0 |  |  |  |
| 385 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-63.svg" width="10" height="16" alt="?" title="? · Red"> | [カオス魔導]<br>[Chaos Channels] | カオスの魔法書/Chaos Spellbook | 2 | 50 | 50:1 | 30 | 25000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 386 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-63.svg" width="10" height="16" alt="?" title="? · Red"> | [ハルマゲドン大全]<br>[Armageddon Tome] | カオスの魔法書/Chaos Spellbook | 3 | 90 | 90:3 | 30 | 100000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |

## 暗黒の魔法書/Death Spellbook (tval 94)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 387 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-63.svg" width="10" height="16" alt="?" title="? · Dark Gray"> | [暗黒祈祷]<br>[Black Prayers] | 暗黒の魔法書/Death Spellbook | 0 | 10 | 10:1 | 30 | 100 | 1d1 | 0 |  | 0 |  |  |  |
| 388 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-63.svg" width="10" height="16" alt="?" title="? · Dark Gray"> | [暗黒大成]<br>[Black Mass] | 暗黒の魔法書/Death Spellbook | 1 | 20 | 20:1 | 30 | 1000 | 1d1 | 0 |  | 0 |  |  |  |
| 423 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-63.svg" width="10" height="16" alt="?" title="? · Violet"> | [暗黒魔導]<br>[Black Channels] | 暗黒の魔法書/Death Spellbook | 2 | 50 | 50:1 | 30 | 25000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 424 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-63.svg" width="10" height="16" alt="?" title="? · Violet"> | [ネクロノミコン]<br>[Necronomicon] | 暗黒の魔法書/Death Spellbook | 3 | 90 | 90:3 | 30 | 100000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |

## トランプの魔法書/Trump Spellbook (tval 95)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 512 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-63.svg" width="10" height="16" alt="?" title="? · Orange"> | [召喚と奇術]<br>[Conjurings Tricks] | トランプの魔法書/Trump Spellbook | 0 | 10 | 10:1 | 30 | 100 | 1d1 | 0 |  | 0 |  |  |  |
| 513 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-63.svg" width="10" height="16" alt="?" title="? · Orange"> | [万物のデッキ]<br>[Deck of Many Things] | トランプの魔法書/Trump Spellbook | 1 | 20 | 20:1 | 30 | 1000 | 1d1 | 0 |  | 0 |  |  |  |
| 514 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-63.svg" width="10" height="16" alt="?" title="? · Brown"> | [運命の切札]<br>[Trumps of Doom] | トランプの魔法書/Trump Spellbook | 2 | 50 | 50:1 | 30 | 25000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 515 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-63.svg" width="10" height="16" alt="?" title="? · Brown"> | [ファイブ・エース]<br>[Five Aces] | トランプの魔法書/Trump Spellbook | 3 | 90 | 90:3 | 30 | 100000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |

## 秘術の魔法書/Arcane Spellbook (tval 96)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 516 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-63.svg" width="10" height="16" alt="?" title="? · Gray"> | [初心者教本]<br>[Cantrips for Beginners] | 秘術の魔法書/Arcane Spellbook | 0 | 10 | 10:1 | 30 | 100 | 1d1 | 0 |  | 0 |  |  |  |
| 517 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-63.svg" width="10" height="16" alt="?" title="? · Gray"> | [小秘術]<br>[Minor Arcana] | 秘術の魔法書/Arcane Spellbook | 1 | 15 | 15:1 | 30 | 250 | 1d1 | 0 |  | 0 |  |  |  |
| 518 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-63.svg" width="10" height="16" alt="?" title="? · Gray"> | [大秘術]<br>[Major Arcana] | 秘術の魔法書/Arcane Spellbook | 2 | 20 | 20:1 | 30 | 1000 | 1d1 | 0 |  | 0 |  |  |  |
| 519 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-63.svg" width="10" height="16" alt="?" title="? · Gray"> | [秘術大全]<br>[Manual of Mastery] | 秘術の魔法書/Arcane Spellbook | 3 | 25 | 25:1 | 30 | 2500 | 1d1 | 0 |  | 0 |  |  |  |

## 匠の魔法書/Craft Spellbook (tval 97)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 604 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-63.svg" width="10" height="16" alt="?" title="? · Yellow"> | [新弟子用教本]<br>[Handbook for Pupils] | 匠の魔法書/Craft Spellbook | 0 | 10 | 10:1 | 30 | 100 | 1d1 | 0 |  | 0 |  |  |  |
| 605 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-63.svg" width="10" height="16" alt="?" title="? · Yellow"> | [有段者への道]<br>[Grade Holder's Book] | 匠の魔法書/Craft Spellbook | 1 | 20 | 20:1 | 30 | 1000 | 1d1 | 0 |  | 0 |  |  |  |
| 606 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-63.svg" width="10" height="16" alt="?" title="? · Light Brown"> | [師範代の書]<br>[Note of Acting Master] | 匠の魔法書/Craft Spellbook | 2 | 50 | 50:1 | 30 | 25000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 607 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-brown-63.svg" width="10" height="16" alt="?" title="? · Light Brown"> | [悟りの書]<br>[Spiritual Enlightenment] | 匠の魔法書/Craft Spellbook | 3 | 90 | 90:3 | 30 | 100000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |

## 悪魔の魔法書/Daemon Spellbook (tval 98)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 646 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-63.svg" width="10" height="16" alt="?" title="? · Light Red"> | [闇夜の呪い]<br>[Dark Incantations] | 悪魔の魔法書/Daemon Spellbook | 0 | 10 | 10:1 | 30 | 100 | 1d1 | 0 |  | 0 |  |  |  |
| 647 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-red-63.svg" width="10" height="16" alt="?" title="? · Light Red"> | [不朽の儀式]<br>[Immortal Rituals] | 悪魔の魔法書/Daemon Spellbook | 1 | 20 | 20:1 | 30 | 1000 | 1d1 | 0 |  | 0 |  |  |  |
| 648 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-63.svg" width="10" height="16" alt="?" title="? · Red"> | [悪魔の叡知]<br>[Demonthoughts] | 悪魔の魔法書/Daemon Spellbook | 2 | 50 | 50:1 | 30 | 25000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 649 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-63.svg" width="10" height="16" alt="?" title="? · Red"> | [劫火の魔書]<br>[Hellfire Tome] | 悪魔の魔法書/Daemon Spellbook | 3 | 90 | 90:3 | 30 | 100000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |

## 破邪の魔法書/Crusade Spellbook (tval 99)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 654 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-63.svg" width="10" height="16" alt="?" title="? · Light Gray"> | [徒弟読本]<br>[Rites of Initiation] | 破邪の魔法書/Crusade Spellbook | 0 | 10 | 10:1 | 30 | 100 | 1d1 | 0 |  | 0 |  |  |  |
| 655 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-63.svg" width="10" height="16" alt="?" title="? · Light Gray"> | [戦術指南]<br>[Ways of War] | 破邪の魔法書/Crusade Spellbook | 1 | 20 | 20:1 | 30 | 1000 | 1d1 | 0 |  | 0 |  |  |  |
| 656 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | [退魔払邪]<br>[Exorcism and Dispelling] | 破邪の魔法書/Crusade Spellbook | 2 | 50 | 50:1 | 30 | 25000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 657 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | [天神怒罰]<br>[Wrath of God] | 破邪の魔法書/Crusade Spellbook | 3 | 90 | 90:3 | 30 | 100000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |

## 歌集/Music Spellbook (tval 105)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 631 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-63.svg" width="10" height="16" alt="?" title="? · Light Gray"> | [見習い教本]<br>[Apprentice Handbook] | 歌集/Music Spellbook | 0 | 10 | 10:1 | 30 | 100 | 1d1 | 0 |  | 0 |  |  |  |
| 632 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-63.svg" width="10" height="16" alt="?" title="? · Light Gray"> | [詩人楽曲集]<br>[Minstrel's Music] | 歌集/Music Spellbook | 1 | 20 | 20:1 | 30 | 1000 | 1d1 | 0 |  | 0 |  |  |  |
| 633 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | [リヴェンデルの竪琴]<br>[Harps of Rivendell] | 歌集/Music Spellbook | 2 | 50 | 50:1 | 30 | 25000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 634 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-63.svg" width="10" height="16" alt="?" title="? · White"> | [ベレリアンドの詩]<br>[Lays of Beleriand] | 歌集/Music Spellbook | 3 | 90 | 90:3 | 30 | 100000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |

## 武芸の書/Book of Kendo (tval 106)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 637 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-63.svg" width="10" height="16" alt="?" title="? · Orange"> | [武芸諸譜]<br>[Bugei Shofu] | 武芸の書/Book of Kendo | 0 | 10 | 10:1 | 30 | 100 | 1d1 | 0 |  | 0 |  |  |  |
| 638 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-orange-63.svg" width="10" height="16" alt="?" title="? · Orange"> | [柳生武芸帳]<br>[Yagyuu Bugeichou] | 武芸の書/Book of Kendo | 1 | 20 | 20:1 | 30 | 1000 | 1d1 | 0 |  | 0 |  |  |  |
| 639 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-63.svg" width="10" height="16" alt="?" title="? · Brown"> | [五輪書]<br>[Gorinnosho] | 武芸の書/Book of Kendo | 2 | 50 | 50:1 | 30 | 25000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 640 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-63.svg" width="10" height="16" alt="?" title="? · Brown"> | [北辰一刀流皆伝]<br>[Hokusin Ittouryuu Kaiden] | 武芸の書/Book of Kendo | 3 | 90 | 90:3 | 30 | 100000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |

## 呪術の魔法書/Hex Spellbook (tval 107)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 663 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-63.svg" width="10" height="16" alt="?" title="? · Violet"> | [呪術入門]<br>[Handbook of Hex] | 呪術の魔法書/Hex Spellbook | 0 | 10 | 10:1 | 30 | 100 | 1d1 | 0 |  | 0 |  |  |  |
| 664 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-violet-63.svg" width="10" height="16" alt="?" title="? · Violet"> | [上級呪法]<br>[High Curse] | 呪術の魔法書/Hex Spellbook | 1 | 20 | 20:1 | 30 | 1000 | 1d1 | 0 |  | 0 |  |  |  |
| 665 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-63.svg" width="10" height="16" alt="?" title="? · Dark Gray"> | [怨恨呪縛]<br>[Curse and Spelling] | 呪術の魔法書/Hex Spellbook | 2 | 50 | 50:1 | 30 | 25000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |
| 666 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-63.svg" width="10" height="16" alt="?" title="? · Dark Gray"> | [禁呪法大全]<br>[Forbidden Cursebook] | 呪術の魔法書/Hex Spellbook | 3 | 90 | 90:3 | 30 | 100000 | 1d1 | 0 |  | 0 | 酸で劣化しない, 電撃で劣化しない, 火炎で劣化しない, 冷気で劣化しない |  |  |

## 金塊/Gold (tval 127)

| ID / ID | 記号 / Sym | 名前 / Name | 種別 / Type | 副種別 / Sub | 階層 / Lvl | 希少度 / Rarity | 重量 / Wt | 価格 / Cost | ダイス / Dice | AC / AC | 補正 / Bonuses | パラメータ / Pval | フラグ / Flags | 発動 / Activate | 未鑑定名 / Flavor |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 480 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-36.svg" width="10" height="16" alt="$" title="$ · Brown"> | 銅塊<br>copper | 金塊/Gold | 1 | 1 | 1:1, 1:1 | 0 | 5 |  |  |  | 0 |  |  |  |
| 481 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-36.svg" width="10" height="16" alt="$" title="$ · Brown"> | 銅塊<br>copper | 金塊/Gold | 2 | 1 | 1:1, 1:1 | 0 | 6 |  |  |  | 0 |  |  |  |
| 482 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-brown-36.svg" width="10" height="16" alt="$" title="$ · Brown"> | 銅塊<br>copper | 金塊/Gold | 3 | 1 | 1:1, 1:1 | 0 | 7 |  |  |  | 0 |  |  |  |
| 483 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-36.svg" width="10" height="16" alt="$" title="$ · Gray"> | 銀塊<br>silver | 金塊/Gold | 4 | 1 | 1:3, 5:2, 6:1 | 0 | 9 |  |  |  | 0 |  |  |  |
| 484 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-36.svg" width="10" height="16" alt="$" title="$ · Gray"> | 銀塊<br>silver | 金塊/Gold | 5 | 1 | 1:3, 5:2, 8:1 | 0 | 10 |  |  |  | 0 |  |  |  |
| 485 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-gray-36.svg" width="10" height="16" alt="$" title="$ · Gray"> | 銀塊<br>silver | 金塊/Gold | 6 | 1 | 1:3, 5:2, 10:1 | 0 | 11 |  |  |  | 0 |  |  |  |
| 486 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-36.svg" width="10" height="16" alt="$" title="$ · Red"> | ガーネット<br>garnets | 金塊/Gold | 7 | 1 | 1:12, 5:10, 10:8, 12:5 | 0 | 22 |  |  |  | 0 |  |  |  |
| 487 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-36.svg" width="10" height="16" alt="$" title="$ · Red"> | ガーネット<br>garnets | 金塊/Gold | 8 | 1 | 1:12, 5:10, 10:8, 14:5 | 0 | 24 |  |  |  | 0 |  |  |  |
| 488 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-36.svg" width="10" height="16" alt="$" title="$ · Yellow"> | 金塊<br>gold | 金塊/Gold | 9 | 1 | 1:10, 5:3, 10:2, 16:1 | 0 | 15 |  |  |  | 0 |  |  |  |
| 489 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-36.svg" width="10" height="16" alt="$" title="$ · Yellow"> | 金塊<br>gold | 金塊/Gold | 10 | 1 | 1:10, 5:3, 10:2, 18:1 | 0 | 16 |  |  |  | 0 |  |  |  |
| 490 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-yellow-36.svg" width="10" height="16" alt="$" title="$ · Yellow"> | 金塊<br>gold | 金塊/Gold | 11 | 1 | 1:10, 5:3, 10:2, 20:1 | 0 | 17 |  |  |  | 0 |  |  |  |
| 491 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-gray-36.svg" width="10" height="16" alt="$" title="$ · Light Gray"> | オパール<br>opals | 金塊/Gold | 12 | 1 | 1:15, 10:10, 20:6, 22:5 | 0 | 40 |  |  |  | 0 |  |  |  |
| 492 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-blue-36.svg" width="10" height="16" alt="$" title="$ · Blue"> | サファイア<br>sapphires | 金塊/Gold | 13 | 1 | 1:15, 10:10, 20:6, 24:5 | 0 | 48 |  |  |  | 0 |  |  |  |
| 493 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-red-36.svg" width="10" height="16" alt="$" title="$ · Red"> | ルビー<br>rubies | 金塊/Gold | 14 | 1 | 1:15, 10:12, 20:8, 26:6 | 0 | 52 |  |  |  | 0 |  |  |  |
| 494 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-white-36.svg" width="10" height="16" alt="$" title="$ · White"> | ダイヤモンド<br>diamonds | 金塊/Gold | 15 | 1 | 1:15, 10:12, 20:8, 28:6 | 0 | 56 |  |  |  | 0 |  |  |  |
| 495 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-green-36.svg" width="10" height="16" alt="$" title="$ · Green"> | エメラルド<br>emeralds | 金塊/Gold | 16 | 1 | 1:15, 10:12, 20:8, 30:6 | 0 | 64 |  |  |  | 0 |  |  |  |
| 496 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-blue-36.svg" width="10" height="16" alt="$" title="$ · Light Blue"> | ミスリル<br>mithril | 金塊/Gold | 17 | 1 | 1:25, 10:16, 25:12, 40:8 | 0 | 120 |  |  |  | 0 |  |  |  |
| 497 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-light-green-36.svg" width="10" height="16" alt="$" title="$ · Light Green"> | アダマンタイト<br>adamantite | 金塊/Gold | 18 | 1 | 1:25, 10:16, 25:12, 50:8 | 0 | 160 |  |  |  | 0 |  |  |  |
| 682 | <img src="https://raw.githubusercontent.com/wiki/dis-/hengband/images/glyph-dark-gray-36.svg" width="10" height="16" alt="$" title="$ · Dark Gray"> | 黒曜石<br>obsidians | 金塊/Gold | 19 | 1 | 1:12, 5:10, 10:8, 12:5 | 0 | 20 |  |  |  | 0 |  |  |  |

---

### 凡例 / Legend

<details>
<summary>アイテム種別 (tval) / Item Type (tval) (53)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `1` | 骨 | Skeleton |
| `2` | 空きビン | Bottle |
| `3` | がらくた | Junk |
| `4` | 笛 | Whistle |
| `5` | くさび | Spike |
| `7` | 箱 | Chest |
| `8` | 人形 | Magical Figurine |
| `9` | 像 | Statue |
| `10` | 死体 | Corpse/Remains |
| `11` | モンスター・ボール | Capture Ball |
| `16` | 弾 | Shots |
| `17` | 矢 | Arrows |
| `18` | クロスボウの矢 | Bolts |
| `19` | 弓 | Bow |
| `20` | シャベル/つるはし | Digger |
| `21` | 鈍器 | Hafted Weapon |
| `22` | 長柄/斧 | Polearm |
| `23` | 刀剣 | Sword |
| `30` | 靴 | Boots |
| `31` | 籠手 | Gloves |
| `32` | 兜 | Helm |
| `33` | 冠 | Crown |
| `34` | 盾 | Shield |
| `35` | クローク | Cloak |
| `36` | 軽鎧 | Soft Armor |
| `37` | 重鎧 | Hard Armor |
| `38` | ドラゴン・スケイルメイル | Dragon Scale Mail |
| `39` | 光源 | Lite |
| `40` | アミュレット | Amulet |
| `45` | 指輪 | Ring |
| `50` | エクスプレスカード | Express Card |
| `55` | 杖 | Staff |
| `65` | 魔法棒 | Wand |
| `66` | ロッド | Rod |
| `69` | 羊皮紙 | Parchment |
| `70` | 巻物 | Scroll |
| `75` | 薬 | Potion |
| `77` | 油つぼ | Flask |
| `80` | 食料 | Food |
| `90` | 生命の魔法書 | Life Spellbook |
| `91` | 仙術の魔法書 | Sorcery Spellbook |
| `92` | 自然の魔法書 | Nature Spellbook |
| `93` | カオスの魔法書 | Chaos Spellbook |
| `94` | 暗黒の魔法書 | Death Spellbook |
| `95` | トランプの魔法書 | Trump Spellbook |
| `96` | 秘術の魔法書 | Arcane Spellbook |
| `97` | 匠の魔法書 | Craft Spellbook |
| `98` | 悪魔の魔法書 | Daemon Spellbook |
| `99` | 破邪の魔法書 | Crusade Spellbook |
| `105` | 歌集 | Music Spellbook |
| `106` | 武芸の書 | Book of Kendo |
| `107` | 呪術の魔法書 | Hex Spellbook |
| `127` | 金塊 | Gold |

</details>

<details>
<summary>表示色 / Display Color (16)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `Black` | 黒 | Black |
| `White` | 白 | White |
| `Gray` | 灰 | Gray |
| `Orange` | 橙 | Orange |
| `Red` | 赤 | Red |
| `Green` | 緑 | Green |
| `Blue` | 青 | Blue |
| `Brown` | 茶 | Brown |
| `Dark Gray` | 暗い灰色 | Dark Gray |
| `Light Gray` | 明るい灰色 | Light Gray |
| `Violet` | 紫 | Violet |
| `Yellow` | 黄 | Yellow |
| `Light Red` | 明るい赤 | Light Red |
| `Light Green` | 明るい緑 | Light Green |
| `Light Blue` | 明るい青 | Light Blue |
| `Light Brown` | 明るい茶 | Light Brown |

</details>

<details>
<summary>能力フラグ / Ability Flags (45)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `SHOW_MODS` | 命中・ダメージ修正を表示 | Show to-hit/to-dam mods |
| `IGNORE_ACID` | 酸で劣化しない | Ignore acid damage |
| `IGNORE_ELEC` | 電撃で劣化しない | Ignore electricity |
| `IGNORE_FIRE` | 火炎で劣化しない | Ignore fire |
| `IGNORE_COLD` | 冷気で劣化しない | Ignore cold |
| `INSTA_ART` | 即アーティファクト化 | Instant artifact base |
| `RIDING` | 騎乗武器 | Suitable for riding |
| `HIDE_TYPE` | 種別を隠す | Hide bonus type in name |
| `FIXED_FLAVOR` | フレーバー固定 | Fixed flavor |
| `FULL_NAME` | 完全名表示 | Full name (no article) |
| `TUNNEL` | 採掘 | Digging |
| `CURSED` | 呪い | Cursed |
| `STR` | 腕力 | Strength |
| `INT` | 知能 | Intelligence |
| `WIS` | 賢さ | Wisdom |
| `DEX` | 器用さ | Dexterity |
| `CON` | 耐久力 | Constitution |
| `CHR` | 魅力 | Charisma |
| `SEARCH` | 探索 | Searching |
| `FREE_ACT` | 麻痺知らず | Free action |
| `SEE_INVIS` | 透明視認 | See invisible |
| `HOLD_EXP` | 経験値維持 | Hold experience |
| `REFLECT` | 反射 | Reflection |
| `RES_ACID` | 耐酸 | Resist acid |
| `RES_ELEC` | 耐電撃 | Resist electricity |
| `RES_FIRE` | 耐火炎 | Resist fire |
| `RES_COLD` | 耐冷気 | Resist cold |
| `RES_POIS` | 耐毒 | Resist poison |
| `RES_LITE` | 耐閃光 | Resist light |
| `RES_DARK` | 耐暗黒 | Resist darkness |
| `RES_CONF` | 耐混乱 | Resist confusion |
| `RES_SOUND` | 耐轟音 | Resist sound |
| `RES_SHARDS` | 耐破片 | Resist shards |
| `RES_NEXUS` | 耐因果混乱 | Resist nexus |
| `RES_CHAOS` | 耐カオス | Resist chaos |
| `RES_DISEN` | 耐劣化 | Resist disenchantment |
| `SUST_STR` | 腕力維持 | Sustain STR |
| `SUST_INT` | 知能維持 | Sustain INT |
| `SUST_WIS` | 賢さ維持 | Sustain WIS |
| `SUST_CHR` | 魅力維持 | Sustain CHR |
| `VORPAL` | 切れ味 | Vorpal |
| `BR_DRAGON` | ドラゴンブレス発動 | Dragon breath (activation flag) |
| `TELEPORT` | テレポート | Random teleport |
| `SLAY_EVIL` | 邪悪倍打 | Slay evil |
| `BLESSED` | 祝福 | Blessed |

</details>

<details>
<summary>発動能力 / Activation Power (34)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `ELEC_BALL_AND_RESISTANCE` | 電撃球+電撃耐性 | Ball of electricity & resist elec |
| `FIRE_BALL_AND_RESISTANCE` | 火炎球+火炎耐性 | Ball of fire & resist fire |
| `COLD_BALL_AND_RESISTANCE` | 冷気球+冷気耐性 | Ball of cold & resist cold |
| `ACID_BALL_AND_RESISTANCE` | 酸球+酸耐性 | Ball of acid & resist acid |
| `POIS_BALL_AND_RESISTANCE` | 毒球+毒耐性 | Ball of poison & resist poison |
| `BR_DRAGON` | ドラゴンブレス | Dragon breath |
| `BA_MISS_3` | エレメントボール | Elemental ball |
| `CAPTURE_MONSTER` | モンスター捕獲 | Capture monster |
| `WHISTLE` | ペット呼び寄せ | Whistle (call pet) |
| `LIGHT` | 光の矢 | Line of light |
| `MAP_LIGHT` | 周辺照明 | Light area |
| `DETECT_ALL` | 全感知 | Detection |
| `IDENTIFY` | 鑑定 | Identify |
| `SPEED` | 加速 | Haste self |
| `HERO` | ヒーロー気分 | Heroism |
| `BERSERK` | 狂戦士化 | Berserk strength |
| `CURE_LW` | 軽傷回復 | Cure light wounds |
| `CURE_MW` | 重傷回復 | Cure serious wounds |
| `RESIST_ALL` | 全耐性 | Resist all elements |
| `TELEPORT` | テレポート | Teleport |
| `RECALL` | 帰還 | Word of recall |
| `PROT_EVIL` | 対邪悪結界 | Protection from evil |
| `ESP` | テレパシー | Telepathy |
| `GENOCIDE` | 抹殺 | Genocide |
| `MASS_GENO` | 周辺抹殺 | Mass genocide |
| `BANISH_EVIL` | 邪悪消滅 | Banish evil |
| `DIM_DOOR` | 次元の扉 | Dimension door |
| `STONE_MUD` | 岩石溶解 | Stone to mud |
| `SUNLIGHT` | 太陽光線 | Ray of sunlight |
| `RESIST_ACID` | 一時酸耐性 | Temporary resist acid |
| `RESIST_FIRE` | 一時火炎耐性 | Temporary resist fire |
| `RESIST_COLD` | 一時冷気耐性 | Temporary resist cold |
| `RESIST_ELEC` | 一時電撃耐性 | Temporary resist elec |
| `RESIST_POIS` | 一時毒耐性 | Temporary resist poison |

</details>

---

> 🤖 このページは `lib/edit/BaseitemDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/BaseitemDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-07-03 23:04 UTC · hengband `5ebae9734` · `tools/generate-wiki.mjs`
