# 種族一覧 / Player Races

プレイヤー種族の能力修正・技能修正・先天的特性・レイシャルパワーの一覧です。数値は `src/player/race-info-table.cpp`、説明は `src/birth/birth-explanations-table.cpp`、レイシャルパワーは `src/racial/race-racial-command-setter.cpp` から生成しています。

Source-backed player race reference generated from the Hengband C++ tables.

旧 spoiler wiki の「種族」ページ構成を参考にしつつ、値は本体ソースから抽出しています。 / Layout is inspired by the legacy spoiler wiki, but values are extracted from source code.

## 能力・基本値 / Stats

| 種族 | 記号 | 腕力 | 知能 | 賢さ | 器用 | 耐久 | 魅力 | HD | 経験 | 赤外線 | 生命 | 食料 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [人間](#race-0) | p | +0 | +0 | +0 | +0 | +0 | +0 | 10 | 100% | 0ft | 生物 | 食料 |
| [ハーフエルフ](#race-1) | h | -1 | +1 | +1 | +1 | -1 | +1 | 9 | 110% | 20ft | 生物 | 食料 |
| [エルフ](#race-2) | h | -1 | +2 | +0 | +1 | -2 | +2 | 8 | 120% | 30ft | 生物 | 食料 |
| [ホビット](#race-3) | h | -2 | +1 | +1 | +3 | +2 | +1 | 7 | 110% | 40ft | 生物 | 食料 |
| [ノーム](#race-4) | h | -1 | +2 | +0 | +2 | +1 | -1 | 8 | 120% | 40ft | 生物 | 食料 |
| [ドワーフ](#race-5) | h | +2 | -2 | +2 | -2 | +2 | -1 | 11 | 125% | 50ft | 生物 | 食料 |
| [ハーフオーク](#race-6) | o | +2 | -1 | +0 | +0 | +1 | -2 | 10 | 110% | 30ft | 生物 | 食料 |
| [ハーフトロル](#race-7) | T | +4<br>維持 | -4 | -1 | -3 | +3 | -3 | 12 | 125% | 30ft | 生物 | 食料 |
| [アンバライト](#race-8) | p | +1 | +2 | +2 | +2 | +3<br>維持 | +2 | 10 | 225% | 0ft | 生物 | 食料 |
| [ハイエルフ](#race-9) | h | +1 | +3 | -1 | +3 | +1 | +3 | 10 | 200% | 40ft | 生物 | 食料 |
| [野蛮人](#race-10) | p | +3 | -2 | -1 | +1 | +2 | +0 | 11 | 120% | 0ft | 生物 | 食料 |
| [ハーフオーガ](#race-11) | O | +3<br>維持 | -2 | +0 | -1 | +3 | -2 | 12 | 145% | 30ft | 生物 | 食料 |
| [半巨人](#race-12) | P | +4<br>維持 | -2 | -2 | -2 | +3 | -2 | 13 | 160% | 30ft | 生物 | 食料 |
| [半タイタン](#race-13) | P | +5 | +1 | +2 | -2 | +3 | +1 | 14 | 255% | 0ft | 生物 | 食料 |
| [サイクロプス](#race-14) | P | +4 | -3 | -2 | -3 | +4 | -3 | 13 | 150% | 10ft | 生物 | 食料 |
| [イーク](#race-15) | y | -2 | +1 | +1 | +1 | -2 | -4 | 7 | 100% | 20ft | 生物 | 食料 |
| [クラッコン](#race-16) | K | +2 | -1 | -1 | +1 | +2 | -1 | 12 | 190% | 20ft | 生物 | 食料 |
| [コボルド](#race-17) | k | +1 | -1 | +0 | +1 | +0 | -2 | 9 | 125% | 30ft | 生物 | 食料 |
| [ニーベルング](#race-18) | h | +1 | -1 | +2 | +0 | +2 | -2 | 11 | 170% | 50ft | 生物 | 食料 |
| [ダークエルフ](#race-19) | h | -1 | +3 | +2 | +2 | -2 | +1 | 9 | 150% | 50ft | 生物 | 食料 |
| [ドラコニアン](#race-20) | dD | +2 | +1 | +1 | +1 | +2 | -1 | 11 | 220% | 20ft | 生物 | 食料 |
| [マインドフレア](#race-21) | h | -3 | +4<br>維持 | +4<br>維持 | +0 | -2 | -3 | 9 | 140% | 40ft | 生物 | 食料 |
| [インプ](#race-22) | uU | +0 | -1 | -1 | +1 | +2 | -1 | 10 | 115% | 30ft | 悪魔 | 食料 |
| [ゴーレム](#race-23) | g | +4 | -5 | -5 | -2 | +4 | -2 | 12 | 200% | 40ft | 非生物 | 魔力 |
| [骸骨](#race-24) | sL | +0 | +1 | -2 | +0 | +1 | -2 | 10 | 145% | 20ft | 不死 | 魔力 |
| [ゾンビ](#race-25) | z | +2 | -6 | -6 | +1 | +4 | -3 | 13 | 150% | 20ft | 不死 | 魔力 |
| [吸血鬼](#race-26) | V | +3 | +3 | -1 | -1 | +1 | +2 | 11 | 200% | 50ft | 不死 | 血 |
| [幽霊](#race-27) | G | -5 | +4 | -1 | +2 | +0 | -3 | 7 | 210% | 50ft | 不死 | 魔力 |
| [妖精](#race-28) | I | -4 | +3 | +3 | +3 | -2 | +2 | 7 | 145% | 40ft | 生物 | 食料 |
| [獣人](#race-29) | p | +2 | -2 | -1 | -1 | +2 | -2 | 11 | 140% | 0ft | 生物 | 食料 |
| [エント](#race-30) | # | +2 | +0 | +2 | -3 | +2 | +0 | 12 | 140% | 0ft | 生物 | 水 |
| [アルコン](#race-31) | A | +2 | +0 | +4 | +1 | +2 | +3 | 11 | 235% | 30ft | 生物 | 食料 |
| [バルログ](#race-32) | U | +4 | +2 | -10 | +2 | +3 | -5 | 12 | 250% | 50ft | 悪魔 | 死体 |
| [ドゥナダン](#race-33) | p | +1 | +2 | +2 | +2 | +3<br>維持 | +2 | 10 | 180% | 0ft | 生物 | 食料 |
| [影フェアリー](#race-34) | h | -2 | +2 | +2 | +1 | -1 | +0 | 7 | 120% | 40ft | 生物 | 食料 |
| [クター](#race-35) | h | +0 | -1 | -1 | +1 | +2 | +3 | 11 | 140% | 0ft | 生物 | 食料 |
| [アンドロイド](#race-36) | g | +4 | -5 | -5 | +0 | +4 | -2 | 13 | 200% | 0ft | 非生物 | 油 |
| [マーフォーク](#race-37) | l | -1 | +0 | +2 | +1 | -1 | +1 | 10 | 130% | 20ft | 生物 | 食料 |

## 技能修正 / Skill Modifiers

| 種族 | 解除 | 魔道具 | 魔防 | 隠密 | 探索 | 知覚 | 打撃 | 射撃 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [人間](#race-0) | +0 | +0 | +0 | +0 | +0 | +10 | +0 | +0 |
| [ハーフエルフ](#race-1) | +2 | +3 | +2 | +1 | +6 | +11 | -1 | +5 |
| [エルフ](#race-2) | +5 | +6 | +4 | +2 | +8 | +12 | -5 | +15 |
| [ホビット](#race-3) | +15 | +12 | +10 | +5 | +12 | +15 | -10 | +20 |
| [ノーム](#race-4) | +10 | +8 | +7 | +3 | +6 | +13 | -8 | +12 |
| [ドワーフ](#race-5) | +2 | +7 | +6 | -1 | +7 | +10 | +15 | +0 |
| [ハーフオーク](#race-6) | -3 | -3 | -2 | -1 | +0 | +7 | +12 | -5 |
| [ハーフトロル](#race-7) | -5 | -8 | -5 | -2 | -1 | +5 | +20 | -10 |
| [アンバライト](#race-8) | +4 | +5 | +3 | +2 | +3 | +13 | +15 | +10 |
| [ハイエルフ](#race-9) | +4 | +13 | +12 | +4 | +3 | +14 | +10 | +25 |
| [野蛮人](#race-10) | -2 | -10 | +2 | -1 | +1 | +7 | +12 | +10 |
| [ハーフオーガ](#race-11) | -3 | -5 | -3 | -2 | -1 | +5 | +20 | +0 |
| [半巨人](#race-12) | -6 | -8 | -3 | -2 | -1 | +5 | +25 | +5 |
| [半タイタン](#race-13) | -5 | +5 | +1 | -2 | +1 | +8 | +25 | +0 |
| [サイクロプス](#race-14) | -4 | -5 | -3 | -2 | -2 | +5 | +20 | +12 |
| [イーク](#race-15) | +2 | +4 | +6 | +3 | +5 | +15 | -5 | -5 |
| [クラッコン](#race-16) | +10 | +5 | +3 | +0 | -1 | +10 | +5 | +5 |
| [コボルド](#race-17) | -2 | -3 | -1 | -1 | +1 | +8 | +10 | -8 |
| [ニーベルング](#race-18) | +3 | +5 | +6 | +1 | +5 | +10 | +9 | +0 |
| [ダークエルフ](#race-19) | +5 | +10 | +12 | +3 | +8 | +12 | -5 | +10 |
| [ドラコニアン](#race-20) | -2 | +5 | +2 | +0 | +1 | +10 | +5 | +5 |
| [マインドフレア](#race-21) | +10 | +15 | +9 | +2 | +5 | +12 | -10 | -5 |
| [インプ](#race-22) | -3 | +2 | -1 | +1 | -1 | +10 | +5 | -5 |
| [ゴーレム](#race-23) | -5 | -5 | +6 | -1 | -1 | +8 | +20 | +0 |
| [骸骨](#race-24) | -5 | +0 | +3 | -1 | -1 | +8 | +10 | +0 |
| [ゾンビ](#race-25) | -5 | -5 | +5 | -1 | -1 | +5 | +15 | +0 |
| [吸血鬼](#race-26) | +4 | +8 | +6 | +4 | +1 | +8 | +5 | +0 |
| [幽霊](#race-27) | +10 | +15 | +12 | +5 | +5 | +14 | -15 | -5 |
| [妖精](#race-28) | +10 | +8 | +6 | +4 | +10 | +10 | -12 | +0 |
| [獣人](#race-29) | -5 | -2 | -1 | -1 | -1 | +5 | +12 | +5 |
| [エント](#race-30) | -5 | +2 | +5 | -1 | +0 | +9 | +15 | -5 |
| [アルコン](#race-31) | +0 | +12 | +8 | +2 | +2 | +11 | +10 | +10 |
| [バルログ](#race-32) | -3 | +12 | +15 | -2 | +1 | +8 | +20 | +0 |
| [ドゥナダン](#race-33) | +4 | +5 | +3 | +2 | +3 | +13 | +15 | +10 |
| [影フェアリー](#race-34) | +7 | +8 | +0 | +6 | +12 | +15 | -10 | -5 |
| [クター](#race-35) | -2 | +5 | +5 | +5 | -2 | +6 | +0 | -5 |
| [アンドロイド](#race-36) | +0 | -5 | +0 | -2 | +3 | +14 | +20 | +10 |
| [マーフォーク](#race-37) | +2 | +3 | +2 | +1 | +6 | +11 | -1 | +5 |

## 耐性 / Resistances

セルの `○` は最初から有効、`LvN+` はそのレベル以上で有効、職業名つきのものは該当条件でのみ有効です。値は `src/player/race-info-table.cpp` の `extra_flags` から生成しています。

| 種族 | 酸 | 無効:酸 | 電撃 | 弱点:電撃 | 火炎 | 弱点:火炎 | 冷気 | 毒 | 閃光 | 弱点:閃光 | 暗黒 | 無効:暗黒 | 破片 | 盲目 | 混乱 | カオス | 地獄 | 轟音 | 劣化 | 恐怖 | 水 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [人間](#race-0) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [ハーフエルフ](#race-1) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [エルフ](#race-2) |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |  |  |
| [ホビット](#race-3) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [ノーム](#race-4) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [ドワーフ](#race-5) |  |  |  |  |  |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |  |  |
| [ハーフオーク](#race-6) |  |  |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |
| [ハーフトロル](#race-7) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [アンバライト](#race-8) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [ハイエルフ](#race-9) |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |  |  |
| [野蛮人](#race-10) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ○ |  |
| [ハーフオーガ](#race-11) |  |  |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |
| [半巨人](#race-12) |  |  |  |  |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |  |  |  |
| [半タイタン](#race-13) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |
| [サイクロプス](#race-14) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ○ |  |  |  |
| [イーク](#race-15) | ○ | Lv20+ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [クラッコン](#race-16) | ○ |  |  |  |  |  |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |  |
| [コボルド](#race-17) |  |  |  |  |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [ニーベルング](#race-18) |  |  |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |  |  | ○ |  |  |
| [ダークエルフ](#race-19) |  |  |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |
| [ドラコニアン](#race-20) | Lv15+ |  | Lv20+ |  | Lv5+ |  | Lv10+ | Lv35+ |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [マインドフレア](#race-21) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [インプ](#race-22) |  |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [ゴーレム](#race-23) |  |  |  |  |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [骸骨](#race-24) |  |  |  |  |  |  | Lv10+ | ○ |  |  |  |  | ○ |  |  |  |  |  |  |  |  |
| [ゾンビ](#race-25) |  |  |  |  |  |  | Lv5+ | ○ |  |  |  |  |  |  |  |  | ○ |  |  |  |  |
| [吸血鬼](#race-26) |  |  |  |  |  |  | ○ | ○ |  | ○ |  | ○ |  |  |  |  | ○ |  |  |  |  |
| [幽霊](#race-27) |  |  |  |  |  |  | ○ | ○ |  |  |  |  |  |  |  |  | ○ |  |  |  |  |
| [妖精](#race-28) |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |  |  |
| [獣人](#race-29) |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ○ |  |  | ○ |  |  |  |
| [エント](#race-30) |  |  |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [アルコン](#race-31) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [バルログ](#race-32) |  |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |  | ○ |  |  |  |  |
| [ドゥナダン](#race-33) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [影フェアリー](#race-34) |  |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |  |
| [クター](#race-35) |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ○ |  |  |  |  |  |  |
| [アンドロイド](#race-36) |  |  |  | ○ |  |  |  | ○ |  |  |  |  |  |  |  |  |  |  |  |  |  |
| [マーフォーク](#race-37) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ○ |

## その他能力 / Other Intrinsics

| 種族 | 麻痺知らず | 可視透明 | 経験値維持 | テレパシー | 急速回復 | 遅消化 | スピード | 浮遊 | 永久光源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [人間](#race-0) |  |  |  |  |  |  |  |  |  |
| [ハーフエルフ](#race-1) |  |  |  |  |  |  |  |  |  |
| [エルフ](#race-2) |  |  |  |  |  |  |  |  |  |
| [ホビット](#race-3) |  |  | ○ |  |  |  |  |  |  |
| [ノーム](#race-4) | ○ |  |  |  |  |  |  |  |  |
| [ドワーフ](#race-5) |  |  |  |  |  |  |  |  |  |
| [ハーフオーク](#race-6) |  |  |  |  |  |  |  |  |  |
| [ハーフトロル](#race-7) |  |  |  |  | Lv15+ | Lv15+ 戦士<br>Lv15+ 狂戦士 |  |  |  |
| [アンバライト](#race-8) |  |  |  |  | ○ |  |  |  |  |
| [ハイエルフ](#race-9) |  | ○ |  |  |  |  |  |  |  |
| [野蛮人](#race-10) |  |  |  |  |  |  |  |  |  |
| [ハーフオーガ](#race-11) |  |  |  |  |  |  |  |  |  |
| [半巨人](#race-12) |  |  |  |  |  |  |  |  |  |
| [半タイタン](#race-13) |  |  |  |  |  |  |  |  |  |
| [サイクロプス](#race-14) |  |  |  |  |  |  |  |  |  |
| [イーク](#race-15) |  |  |  |  |  |  |  |  |  |
| [クラッコン](#race-16) |  |  |  |  |  |  | Lv10+ |  |  |
| [コボルド](#race-17) |  |  |  |  |  |  |  |  |  |
| [ニーベルング](#race-18) |  |  |  |  |  |  |  |  |  |
| [ダークエルフ](#race-19) |  | Lv20+ |  |  |  |  |  |  |  |
| [ドラコニアン](#race-20) |  |  |  |  |  |  |  | ○ |  |
| [マインドフレア](#race-21) |  | Lv15+ |  | Lv30+ |  |  |  |  |  |
| [インプ](#race-22) |  | Lv10+ |  |  |  |  |  |  |  |
| [ゴーレム](#race-23) | ○ | ○ | Lv35+ |  |  | ○ |  |  |  |
| [骸骨](#race-24) |  | ○ | ○ |  |  |  |  |  |  |
| [ゾンビ](#race-25) |  | ○ | ○ |  |  | ○ |  |  |  |
| [吸血鬼](#race-26) |  |  | ○ |  |  |  |  |  | 非忍者 |
| [幽霊](#race-27) | ○ | ○ | ○ | Lv35+ |  | ○ |  | ○ |  |
| [妖精](#race-28) |  |  |  |  |  |  | Lv10+ | ○ |  |
| [獣人](#race-29) |  |  |  |  |  |  |  |  |  |
| [エント](#race-30) |  |  |  |  |  |  |  |  |  |
| [アルコン](#race-31) |  | ○ |  |  |  |  |  | ○ |  |
| [バルログ](#race-32) |  | Lv10+ | ○ |  |  |  |  |  |  |
| [ドゥナダン](#race-33) |  |  |  |  |  |  |  |  |  |
| [影フェアリー](#race-34) |  |  |  |  |  |  |  | ○ |  |
| [クター](#race-35) |  |  |  |  |  |  |  |  |  |
| [アンドロイド](#race-36) | ○ |  | ○ |  |  | ○ |  |  |  |
| [マーフォーク](#race-37) |  |  |  |  |  |  |  |  |  |

## 種族別詳細 / Details

<a name="race-0"></a>

### 人間 / Human

> 人間は基本となるキャラクタです。他の全ての種族は人間と比較されます。人間はどんな職業に就くこともでき、どの職業でも平均的にこなせます。人間は寿命が短いため、レベル上昇が他のどんな種族よりも早くなる傾向があります。また、特別な修正や特性は持っていません。<br>The human is the base character.  All other races are compared to them.  Humans can choose any class and are average at everything.  Humans tend to go up levels faster than most other races because of their shorter life spans.  No racial adjustments or intrinsics occur to characters choosing human.

- **内部ID / Token**: `HUMAN` (0)
- **基本値 / Basics**: 記号 `p`, HD 10, 経験 100%, 赤外線 0ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +0, 知能 +0, 賢さ +0, 器用 +0, 耐久 +0, 魅力 +0
- **技能 / Skills**: 解除 +0, 魔道具 +0, 魔防 +0, 隠密 +0, 探索 +0, 知覚 +10, 打撃 +0, 射撃 +0
- **年齢 / Age**: 14+1d6
- **体格 / Body**: 男性 身長 72±6%, 体重 180±25% / 女性 身長 66±4%, 体重 150±20%
- **選択可能職業 / Legal classes**: 全職業 / All classes
- **先天的特性 / Intrinsics**: —

<a name="race-1"></a>

### ハーフエルフ / Half-Elf

> ハーフエルフは人間より賢いですが、強くはありません。彼らは探索, 解除, 魔法防御, 隠密行動, 射撃, そして魔法道具使用でわずかに優れています。しかし武器の取り扱いはそう得意ではありません。ハーフエルフはどの職業に就くこともでき、生まれつきの特性はありません。<br>Half-elves tend to be smarter and faster than humans, but not as strong.  Half-elves are slightly better at searching, disarming, saving throws, stealth, bows, and magic, but they are not as good at hand weapons.  Half-elves may choose any class and do not receive any intrinsic abilities.

- **内部ID / Token**: `HALF_ELF` (1)
- **基本値 / Basics**: 記号 `h`, HD 9, 経験 110%, 赤外線 20ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 -1, 知能 +1, 賢さ +1, 器用 +1, 耐久 -1, 魅力 +1
- **技能 / Skills**: 解除 +2, 魔道具 +3, 魔防 +2, 隠密 +1, 探索 +6, 知覚 +11, 打撃 -1, 射撃 +5
- **年齢 / Age**: 24+1d16
- **体格 / Body**: 男性 身長 66±6%, 体重 130±15% / 女性 身長 62±6%, 体重 100±10%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, 盗賊, レンジャー, パラディン, 魔法戦士, 混沌の戦士, 修行僧, 超能力者, ハイ=メイジ, 魔獣使い, スペルマスター, アーチャー, 魔道具術師, 吟遊詩人, 赤魔道師, 練気術師, 青魔道師, 騎兵, 鏡使い, 忍者, スナイパー, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: —

<a name="race-2"></a>

### エルフ / Elf

> エルフは人間より良い魔法使いになれますが、戦闘は苦手です。彼らは人間やハーフエルフよりも頭が良く、高い賢さを持っています。エルフは探索, 解除, 知覚, 隠密行動, 射撃, そして魔法道具使用で優れていますが、武器の扱いは得意ではありません。彼らは生まれつき光に対する耐性を持っています。<br>Elves are better magicians then humans, but not as good at fighting.  They tend to be smarter and faster than either humans or half-elves and also have better wisdom.  Elves are better at searching, disarming, perception, stealth, bows, and magic, but they are not as good at hand weapons.  They resist light effects intrinsically.

- **内部ID / Token**: `ELF` (2)
- **基本値 / Basics**: 記号 `h`, HD 8, 経験 120%, 赤外線 30ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 -1, 知能 +2, 賢さ +0, 器用 +1, 耐久 -2, 魅力 +2
- **技能 / Skills**: 解除 +5, 魔道具 +6, 魔防 +4, 隠密 +2, 探索 +8, 知覚 +12, 打撃 -5, 射撃 +15
- **年齢 / Age**: 75+1d75
- **体格 / Body**: 男性 身長 60±4%, 体重 100±6% / 女性 身長 54±4%, 体重 80±6%
- **選択可能職業 / Legal classes**: 戦士, メイジ, 盗賊, レンジャー, 魔法戦士, 修行僧, 超能力者, ハイ=メイジ, 魔獣使い, スペルマスター, アーチャー, 魔道具術師, 吟遊詩人, 赤魔道師, 練気術師, 青魔道師, 騎兵, 鏡使い, 忍者, スナイパー, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: 閃光<br>Light

<a name="race-3"></a>

### ホビット / Hobbit

> ホビット、またはハーフリングは弓や投擲に長け、魔法防御も優れています。また、探索, 解除, 知覚, そして隠密行動でもとても良い能力を示します。そのため、彼らは優れた盗賊となることができます（しかし、「忍びの者」と呼ばれることを好みます）。ホビットは人間より遥かに貧弱で、戦士としてはてんでダメです。彼らはかなり良い赤外線視力を持っており、温血動物を離れた場所から見つけることができます。彼らは経験値を保持する力が強く、経験値吸収攻撃に対して耐性を持っています。<br>Hobbits, or Halflings, are very good at bows, throwing, and have good saving throws.  They also are very good at searching, disarming, perception, and stealth; so they make excellent rogues, but prefer to be called burglars.  They are much weaker than humans and no good at melee fighting.  Halflings have fair infravision, so they can detect warm creatures at a distance.  They have a strong hold on their life force and are thus intrinsically resistant to life draining.

- **内部ID / Token**: `HOBBIT` (3)
- **基本値 / Basics**: 記号 `h`, HD 7, 経験 110%, 赤外線 40ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 -2, 知能 +1, 賢さ +1, 器用 +3, 耐久 +2, 魅力 +1
- **技能 / Skills**: 解除 +15, 魔道具 +12, 魔防 +10, 隠密 +5, 探索 +12, 知覚 +15, 打撃 -10, 射撃 +20
- **年齢 / Age**: 21+1d12
- **体格 / Body**: 男性 身長 36±3%, 体重 60±3% / 女性 身長 33±3%, 体重 50±3%
- **選択可能職業 / Legal classes**: 戦士, メイジ, 盗賊, ハイ=メイジ, 観光客, ものまね師, 魔獣使い, スペルマスター, アーチャー, 魔道具術師, 吟遊詩人, 赤魔道師, 剣術家, 青魔道師, 騎兵, 鍛冶師, 鏡使い, 忍者, スナイパー, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: 経験値維持<br>Hold Experience

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 食糧生成 | 15 | 10 | 知能 | 10 |  | 食料を一つ作り出す。 |

<a name="race-4"></a>

### ノーム / Gnome

> ノームはドワーフより小さいですが、ホビットよりは大きい種族です。彼らはホビット同様地表の洞穴のような家に住んでいます。ノームはとても良い魔法防御を持ち、探索, 解除, 知覚, 隠密行動でも優れています。彼らは人間より低い腕力を持ち、武器を持っての戦闘は苦手です。ノームはかなり良い赤外線視力を持っており、温血動物を離れた場所から見つけることができます。ノームは生まれつき麻痺に対する耐性を持っています。<br>Gnomes are smaller than dwarves but larger than Halflings.  They, like the hobbits, live in the earth in burrow-like homes.  Gnomes make excellent mages and have very good saving throws.  They are good at searching, disarming, perception, and stealth.  They have lower strength than humans so they are not very good at fighting with hand weapons.  Gnomes have fair infravision, so they can detect warm-blooded creatures at a distance.  Gnomes are intrinsically protected against paralysis.

- **内部ID / Token**: `GNOME` (4)
- **基本値 / Basics**: 記号 `h`, HD 8, 経験 120%, 赤外線 40ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 -1, 知能 +2, 賢さ +0, 器用 +2, 耐久 +1, 魅力 -1
- **技能 / Skills**: 解除 +10, 魔道具 +8, 魔防 +7, 隠密 +3, 探索 +6, 知覚 +13, 打撃 -8, 射撃 +12
- **年齢 / Age**: 50+1d40
- **体格 / Body**: 男性 身長 42±3%, 体重 90±6% / 女性 身長 39±3%, 体重 75±3%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, 盗賊, 超能力者, ハイ=メイジ, ものまね師, スペルマスター, アーチャー, 魔道具術師, 吟遊詩人, 赤魔道師, 青魔道師, 騎兵, 鍛冶師, 鏡使い, 忍者, スナイパー, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: 麻痺知らず<br>Free Action

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| ショート・テレポート | 5 | 5 | 知能 | 12 | 範囲 10 | 近距離のテレポートをする。 |

<a name="race-5"></a>

### ドワーフ / Dwarf

> ドワーフは頑固な坑夫であり、伝説の戦士です。彼らは人間にくらべ強くタフですが、知能は劣ります。しかし、長命ゆえに彼らは非常に賢いです。彼らは良い魔法防御を持ち、探索, 知覚, 戦闘, 射撃では優れています。彼らは一つ大きな欠点を持っています。ドワーフの隠密行動は絶望的に悪いです。彼らは決して盲目にはなりません。<br>Dwarves are the headstrong miners and fighters of legend.  Dwarves tend to be stronger and tougher but slower and less intelligent than humans.  Because they are so headstrong and are somewhat wise, they resist spells which are cast on them.  They are very good at searching, perception, fighting, and bows.  Dwarves have miserable stealth.  They can never be blinded.

- **内部ID / Token**: `DWARF` (5)
- **基本値 / Basics**: 記号 `h`, HD 11, 経験 125%, 赤外線 50ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +2, 知能 -2, 賢さ +2, 器用 -2, 耐久 +2, 魅力 -1
- **技能 / Skills**: 解除 +2, 魔道具 +7, 魔防 +6, 隠密 -1, 探索 +7, 知覚 +10, 打撃 +15, 射撃 +0
- **年齢 / Age**: 35+1d15
- **体格 / Body**: 男性 身長 48±3%, 体重 150±10% / 女性 身長 46±3%, 体重 120±10%
- **選択可能職業 / Legal classes**: 戦士, プリースト, 魔道具術師, 剣術家, 狂戦士, 鍛冶師, 元素使い
- **先天的特性 / Intrinsics**: 盲目<br>Blindness

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| ドアと罠 感知 | 5 | 5 | 賢さ | 12 |  | 近くの全ての扉と罠、階段を感知する。 |

<a name="race-6"></a>

### ハーフオーク / Half-Orc

> ハーフオークはよい戦士になれますが、魔法は期待できません。彼らはドワーフと同じくらい隠密行動が悪く、また探索や解除, 知覚もひどいです。ハーフオークは醜く、店での買い物ではより高い金額を要求されがちです。彼らは地下に住むことを好むため、ハーフオークは暗闇に対する耐性を備えています。<br>Half-orcs make excellent warriors, but are terrible at magic.  They are as bad as dwarves at stealth, and horrible at searching, disarming, and perception.  Half-orcs are quite ugly and tend to pay more for goods in town.  Because of their preference to living underground to on the surface, half-orcs resist darkness attacks.

- **内部ID / Token**: `HALF_ORC` (6)
- **基本値 / Basics**: 記号 `o`, HD 10, 経験 110%, 赤外線 30ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +2, 知能 -1, 賢さ +0, 器用 +0, 耐久 +1, 魅力 -2
- **技能 / Skills**: 解除 -3, 魔道具 -3, 魔防 -2, 隠密 -1, 探索 +0, 知覚 +7, 打撃 +12, 射撃 -5
- **年齢 / Age**: 11+1d4
- **体格 / Body**: 男性 身長 66±1%, 体重 150±5% / 女性 身長 62±1%, 体重 120±5%
- **選択可能職業 / Legal classes**: 戦士, プリースト, 盗賊, 混沌の戦士, 修行僧, アーチャー, 剣術家, 練気術師, 騎兵, 狂戦士, 鍛冶師, 忍者, スナイパー, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: 暗黒<br>Dark

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 恐怖除去 | 3 | 5 | 賢さ | 戦士なら5、それ以外10 |  | 恐怖を取り除く。 |

<a name="race-7"></a>

### ハーフトロル / Half-Troll

> ハーフトロルは信じられないほど強く、他の大部分の種族より大きなＨＰを持ちます。彼らは不運にもとても愚かです。彼らの探索, 解除, 知覚, 隠密行動は悪く、その外見はハーフオークがしかめっ面をするほど醜悪です。ハーフトロルは腕力が下がることがありません。レベルが上がると、彼らは再生能力を手にいれ、戦士ならばさらに遅消化能力も獲得します。<br>Half-Trolls are incredibly strong and have more hit points than most other races.  They are also very stupid and slow.  They are bad at searching, disarming, perception, and stealth.  They are so ugly that a Half-Orc grimaces in their presence.  They also happen to be fun to run...  Half-trolls always have their strength sustained.  At higher levels, Half-Trolls regenerate wounds automatically and, if a warrior, require food less often.

- **内部ID / Token**: `HALF_TROLL` (7)
- **基本値 / Basics**: 記号 `T`, HD 12, 経験 125%, 赤外線 30ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +4<br>維持, 知能 -4, 賢さ -1, 器用 -3, 耐久 +3, 魅力 -3
- **技能 / Skills**: 解除 -5, 魔道具 -8, 魔防 -5, 隠密 -2, 探索 -1, 知覚 +5, 打撃 +20, 射撃 -10
- **年齢 / Age**: 20+1d10
- **体格 / Body**: 男性 身長 96±10%, 体重 250±50% / 女性 身長 84±8%, 体重 225±40%
- **選択可能職業 / Legal classes**: 戦士, プリースト, 剣術家, 狂戦士
- **先天的特性 / Intrinsics**: 腕力<br>STR, 急速回復<br>Regeneration Lv15+, 遅消化<br>Slow Digestion Lv15+ 戦士/Warrior, 遅消化<br>Slow Digestion Lv15+ 狂戦士/Berserker

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 狂戦士化 | 10 | 12 | 腕力 | 戦士なら6、それ以外12 | 期間 10+dLv | 狂戦士化し、恐怖を除去する。防御力が少し低下する。 |

<a name="race-8"></a>

### アンバライト / Amberite

> アンバライトは多くのアドバンテージを授けられた、うわさによれば不死の種族です。彼らは知覚, 戦闘, 射撃に優れており、他の面でもかなり熟練しています。事実上あらゆるものを見てきており、新鮮なものはほとんどないため、彼らの成長は他のどの種族より遅いものです。彼らはとてもタフで頑強であり、彼らの耐久力が下がることはありません。また、怪我をすぐに治す再生能力があります。<br>The Amberites are a reputedly immortal race, who are endowed with numerous advantages in addition to their longevity.  They are very tough and their constitution cannot be reduced.  Their ability to heal wounds far surpasses that of any other race.  Having seen virtually everything, very little is new to them, and they gain levels much more slowly than the other races.

- **内部ID / Token**: `AMBERITE` (8)
- **基本値 / Basics**: 記号 `p`, HD 10, 経験 225%, 赤外線 0ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +1, 知能 +2, 賢さ +2, 器用 +2, 耐久 +3<br>維持, 魅力 +2
- **技能 / Skills**: 解除 +4, 魔道具 +5, 魔防 +3, 隠密 +2, 探索 +3, 知覚 +13, 打撃 +15, 射撃 +10
- **年齢 / Age**: 50+1d50
- **体格 / Body**: 男性 身長 82±5%, 体重 190±20% / 女性 身長 78±6%, 体重 180±15%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, 盗賊, レンジャー, パラディン, 魔法戦士, 混沌の戦士, 修行僧, 超能力者, ハイ=メイジ, ものまね師, 魔獣使い, スペルマスター, アーチャー, 魔道具術師, 吟遊詩人, 赤魔道師, 剣術家, 練気術師, 青魔道師, 騎兵, 狂戦士, 鍛冶師, 鏡使い, 忍者, スナイパー, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: 耐久力<br>CON, 急速回復<br>Regeneration

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| シャドウ・シフト | 30 | 50 | 知能 | 50 |  | 現在の階を再構成する。 |
| パターン・ウォーク | 40 | 75 | 賢さ | 50 |  | すべてのステータスと経験値を回復する。 |

<a name="race-9"></a>

### ハイエルフ / High-Elf

> ハイエルフは世界の始まりから存在する不死の種族です。彼らは全てのスキルに熟達しており、強く、知的で非常に人気があります - 誰もが彼らのことを好いています。ハイエルフは見えないものを見ることができ、普通のエルフ同様光に対する耐性を持っています。しかし、彼らにとって未知のものはほとんどなく、経験を得ることは大変に困難です。<br>High-elves are a race of immortal beings dating from the beginning of time.  They are masters of all skills, and are strong and intelligent, although their wisdom is sometimes suspect.  High-elves begin their lives able to see the unseen, and resist light effects just like regular elves.  However, there are few things that they have not seen already, and experience is very hard for them to gain.

- **内部ID / Token**: `HIGH_ELF` (9)
- **基本値 / Basics**: 記号 `h`, HD 10, 経験 200%, 赤外線 40ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +1, 知能 +3, 賢さ -1, 器用 +3, 耐久 +1, 魅力 +3
- **技能 / Skills**: 解除 +4, 魔道具 +13, 魔防 +12, 隠密 +4, 探索 +3, 知覚 +14, 打撃 +10, 射撃 +25
- **年齢 / Age**: 100+1d30
- **体格 / Body**: 男性 身長 90±10%, 体重 190±20% / 女性 身長 82±10%, 体重 180±15%
- **選択可能職業 / Legal classes**: 戦士, メイジ, 盗賊, レンジャー, 魔法戦士, 修行僧, 超能力者, ハイ=メイジ, 魔獣使い, スペルマスター, アーチャー, 魔道具術師, 吟遊詩人, 赤魔道師, 練気術師, 青魔道師, 騎兵, 鍛冶師, 鏡使い, 忍者, スナイパー, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: 閃光<br>Light, 可視透明<br>See Invisible

<a name="race-10"></a>

### 野蛮人 / Barbarian

> 野蛮人は北方から来た頑強な種族です。彼らは激しく戦い、彼らの激怒は世界中で恐れられています。戦闘が彼らの人生です。彼らは恐れを知らず、ハーフトロルよりもすぐに狂暴に戦闘に入ってしまうことを学びます。しかし、野蛮人は魔法を疑っており、そのため魔法の道具を使うことはかなり大変なこととなっています。<br>Barbarians are hardy men of the north.  They are fierce in combat, and their wrath is feared throughout the world.  Combat is their life: they feel no fear, and they learn to enter battle frenzy at will even sooner than half-trolls.  Barbarians are, however, suspicious of magic, which makes magic devices fairly hard for them to use.

- **内部ID / Token**: `BARBARIAN` (10)
- **基本値 / Basics**: 記号 `p`, HD 11, 経験 120%, 赤外線 0ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +3, 知能 -2, 賢さ -1, 器用 +1, 耐久 +2, 魅力 +0
- **技能 / Skills**: 解除 -2, 魔道具 -10, 魔防 +2, 隠密 -1, 探索 +1, 知覚 +7, 打撃 +12, 射撃 +10
- **年齢 / Age**: 14+1d8
- **体格 / Body**: 男性 身長 82±5%, 体重 200±20% / 女性 身長 78±6%, 体重 190±15%
- **選択可能職業 / Legal classes**: 戦士, プリースト, 盗賊, レンジャー, 混沌の戦士, 魔獣使い, アーチャー, 騎兵, 狂戦士, 鍛冶師, 忍者, 踊り子
- **先天的特性 / Intrinsics**: 恐怖<br>Fear

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 狂戦士化 | 8 | 10 | 腕力 | 戦士なら6、それ以外12 | 期間 10+dLv | 狂戦士化し、恐怖を除去する。防御力が少し低下する。 |

<a name="race-11"></a>

### ハーフオーガ / Half-Ogre

> ハーフオーガはハーフオークに似ていますが、それだけではありません。彼らは大きく、邪悪で愚かです。戦士としては彼らは必要な資質を全て持っており、また魔法使いになることさえできます。結局、彼らはオーガ・メイジに関係があり、レベルが十分に上がったら彼らから罠のルーンをセットするスキルを学ぶのです。ハーフオークのように、彼らは暗闇に対する耐性を持ち、ハーフトロル同様に腕力が下がることはありません。<br>Half-Ogres are like Half-Orcs, only more so.  They are big, bad, and stupid.  For warriors, they have all the necessary attributes, and they can even become wizards: after all, they are related to Ogre Magi, from whom they have learned the skill of setting trapped runes once their level is high enough.  Like Half-Orcs, they resist darkness, and like Half-Trolls, they have their strength sustained.

- **内部ID / Token**: `HALF_OGRE` (11)
- **基本値 / Basics**: 記号 `O`, HD 12, 経験 145%, 赤外線 30ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +3<br>維持, 知能 -2, 賢さ +0, 器用 -1, 耐久 +3, 魅力 -2
- **技能 / Skills**: 解除 -3, 魔道具 -5, 魔防 -3, 隠密 -2, 探索 -1, 知覚 +5, 打撃 +20, 射撃 +0
- **年齢 / Age**: 40+1d10
- **体格 / Body**: 男性 身長 92±10%, 体重 255±60% / 女性 身長 80±8%, 体重 235±60%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, ハイ=メイジ, 剣術家, 青魔道師, 狂戦士, 元素使い
- **先天的特性 / Intrinsics**: 腕力<br>STR, 暗黒<br>Dark

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 爆発のルーン | 25 | 35 | 知能 | 15 |  | 自分のいる床の上に、モンスターが上を通ろうとすると爆発するルーンを描く。 |

<a name="race-12"></a>

### 半巨人 / Half-Giant

> 半巨人は大変力強いのですが、呪文を唱えられるほど利口ではありません。彼らはよい戦闘能力を持ちますが、それ以外のことは苦手です。彼らの厚い皮膚は破片に対する耐性を持ちます。また、ハーフオーガやハーフトロル同様腕力を下げられることがありません。<br>Half-Giants' limited intelligence makes it difficult for them to become full spellcasters, but, with their great strength, they make excellent warriors.  Their thick skin makes them resistant to shards, and, like Half-Ogres and Half-Trolls, they have their strength sustained.

- **内部ID / Token**: `HALF_GIANT` (12)
- **基本値 / Basics**: 記号 `P`, HD 13, 経験 160%, 赤外線 30ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +4<br>維持, 知能 -2, 賢さ -2, 器用 -2, 耐久 +3, 魅力 -2
- **技能 / Skills**: 解除 -6, 魔道具 -8, 魔防 -3, 隠密 -2, 探索 -1, 知覚 +5, 打撃 +25, 射撃 +5
- **年齢 / Age**: 40+1d10
- **体格 / Body**: 男性 身長 100±10%, 体重 255±65% / 女性 身長 80±10%, 体重 240±64%
- **選択可能職業 / Legal classes**: 戦士, レンジャー, 剣術家, 狂戦士, スナイパー
- **先天的特性 / Intrinsics**: 腕力<br>STR, 破片<br>Shards

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 岩石溶解 | 20 | 10 | 腕力 | 12 |  | 壁を溶かして床にする。 |

<a name="race-13"></a>

### 半タイタン / Half-Titan

> 巨大なタイタンと人間の子孫であり、この強大な生物は他のほぼ全ての種族よりはるかに勝っています。彼らは多種族にみられるような魅力的な特殊能力は持っていませんが、その大変大きなＨＰはそれを補ってあまりあります。半タイタンはそこそこのスキルを持っていますが、その巨大さゆえに罠の解除やこっそり歩くことは困難です。法と秩序を愛する彼らは、カオスに対する耐性を持っています。<br>Half-mortal descendants of the mighty titans, these immensely powerful creatures put almost any other race to shame.  They may lack the fascinating special powers of certain other races, but their enhanced attributes more than make up for that.  They learn to estimate the strengths of their foes, and their love for law and order makes them resistant to the effects of Chaos.

- **内部ID / Token**: `HALF_TITAN` (13)
- **基本値 / Basics**: 記号 `P`, HD 14, 経験 255%, 赤外線 0ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +5, 知能 +1, 賢さ +2, 器用 -2, 耐久 +3, 魅力 +1
- **技能 / Skills**: 解除 -5, 魔道具 +5, 魔防 +1, 隠密 -2, 探索 +1, 知覚 +8, 打撃 +25, 射撃 +0
- **年齢 / Age**: 100+1d30
- **体格 / Body**: 男性 身長 111±11%, 体重 255±86% / 女性 身長 99±11%, 体重 250±86%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, パラディン, 修行僧, 超能力者, ハイ=メイジ, スペルマスター, 魔道具術師, 赤魔道師, 剣術家, 練気術師, 青魔道師, 鏡使い, 元素使い
- **先天的特性 / Intrinsics**: カオス<br>Chaos

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| スキャン・モンスター | 15 | 10 | 知能 | 12 |  | モンスターの属性、残り体力、最大体力、スピード、正体を知る。 |

<a name="race-14"></a>

### サイクロプス / Cyclops

> 一つ目ではありますが、サイクロプスは多くの二つの目を持つ生物以上に見ることができます。サイクロプスは非常に力強いのですが、知的であるとはちょっと言えません。彼らに比べれば、ハーフトロルの方がハンサムに見えるということは言うまでもありません。サイクロプスは戦闘, 射撃に優れていますが、その他の大部分のスキルは苦手です。サイクロプスは音に対する耐性を持っています。<br>With but one eye, a Cyclops can see more than many with two eyes.  They are headstrong, and loud noises bother them very little.  They are not quite qualified for the magic using professions, but as a certain Mr.  Ulysses can testify, their accuracy with thrown rocks can be deadly...

- **内部ID / Token**: `CYCLOPS` (14)
- **基本値 / Basics**: 記号 `P`, HD 13, 経験 150%, 赤外線 10ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +4, 知能 -3, 賢さ -2, 器用 -3, 耐久 +4, 魅力 -3
- **技能 / Skills**: 解除 -4, 魔道具 -5, 魔防 -3, 隠密 -2, 探索 -2, 知覚 +5, 打撃 +20, 射撃 +12
- **年齢 / Age**: 50+1d24
- **体格 / Body**: 男性 身長 92±10%, 体重 255±60% / 女性 身長 80±8%, 体重 235±60%
- **選択可能職業 / Legal classes**: 戦士, プリースト, アーチャー, 剣術家, 狂戦士
- **先天的特性 / Intrinsics**: 轟音<br>Sound

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 岩石投げ | 20 | 15 | 腕力 | 12 | ダメージ Lv \* 3 / 2 | 弱い魔法のボールを放つ |

<a name="race-15"></a>

### イーク / Yeek

> イークは最も哀れな生物の一つであり、並のモンスターであっても不注意なイークならば徹底的に打ちのめせるほど肉体的には強くありませんが、彼らはかなり知的でいくらか賢い生物です。イークは戦闘スキルは苦手ですが、他の分野では優れています。彼らの皮膚は、時間とともに酸への耐性を増していき、レベルが十分に上がれば完全に免疫を持つようになります。<br>Yeeks are among the most pathetic creatures.  Fortunately, their horrible screams can scare away less confident foes, and their skin becomes more and more resistant to acid, as they gain experience.  But having said that, even a mediocre monster can wipe the proverbial floor with an unwary Yeek.

- **内部ID / Token**: `YEEK` (15)
- **基本値 / Basics**: 記号 `y`, HD 7, 経験 100%, 赤外線 20ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 -2, 知能 +1, 賢さ +1, 器用 +1, 耐久 -2, 魅力 -4
- **技能 / Skills**: 解除 +2, 魔道具 +4, 魔防 +6, 隠密 +3, 探索 +5, 知覚 +15, 打撃 -5, 射撃 -5
- **年齢 / Age**: 14+1d3
- **体格 / Body**: 男性 身長 50±3%, 体重 90±6% / 女性 身長 50±3%, 体重 75±3%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, 盗賊, 超能力者, ハイ=メイジ, ものまね師, 魔獣使い, 魔道具術師, 吟遊詩人, 赤魔道師, 青魔道師, 騎兵, 鏡使い, 忍者, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: 酸<br>Acid, 酸<br>Acid Lv20+

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| モンスター恐慌 | 15 | 15 | 賢さ | 10 |  | モンスター1体を恐怖させる。抵抗されると無効。 |

<a name="race-16"></a>

### クラッコン / Klackon

> クラッコンは奇怪な半知的の昆虫型生物です。彼らはすばらしい戦士になれますが、精神的な能力はひどく制限されています。彼らは探索を除けば大部分のスキルをそこそこにこなします。クラッコンは決して混乱させられることがなく、レベルが上がるごとに速くなります。<br>Klackons are bizarre semi-intelligent ant-like insectoid creatures.  They make great fighters, but their mental abilities are severely limited.  Obedient and well-ordered, they can never be confused.  They are also very nimble, and become faster as they advance levels.  They are also very acidic, inherently resisting acid, and capable of spitting acid at higher levels.

- **内部ID / Token**: `KLACKON` (16)
- **基本値 / Basics**: 記号 `K`, HD 12, 経験 190%, 赤外線 20ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +2, 知能 -1, 賢さ -1, 器用 +1, 耐久 +2, 魅力 -1
- **技能 / Skills**: 解除 +10, 魔道具 +5, 魔防 +3, 隠密 +0, 探索 -1, 知覚 +10, 打撃 +5, 射撃 +5
- **年齢 / Age**: 20+1d3
- **体格 / Body**: 男性 身長 60±3%, 体重 80±4% / 女性 身長 54±3%, 体重 70±4%
- **選択可能職業 / Legal classes**: 戦士, レンジャー, アーチャー, 魔道具術師, 赤魔道師, 剣術家, 騎兵
- **先天的特性 / Intrinsics**: 酸<br>Acid, 混乱<br>Confusion, スピード<br>Speed Lv10+

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 酸の唾 | 9 | 9 | 器用 | 14 | ダメージ Lv | 酸のボールを放つ |

<a name="race-17"></a>

### コボルド / Kobold

> コボルドは弱いゴブリンの種族です。彼らは毒を持った武器を好み、毒矢（無制限に供給されます）を投げる能力を身につけることができます。コボルドはそこそこの戦士になれますが、その他のスキルは軒並み悪いです。彼らは生まれつき毒に対する耐性を持っています。<br>Kobolds are a weak goblin race.  They love poisoned weapons, and can learn to throw poisoned darts (of which they carry an unlimited supply).  They are also inherently resistant to poison, although they are not one of the more powerful races.

- **内部ID / Token**: `KOBOLD` (17)
- **基本値 / Basics**: 記号 `k`, HD 9, 経験 125%, 赤外線 30ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +1, 知能 -1, 賢さ +0, 器用 +1, 耐久 +0, 魅力 -2
- **技能 / Skills**: 解除 -2, 魔道具 -3, 魔防 -1, 隠密 -1, 探索 +1, 知覚 +8, 打撃 +10, 射撃 -8
- **年齢 / Age**: 11+1d3
- **体格 / Body**: 男性 身長 60±1%, 体重 130±5% / 女性 身長 55±1%, 体重 100±5%
- **選択可能職業 / Legal classes**: 戦士, 盗賊, 魔獣使い, アーチャー, 赤魔道師, 騎兵, 忍者, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: 毒<br>Poison

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 毒のダーツ | 12 | 8 | 器用 | 14 | ダメージ Lv | 毒の矢を放つ |

<a name="race-18"></a>

### ニーベルング / Nibelung

> 嫌われ、迫害されてきた小人族です。彼らは大抵のスキルをそつなくこなします。洞穴居住者である彼らは、暗闇に悩まされることはありませんし、生まれつき持っている魔法のアイテムに対する嗜好のため、彼らは装備による魔法のボーナスを奪う効果に耐性を持っています。<br>The hated and persecuted race of nocturnal dwarves, these cavedwellers are not much bothered by darkness.  Their natural inclination to magical items has made them immune to effects which could drain away magical energy.

- **内部ID / Token**: `NIBELUNG` (18)
- **基本値 / Basics**: 記号 `h`, HD 11, 経験 170%, 赤外線 50ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +1, 知能 -1, 賢さ +2, 器用 +0, 耐久 +2, 魅力 -2
- **技能 / Skills**: 解除 +3, 魔道具 +5, 魔防 +6, 隠密 +1, 探索 +5, 知覚 +10, 打撃 +9, 射撃 +0
- **年齢 / Age**: 40+1d12
- **体格 / Body**: 男性 身長 43±3%, 体重 92±6% / 女性 身長 40±3%, 体重 78±3%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, 盗賊, ハイ=メイジ, 魔道具術師, 剣術家, 青魔道師, 騎兵, 鍛冶師, 忍者, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: 暗黒<br>Dark, 劣化<br>Disenchantment

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| ドアと罠 感知 | 10 | 5 | 賢さ | 10 |  | 近くの全ての扉と罠、階段を感知する。 |

<a name="race-19"></a>

### ダークエルフ / Dark-Elf

> 闇の、洞穴に住む種族であるダークエルフは魔法の知識に対する長い伝統を持っています。ダークエルフは魔法の道具をうまく使うことができ、他の多くの種族より簡単に呪文を唱えられるだけの知能を持っています。その鋭い視覚によって、彼らはハイエルフ同様見えないものをみる能力を学びますが、それはある程度レベルが上がったときです。ダークエルフは暗闇に対する耐性を持っています。<br>Another dark, cavedwelling race, likewise unhampered by darkness attacks, the Dark Elves have a long tradition and knowledge of magic.  They have an inherent magic missile attack available to them at a low level.  With their keen sight, they also learn to see invisible things as their relatives High-Elves do, but at a higher level.

- **内部ID / Token**: `DARK_ELF` (19)
- **基本値 / Basics**: 記号 `h`, HD 9, 経験 150%, 赤外線 50ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 -1, 知能 +3, 賢さ +2, 器用 +2, 耐久 -2, 魅力 +1
- **技能 / Skills**: 解除 +5, 魔道具 +10, 魔防 +12, 隠密 +3, 探索 +8, 知覚 +12, 打撃 -5, 射撃 +10
- **年齢 / Age**: 75+1d75
- **体格 / Body**: 男性 身長 60±4%, 体重 100±6% / 女性 身長 54±4%, 体重 80±6%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, 盗賊, レンジャー, 魔法戦士, 混沌の戦士, 修行僧, 超能力者, ハイ=メイジ, スペルマスター, アーチャー, 魔道具術師, 吟遊詩人, 赤魔道師, 練気術師, 青魔道師, 騎兵, 鏡使い, 忍者, スナイパー, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: 暗黒<br>Dark, 可視透明<br>See Invisible Lv20+

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| マジック・ミサイル | 2 | 2 | 知能 | 9 | ダメージ 3 + ((Lv - 1) / 5)d4 | 弱い魔法の矢を放つ。 |

<a name="race-20"></a>

### ドラコニアン / Draconian

> ドラゴンのような特性を持った人間型種族です。彼らはレベルが上がるにつれ、新しい元素への耐性を手にいれます。ドラコニアンは優れた能力値を持ってゲームを開始でき、大抵のスキルをうまくこなせます。その翼で、彼らは簡単に落とし穴や溶岩、水を無傷で飛び越えることができます。<br>A humanoid race with dragon-like attributes.  As they advance levels, they gain new elemental resistances (up to Poison Resistance), and they also have a breath weapon, which becomes more powerful with experience.  The exact type of the breath weapon depends on the Draconian's class and level.  With their wings, they can easily escape any pit trap unharmed.

- **内部ID / Token**: `DRACONIAN` (20)
- **基本値 / Basics**: 記号 `dD`, HD 11, 経験 220%, 赤外線 20ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +2, 知能 +1, 賢さ +1, 器用 +1, 耐久 +2, 魅力 -1
- **技能 / Skills**: 解除 -2, 魔道具 +5, 魔防 +2, 隠密 +0, 探索 +1, 知覚 +10, 打撃 +5, 射撃 +5
- **年齢 / Age**: 75+1d33
- **体格 / Body**: 男性 身長 76±1%, 体重 160±5% / 女性 身長 72±1%, 体重 130±5%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, レンジャー, 魔法戦士, 修行僧, 超能力者, ハイ=メイジ, 魔獣使い, スペルマスター, アーチャー, 魔道具術師, 吟遊詩人, 赤魔道師, 剣術家, 練気術師, 青魔道師, 騎兵, 狂戦士, 鍛冶師, 鏡使い, 忍者
- **先天的特性 / Intrinsics**: 火炎<br>Fire Lv5+, 冷気<br>Cold Lv10+, 酸<br>Acid Lv15+, 電撃<br>Lightning Lv20+, 毒<br>Poison Lv35+, 浮遊<br>Levitation

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| ブレス | 1 | Lv | 耐久 | 12 | ダメージ Lv \* 2 | 元素のブレスを放つ |

<a name="race-21"></a>

### マインドフレア / Mindflayer

> 秘密主義の神秘的な古代種族です。彼らの文明はこの惑星上の何よりも古いかもしれません。その肉体的資質は決して誉められたものではありませんが、彼らの知能と賢さはマインドフレアを他のどんな種族よりも強力な魔法使いにします。マインドフレアの知能と賢さは下がることがなく、レベルが上がれば見えないものをみる能力、テレパシー能力を獲得します。<br>A secretive and mysterious ancient race.  Their civilization may well be older than any other on our planet, and their intelligence and wisdom are naturally sustained, and are so great that they enable Mind Flayers to become more powerful spellcasters than any other race, even if their physical attributes are a good deal less admirable.  As they advance levels, they gain the powers of See Invisible and Telepathy.

- **内部ID / Token**: `MIND_FLAYER` (21)
- **基本値 / Basics**: 記号 `h`, HD 9, 経験 140%, 赤外線 40ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 -3, 知能 +4<br>維持, 賢さ +4<br>維持, 器用 +0, 耐久 -2, 魅力 -3
- **技能 / Skills**: 解除 +10, 魔道具 +15, 魔防 +9, 隠密 +2, 探索 +5, 知覚 +12, 打撃 -10, 射撃 -5
- **年齢 / Age**: 100+1d25
- **体格 / Body**: 男性 身長 68±6%, 体重 142±15% / 女性 身長 63±6%, 体重 112±10%
- **選択可能職業 / Legal classes**: メイジ, プリースト, 魔法戦士, 修行僧, 超能力者, ハイ=メイジ, スペルマスター, 魔道具術師, 吟遊詩人, 練気術師, 青魔道師, 鏡使い, 元素使い
- **先天的特性 / Intrinsics**: 知能<br>INT, 賢さ<br>WIS, 可視透明<br>See Invisible Lv15+, テレパシー<br>ESP Lv30+

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 精神攻撃 | 15 | 12 | 知能 | 14 | ダメージ Lv | モンスター1体に精神攻撃を行う。 |

<a name="race-22"></a>

### インプ / Imp

> 地獄からやってきた悪魔的な生物です。彼らは他の種族から毛嫌いされていますが、大抵の職業をかなりうまくこなすことができます。インプは生まれつき火に耐性を持っており、レベルが上がれば見えないものを見る能力を獲得します。<br>Demon-creatures from the nether-world, imps are naturally resistant to fire attacks and capable of learning fire bolt and fire ball attacks.  They are little loved by other races but can perform fairly well in most professions.  As they advance levels, they gain the powers of See Invisible.

- **内部ID / Token**: `IMP` (22)
- **基本値 / Basics**: 記号 `uU`, HD 10, 経験 115%, 赤外線 30ft, 生命 悪魔, 食料 食料
- **能力値 / Stats**: 腕力 +0, 知能 -1, 賢さ -1, 器用 +1, 耐久 +2, 魅力 -1
- **技能 / Skills**: 解除 -3, 魔道具 +2, 魔防 -1, 隠密 +1, 探索 -1, 知覚 +10, 打撃 +5, 射撃 -5
- **年齢 / Age**: 13+1d4
- **体格 / Body**: 男性 身長 68±1%, 体重 150±5% / 女性 身長 64±1%, 体重 120±5%
- **選択可能職業 / Legal classes**: 戦士, メイジ, 盗賊, 魔法戦士, 混沌の戦士, 修行僧, 超能力者, ハイ=メイジ, ものまね師, 魔獣使い, 魔道具術師, 赤魔道師, 練気術師, 青魔道師, 狂戦士, 鍛冶師, 忍者, スナイパー, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: 火炎<br>Fire, 可視透明<br>See Invisible Lv10+

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| ファイア・ボール | 9 | 15 | 賢さ | 15 | ダメージ Lv | 火炎のボールを放つ。 |
| ファイア・ボルト | 9 | 15 | 賢さ | 15 | ダメージ Lv | 火炎の矢を放つ。 |

<a name="race-23"></a>

### ゴーレム / Golem

> ゴーレムは泥のような生命のない材料からつくられ、生命を吹き込まれた人工的な生物です。彼らには思考というものがほとんどなく、そのため魔法に依存する職業では役立たずです。しかし戦士としては大変にタフです。彼らは毒に耐性を持ち、見えないものを見ることができ、さらに麻痺知らずです。レベルが上がれば、彼らは生命力吸収攻撃に耐性を持つようになります。ゴーレムは通常の食物からはほとんど栄養を摂取できませんが、代わりに魔法棒や杖から魔力を吸収して動力源にする事ができます。また、その頑丈な身体のため、ACにボーナスを得ることができ、さらに決して気絶させられることがありません。<br>A Golem is an artificial creature, built from a lifeless raw material like clay, and awakened to life.  They are nearly mindless, making them useless for professions which rely on magic, but as warriors they are very tough.  They are resistant to poison, they can see invisible things, and move freely.  At higher levels, they also become resistant to attacks which threaten to drain away their experience.  Golems gain very little nutrition from ordinary food, but can absorb mana from staffs and wands as their power source.  Golems also gain a natural armor class bonus from their tough body.

- **内部ID / Token**: `GOLEM` (23)
- **基本値 / Basics**: 記号 `g`, HD 12, 経験 200%, 赤外線 40ft, 生命 非生物, 食料 魔力
- **能力値 / Stats**: 腕力 +4, 知能 -5, 賢さ -5, 器用 -2, 耐久 +4, 魅力 -2
- **技能 / Skills**: 解除 -5, 魔道具 -5, 魔防 +6, 隠密 -1, 探索 -1, 知覚 +8, 打撃 +20, 射撃 +0
- **年齢 / Age**: 1+1d100
- **体格 / Body**: 男性 身長 66±1%, 体重 200±6% / 女性 身長 62±1%, 体重 180±6%
- **選択可能職業 / Legal classes**: 戦士, 狂戦士
- **先天的特性 / Intrinsics**: 毒<br>Poison, 可視透明<br>See Invisible, 麻痺知らず<br>Free Action, 遅消化<br>Slow Digestion, 経験値維持<br>Hold Experience Lv35+

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 肌石化 | 20 | 15 | 耐久 | 8 | 期間 30+d20 | 一定期間防御力を高める。 |

<a name="race-24"></a>

### 骸骨 / Skeleton

> スケルトンには2つのタイプが存在します。普通の戦士タイプと、リッチと呼ばれる呪文を使うスケルトンです。アンデッドである彼らは、毒や生命力吸収攻撃を心配する必要はありません。彼らは物体を知覚するのに眼を利用していないため、見えない物に騙されません。彼らの骨はとがった破片のようなものに耐性を持ち、レベルが上がれば冷気に対する耐性を獲得します。薬や食物の持つ効果はスケルトンの胃（存在しませんが）を通過することなくその力を発揮しますが、薬や食物自体は彼の顎を通り抜けて落ちてしまい、栄養を吸収することはできません。その代わりに魔法棒や杖から魔力を吸収してエネルギー源にする事ができます。<br>There are two types of skeletons: the ordinary, warrior-like skeletons, and the spell-using skeletons, which are also called liches.  As undead beings, skeletons need to worry very little about poison or attacks that can drain life.  They do not really use eyes for perceiving things, and are thus not fooled by invisibility.  Their bones are resistant to sharp shrapnel, and they will quickly become resistant to cold.  Although the magical effects of these will affect the skeleton even without entering the skeleton's (non-existent) belly, the potion or food itself will fall through the skeleton's jaws, giving no nutritional benefit.  They can absorb mana from staffs and wands as their energy source.

- **内部ID / Token**: `SKELETON` (24)
- **基本値 / Basics**: 記号 `sL`, HD 10, 経験 145%, 赤外線 20ft, 生命 不死, 食料 魔力
- **能力値 / Stats**: 腕力 +0, 知能 +1, 賢さ -2, 器用 +0, 耐久 +1, 魅力 -2
- **技能 / Skills**: 解除 -5, 魔道具 +0, 魔防 +3, 隠密 -1, 探索 -1, 知覚 +8, 打撃 +10, 射撃 +0
- **年齢 / Age**: 100+1d35
- **体格 / Body**: 男性 身長 72±6%, 体重 50±5% / 女性 身長 66±4%, 体重 50±5%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, 盗賊, 修行僧, 超能力者, ハイ=メイジ, 赤魔道師, 練気術師, 青魔道師, 鏡使い, 踊り子
- **先天的特性 / Intrinsics**: 冷気<br>Cold Lv10+, 毒<br>Poison, 破片<br>Shards, 可視透明<br>See Invisible, 経験値維持<br>Hold Experience

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 経験値復活 | 30 | 30 | 賢さ | 18 |  | 経験値を回復する。 |

<a name="race-25"></a>

### ゾンビ / Zombie

> ゾンビはアンデッドであり、生命力吸収攻撃に耐性を持ち、スケルトンのようにレベルが上がれば冷気の耐性を獲得します。また、毒に耐性を持ち見えないものを見ることができます。（スケルトンとは違い）切る攻撃には弱いですが、地獄に対する耐性を持っています。ゴーレムのように、彼らは食物からほとんど栄養を摂取できませんが、代わりに魔法棒や杖から魔力を吸収してエネルギー源にする事ができます。<br>Much like Skeletons, Zombies too are undead horrors: they are resistant to exp-draining attacks, and can learn to restore their experience.  Like skeletons, they become resistant to cold-based attacks (actually earlier than skeletons), resist poison and can see invisible.  While still vulnerable to cuts (unlike skeletons), Zombies are resistant to Nether.  Like Golems, they gain very little nutrition from the food of mortals, but can absorb mana from staffs and wands as their energy source.

- **内部ID / Token**: `ZOMBIE` (25)
- **基本値 / Basics**: 記号 `z`, HD 13, 経験 150%, 赤外線 20ft, 生命 不死, 食料 魔力
- **能力値 / Stats**: 腕力 +2, 知能 -6, 賢さ -6, 器用 +1, 耐久 +4, 魅力 -3
- **技能 / Skills**: 解除 -5, 魔道具 -5, 魔防 +5, 隠密 -1, 探索 -1, 知覚 +5, 打撃 +15, 射撃 +0
- **年齢 / Age**: 100+1d30
- **体格 / Body**: 男性 身長 72±6%, 体重 100±25% / 女性 身長 66±4%, 体重 100±20%
- **選択可能職業 / Legal classes**: 戦士, 狂戦士
- **先天的特性 / Intrinsics**: 冷気<br>Cold Lv5+, 毒<br>Poison, 地獄<br>Nether, 可視透明<br>See Invisible, 経験値維持<br>Hold Experience, 遅消化<br>Slow Digestion

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 経験値復活 | 30 | 30 | 賢さ | 18 |  | 経験値を回復する。 |

<a name="race-26"></a>

### 吸血鬼 / Vampire

> 強力なアンデッドの一種である吸血鬼は、畏敬の念を呼び起こす外見をしています。アンデッドの例にもれず、彼らも生命力を吸収されることがなく、地獄に対する耐性を持っています。また、冷気と毒に対する耐性も備えています。しかし、新鮮な血液に常に飢えており、それは近くにいる生物から血液を吸うことによってのみ満たされます。この強力な生物は深刻な弱点を持っています。太陽光線（や光源）は彼らの破滅を意味します。幸運にも、吸血鬼はその身体から「暗黒の光」のオーラを放出しています。一方、暗闇は彼らをより強力にするものです。<br>One of the mightier undead creatures, the Vampire is an awe-inspiring sight.  Yet this dread creature has a serious weakness: the bright rays of sun are its bane, and it will need to flee the surface to the deep recesses of earth until the sun finally sets.  Darkness, on the other hand, only makes the Vampire stronger.  As undead, the Vampire has a firm hold on its experience, and resists nether attacks.  The Vampire also resists cold and poison based attacks.  It is, however, susceptible to its perpetual hunger for fresh blood, which can only be satiated by sucking the blood from a nearby monster.

- **内部ID / Token**: `VAMPIRE` (26)
- **基本値 / Basics**: 記号 `V`, HD 11, 経験 200%, 赤外線 50ft, 生命 不死, 食料 血
- **能力値 / Stats**: 腕力 +3, 知能 +3, 賢さ -1, 器用 -1, 耐久 +1, 魅力 +2
- **技能 / Skills**: 解除 +4, 魔道具 +8, 魔防 +6, 隠密 +4, 探索 +1, 知覚 +8, 打撃 +5, 射撃 +0
- **年齢 / Age**: 100+1d30
- **体格 / Body**: 男性 身長 72±6%, 体重 180±25% / 女性 身長 66±4%, 体重 150±20%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, 盗賊, レンジャー, パラディン, 魔法戦士, 混沌の戦士, 修行僧, 超能力者, ハイ=メイジ, スペルマスター, アーチャー, 魔道具術師, 赤魔道師, 剣術家, 練気術師, 青魔道師, 騎兵, 鏡使い, 忍者, 踊り子
- **先天的特性 / Intrinsics**: 冷気<br>Cold, 毒<br>Poison, 閃光<br>Light, TR_IM_DARK<br>TR_IM_DARK, 地獄<br>Nether, 経験値維持<br>Hold Experience, TR_LITE_1<br>TR_LITE_1 非忍者/Ninja

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 吸血 | 2 | 1 + (Lv / 3) | 耐久 | 9 | ダメージ Lv \* 2 | 隣接したモンスター1体から生命力を吸い取る。吸い取った生命力によって満腹度があがる。 |

<a name="race-27"></a>

### 幽霊 / Spectre

> 幽霊は強力なアンデッドの一種です。彼らは不気味な緑色の光に包まれています。半物質的な存在である彼らは、壁を通り抜けることができますが、そのときには壁の密度によって傷つけられてしまいます。他のアンデッド同様、彼らも生命力を吸収されることがなく、見えないものを見ることができ、毒と冷気に対して耐性を備え、さらに地獄に対する耐性も持っています。レベルが十分に上がると彼らはテレパシーを獲得します。幽霊は卓越した魔法使いになることができますが、その身体的特性は非常に貧弱です。彼らは食物からほとんど栄養を摂取できませんが、代わりに魔法棒や杖から魔力を吸収してエネルギー源にする事ができます。<br>Another powerful undead creature: the Spectre is a ghastly apparition, surrounded by an unearthly green glow.  They exist only partially on our plane of existence: half-corporeal, they can pass through walls, although the density of the wall will hurt them in the process of doing this.  As undead, they have a firm hold on their experience, see invisible, and resist poison and cold.  They also resist nether.  At higher levels they develop telepathic abilities.  Spectres make superb spellcasters, but their physical form is very weak.  They gain very little nutrition from the food of mortals, but can absorb mana from staffs and wands as their energy source.

- **内部ID / Token**: `SPECTRE` (27)
- **基本値 / Basics**: 記号 `G`, HD 7, 経験 210%, 赤外線 50ft, 生命 不死, 食料 魔力
- **能力値 / Stats**: 腕力 -5, 知能 +4, 賢さ -1, 器用 +2, 耐久 +0, 魅力 -3
- **技能 / Skills**: 解除 +10, 魔道具 +15, 魔防 +12, 隠密 +5, 探索 +5, 知覚 +14, 打撃 -15, 射撃 -5
- **年齢 / Age**: 100+1d30
- **体格 / Body**: 男性 身長 72±6%, 体重 100±25% / 女性 身長 66±4%, 体重 100±20%
- **選択可能職業 / Legal classes**: メイジ, 盗賊, 魔法戦士, 修行僧, 超能力者, ハイ=メイジ, スペルマスター, 魔道具術師, 練気術師, 青魔道師, 鏡使い, 忍者, 踊り子
- **先天的特性 / Intrinsics**: 冷気<br>Cold, 毒<br>Poison, 地獄<br>Nether, 可視透明<br>See Invisible, テレパシー<br>ESP Lv35+, 麻痺知らず<br>Free Action, 経験値維持<br>Hold Experience, 遅消化<br>Slow Digestion, 浮遊<br>Levitation

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| モンスター恐慌 | 4 | 6 | 知能 | 3 |  | モンスター1体を恐怖させる。抵抗されると無効。 |

<a name="race-28"></a>

### 妖精 / Sprite

> 妖精は非常に小さいです。彼らは小さな翼を持ち、罠や危険な地形を飛び越えることができます。彼らは日光を大変好み、光に対する耐性を持っています。身体的にはもっとも貧弱な種族の一つですが、妖精は魔法の面で大変な才能を持っており、非常に熟練した魔法使いになることができます。高レベルではより速く飛ぶことができるようになります。<br>One of several fairy races, Sprites are very small.  They have tiny wings and can fly over traps that may open up beneath them.  They enjoy sunlight intensely, and need worry little about light based attacks.  Although physically among the weakest races, Sprites are very talented in magic, and can become highly skilled wizards.  Sprites have the special power of spraying Sleeping Dust, and at higher levels they learn to fly faster.

- **内部ID / Token**: `SPRITE` (28)
- **基本値 / Basics**: 記号 `I`, HD 7, 経験 145%, 赤外線 40ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 -4, 知能 +3, 賢さ +3, 器用 +3, 耐久 -2, 魅力 +2
- **技能 / Skills**: 解除 +10, 魔道具 +8, 魔防 +6, 隠密 +4, 探索 +10, 知覚 +10, 打撃 -12, 射撃 +0
- **年齢 / Age**: 50+1d25
- **体格 / Body**: 男性 身長 32±2%, 体重 75±2% / 女性 身長 29±2%, 体重 65±2%
- **選択可能職業 / Legal classes**: メイジ, プリースト, 盗賊, レンジャー, 魔法戦士, 超能力者, ハイ=メイジ, ものまね師, 魔獣使い, スペルマスター, アーチャー, 魔道具術師, 吟遊詩人, 青魔道師, 鏡使い, 忍者, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: 閃光<br>Light, 浮遊<br>Levitation, スピード<br>Speed Lv10+

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 眠り粉 | 12 | 12 | 知能 | 15 | パワー Lv | モンスター1体を眠らせる。抵抗されると無効。 |

<a name="race-29"></a>

### 獣人 / Beastman

> この種族はカオスによってつくられた冒涜的で嫌悪される存在です。彼らは独立した種族ではなく、人間型種族、大抵は人間がカオスによって歪められた存在、もしくは人間と獣の悪夢のような交配種です。全ての獣人はカオスに盲従しており、そのため混乱と音に対して耐性を備えていますが、純粋なログルスはまだ彼らに対し効果を持っています。獣人は混沌を好み、それは彼らをさらに歪めます。獣人は突然変異を起こしやすい性質を持っています。彼らがつくられたとき、ランダムな変異を受けます。その後、レベルが上がるごとに違う変異を受ける可能性があります。<br>This race is a blasphemous abomination produced by Chaos.  It is not an independent race but rather a humanoid creature, most often a human, twisted by the Chaos, or a nightmarish crossbreed of a human and a beast.  All Beastmen are accustomed to Chaos so much that they are untroubled by confusion and sound, although raw logrus can still have effects on them.  Beastmen revel in chaos, as it twists them more and more.  Beastmen are subject to mutations: when they have been created, they receive a random mutation.  After that, every time they advance a level they have a small chance of gaining yet another mutation.

- **内部ID / Token**: `BEASTMAN` (29)
- **基本値 / Basics**: 記号 `p`, HD 11, 経験 140%, 赤外線 0ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +2, 知能 -2, 賢さ -1, 器用 -1, 耐久 +2, 魅力 -2
- **技能 / Skills**: 解除 -5, 魔道具 -2, 魔防 -1, 隠密 -1, 探索 -1, 知覚 +5, 打撃 +12, 射撃 +5
- **年齢 / Age**: 14+1d6
- **体格 / Body**: 男性 身長 65±6%, 体重 150±20% / 女性 身長 61±6%, 体重 120±15%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, 盗賊, 魔法戦士, 混沌の戦士, 修行僧, 超能力者, ハイ=メイジ, アーチャー, 剣術家, 練気術師, 青魔道師, 騎兵, 鍛冶師, 忍者, 踊り子
- **先天的特性 / Intrinsics**: 混乱<br>Confusion, 轟音<br>Sound

<a name="race-30"></a>

### エント / Ent

> エントは非常に強く、賢いですが、その巨大さゆえに罠の解除やこっそりと歩くことは苦手です。成長するにつれて腕力や耐久力が上がりますが、器用さは下がっていきます。彼らには大きな欠点があり、炎によって通常よりも大きなダメージを受けてしまいます。彼らは食物からほとんど栄養を摂取できませんが、代わりに薬等から水分を摂取する事で活動できます。<br>The Ents are a powerful race dating from the beginning of the world, oldest of all animals or plants who inhabit Arda.  Spirits of the land, they were summoned to guard the forests of Middle-earth.  Being much like trees they are very clumsy but strong, and very susceptible to fire.  They gain very little nutrition from the food of mortals, but they can absorb water from potions as their nutrition.

- **内部ID / Token**: `ENT` (30)
- **基本値 / Basics**: 記号 `#`, HD 12, 経験 140%, 赤外線 0ft, 生命 生物, 食料 水
- **能力値 / Stats**: 腕力 +2, 知能 +0, 賢さ +2, 器用 -3, 耐久 +2, 魅力 +0
- **技能 / Skills**: 解除 -5, 魔道具 +2, 魔防 +5, 隠密 -1, 探索 +0, 知覚 +9, 打撃 +15, 射撃 -5
- **年齢 / Age**: 120+1d60
- **体格 / Body**: 男性 身長 111±11%, 体重 255±50% / 女性 身長 99±11%, 体重 250±45%
- **選択可能職業 / Legal classes**: 戦士, プリースト, 魔道具術師, 元素使い
- **先天的特性 / Intrinsics**: 火炎<br>Fire

<a name="race-31"></a>

### アルコン / Archon

> 天使の上位種であるアルコンは、全てのスキルに熟達しており、強くて賢く、非常に人気があります。彼らは目に見えないものを見ることができ、その翼で罠や危険な地形を飛び越えることができます。しかし、非常に成長が遅いという欠点もあります。<br>Archons are a higher class of angels.  They are good at all skills, and are strong, wise, and are a favorite with any people.  They are able to see the unseen, and their wings allow them to safely fly over traps and other dangerous places.  However, belonging to a higher plane as they do, the experiences of this world do not leave a strong impression on them and they gain levels slowly.

- **内部ID / Token**: `ARCHON` (31)
- **基本値 / Basics**: 記号 `A`, HD 11, 経験 235%, 赤外線 30ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +2, 知能 +0, 賢さ +4, 器用 +1, 耐久 +2, 魅力 +3
- **技能 / Skills**: 解除 +0, 魔道具 +12, 魔防 +8, 隠密 +2, 探索 +2, 知覚 +11, 打撃 +10, 射撃 +10
- **年齢 / Age**: 150+1d150
- **体格 / Body**: 男性 身長 82±5%, 体重 190±20% / 女性 身長 78±6%, 体重 180±15%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, レンジャー, パラディン, 魔法戦士, 修行僧, 超能力者, ハイ=メイジ, ものまね師, 魔獣使い, スペルマスター, アーチャー, 魔道具術師, 剣術家, 練気術師, 青魔道師, 騎兵, 鍛冶師, 鏡使い, 忍者, 元素使い
- **先天的特性 / Intrinsics**: 可視透明<br>See Invisible, 浮遊<br>Levitation

<a name="race-32"></a>

### バルログ / Balrog

> 悪魔の上位種であるバルログは、強く、知的で、またタフでもあります。しかし、彼らは神を信じようとはせず、プリーストには全く向いていません。炎と地獄、経験値吸収への耐性を持っており、レベルが上がれば見えないものを見る能力を獲得します。また、地獄や火炎のブレスを吐くこともできます。彼等はほとんどの技能で優れていますが、静かに歩くことは苦手です。彼らは食物からほとんど栄養を摂取できませんが、人間タイプを生贄にする事で精力を回復する事ができます。<br>Balrogs are a higher class of demons.  They are strong, intelligent and tough.  They do not believe in gods, and are not suitable for priest at all.  Balrogs are resistant to fire and nether, and have a firm hold on their experience.  They also eventually learn to see invisible things.  They are good at almost all skills except stealth.  They gain very little nutrition from the food of mortals, and need human corpses as sacrifices to regain their vitality.

- **内部ID / Token**: `BALROG` (32)
- **基本値 / Basics**: 記号 `U`, HD 12, 経験 250%, 赤外線 50ft, 生命 悪魔, 食料 死体
- **能力値 / Stats**: 腕力 +4, 知能 +2, 賢さ -10, 器用 +2, 耐久 +3, 魅力 -5
- **技能 / Skills**: 解除 -3, 魔道具 +12, 魔防 +15, 隠密 -2, 探索 +1, 知覚 +8, 打撃 +20, 射撃 +0
- **年齢 / Age**: 255+1d255
- **体格 / Body**: 男性 身長 100±10%, 体重 255±65% / 女性 身長 80±10%, 体重 240±64%
- **選択可能職業 / Legal classes**: 戦士, メイジ, 盗賊, レンジャー, 魔法戦士, 混沌の戦士, ハイ=メイジ, スペルマスター, アーチャー, 魔道具術師, 赤魔道師, 剣術家, 青魔道師, 騎兵, 狂戦士, 鍛冶師, 鏡使い, 忍者, 踊り子
- **先天的特性 / Intrinsics**: 火炎<br>Fire, 地獄<br>Nether, 可視透明<br>See Invisible Lv10+, 経験値維持<br>Hold Experience

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 地獄/火炎のブレス | 15 | 10 + Lv / 3 | 耐久 | 20 | ダメージ Lv \* 3 | 火炎または地獄のブレスを放つ。 |

<a name="race-33"></a>

### ドゥナダン / Dunadan

> ドゥナダンは西方から来た屈強な種族です。このいにしえの種族は全ての領域において人間の能力を凌駕し、特に耐久力に関してはそれが顕著です。しかしながらこの種族は全てに卓越していることが災いして、この世界には新しい経験といったものがほとんどなく、レベルを上げることが非常に困難です。彼らはとてもタフで頑強であり、彼らの耐久力が下がることはありません。<br>Dunedain are a race of hardy men from the West.  This elder race surpasses human abilities in every field, especially constitution.  However, being men of the world, very little is new to them, and levels are very hard for them to gain.  Their constitution cannot be reduced.

- **内部ID / Token**: `DUNADAN` (33)
- **基本値 / Basics**: 記号 `p`, HD 10, 経験 180%, 赤外線 0ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +1, 知能 +2, 賢さ +2, 器用 +2, 耐久 +3<br>維持, 魅力 +2
- **技能 / Skills**: 解除 +4, 魔道具 +5, 魔防 +3, 隠密 +2, 探索 +3, 知覚 +13, 打撃 +15, 射撃 +10
- **年齢 / Age**: 50+1d20
- **体格 / Body**: 男性 身長 82±5%, 体重 190±20% / 女性 身長 78±6%, 体重 180±15%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, 盗賊, レンジャー, パラディン, 魔法戦士, 混沌の戦士, 修行僧, 超能力者, ハイ=メイジ, ものまね師, 魔獣使い, スペルマスター, アーチャー, 魔道具術師, 吟遊詩人, 赤魔道師, 剣術家, 練気術師, 青魔道師, 騎兵, 狂戦士, 鍛冶師, 鏡使い, 忍者, スナイパー, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: 耐久力<br>CON

<a name="race-34"></a>

### 影フェアリー / Shadow-Fairy

> 影フェアリーは人間よりやや大きい妖精族で、翼を持ち、罠や危険な地形を飛び越えることができます。しかし、彼らは日光を嫌い、閃光によって通常よりも大きなダメージを受けてしまいます。肉体的には非常に貧弱ですが、魔法の面では優れた能力を持っています。彼らにはすばらしい長所が一つあり、モンスターの反感をかうような強力なアイテムを装備してもモンスターを怒らせることがありません。ただしその場合でも隠密行動能力が下がり、また、自分自身の性格によって反感をかっている場合には効果がありません。<br>Shadow Fairies are one of several fairy races.  They have wings, and can fly over traps that may open up beneath them.  Shadow Fairies must beware of sunlight, as they are vulnerable to bright light.  They are physically weak, but have advantages in using magic and are amazingly stealthy.  Shadow Fairies have a wonderful advantage in that they never aggravate monsters (If their equipment normally aggravates monsters, they only suffer a penalty to stealth, but if they aggravate by their personality itself, the advantage will be lost).

- **内部ID / Token**: `S_FAIRY` (34)
- **基本値 / Basics**: 記号 `h`, HD 7, 経験 120%, 赤外線 40ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 -2, 知能 +2, 賢さ +2, 器用 +1, 耐久 -1, 魅力 +0
- **技能 / Skills**: 解除 +7, 魔道具 +8, 魔防 +0, 隠密 +6, 探索 +12, 知覚 +15, 打撃 -10, 射撃 -5
- **年齢 / Age**: 200+1d100
- **体格 / Body**: 男性 身長 80±8%, 体重 90±20% / 女性 身長 73±8%, 体重 80±15%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, 盗賊, レンジャー, 魔法戦士, 混沌の戦士, 修行僧, 超能力者, ハイ=メイジ, スペルマスター, アーチャー, 魔道具術師, 吟遊詩人, 練気術師, 青魔道師, 鏡使い, 忍者, スナイパー, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: 閃光<br>Light, 浮遊<br>Levitation

<a name="race-35"></a>

### クター / Kutar

> クターとしている無表情の謎の生物です。彼らは外見がかわいらしいため、魅力が高いです。彼らは混乱しません。なぜなら、混乱してもクターとしているため変わりないからです。しかも、そのクターとしている外見から敵に見つかりにくいです。しかし、彼らは注意力が少ないため探索や知覚能力は悪いです。彼らはレベルが上がると横に伸びてACを上げる技を覚えますが、伸びている間は魔法防御能力は低くなってしまいます。<br>A Kutar is an expressionless animal-like living creature.  The word 'kuta' means 'absentmindedly' or 'vacantly'.  Their absentmindedness hurts their searching and perception skills, but renders them incapable of being confused.  Their unearthly calmness and serenity make them among the most stealthy of any race.  Kutars, although expressionless, are beautiful and so have a high charisma.  Members of this race can learn to expand their body horizontally.  This increases armour class, but renders them vulnerable to magical attacks.

- **内部ID / Token**: `KUTAR` (35)
- **基本値 / Basics**: 記号 `h`, HD 11, 経験 140%, 赤外線 0ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 +0, 知能 -1, 賢さ -1, 器用 +1, 耐久 +2, 魅力 +3
- **技能 / Skills**: 解除 -2, 魔道具 +5, 魔防 +5, 隠密 +5, 探索 -2, 知覚 +6, 打撃 +0, 射撃 -5
- **年齢 / Age**: 14+1d6
- **体格 / Body**: 男性 身長 48±6%, 体重 150±25% / 女性 身長 44±4%, 体重 130±20%
- **選択可能職業 / Legal classes**: 戦士, プリースト, 盗賊, パラディン, 混沌の戦士, 修行僧, 超能力者, ハイ=メイジ, ものまね師, 魔獣使い, アーチャー, 剣術家, 練気術師, 忍者, スナイパー, 踊り子
- **先天的特性 / Intrinsics**: 混乱<br>Confusion

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| 横に伸びる | 20 | 15 | 魅力 | 8 | 期間 30+d20 | 横に伸びて防御力を高める。魔法防御力は低下する。 |

<a name="race-36"></a>

### アンドロイド / Android

> アンドロイドは機械の身体を持つ人工的な存在です。魔法をうまく使うことはできませんが、戦士としては非常に優れています。彼らは他の種族のように経験値を得て成長するということはありません。身体に身につける装備によって成長します。ただし、指輪、アミュレット、光源は成長に影響しません。彼らは毒の耐性を持ち、麻痺知らずで、生命力を吸収されることがありません。また、身体が頑丈なのでACにボーナスを得ます。しかし身体のいたるところに電子回路が組み込まれているため、電撃によって通常よりも大きなダメージを受けてしまいます。彼らは食物からほとんど動力を得られませんが、油を補給する事で動力源を得る事ができます。<br>An android is a artificial creation with a body of machinery.  They are poor at spell casting, but they make excellent warriors.  They don't acquire experience like other races, but rather gain in power as they attach new equipment to their frame.  Rings, amulets, and lights do not influence growth.  Androids are resistant to poison, can move freely, and are immune to exp-draining attacks.  Moreover, because of their hard metallic bodies, they get a bonus to AC.  Androids have electronic circuits throughout their body and must beware of electric shocks.  They gain very little nutrition from the food of mortals, but they can use flasks of oil as their energy source.

- **内部ID / Token**: `ANDROID` (36)
- **基本値 / Basics**: 記号 `g`, HD 13, 経験 200%, 赤外線 0ft, 生命 非生物, 食料 油
- **能力値 / Stats**: 腕力 +4, 知能 -5, 賢さ -5, 器用 +0, 耐久 +4, 魅力 -2
- **技能 / Skills**: 解除 +0, 魔道具 -5, 魔防 +0, 隠密 -2, 探索 +3, 知覚 +14, 打撃 +20, 射撃 +10
- **年齢 / Age**: 1+1d100
- **体格 / Body**: 男性 身長 72±12%, 体重 240±64% / 女性 身長 66±12%, 体重 220±64%
- **選択可能職業 / Legal classes**: 戦士, 狂戦士
- **先天的特性 / Intrinsics**: 電撃<br>Lightning, 毒<br>Poison, 麻痺知らず<br>Free Action, 経験値維持<br>Hold Experience, 遅消化<br>Slow Digestion

| レイシャルパワー | レベル | 消費 | 能力 | 失敗率 | 情報 | 効果 |
| --- | --- | --- | --- | --- | --- | --- |
| レイガン | 1 | 7 | 腕力 | 8 | ダメージ (Lv + 1) / 2 | 弱い魔法の矢を放つ。 |
| ブラスター | 10 | 13 | 腕力 | 10 | ダメージ Lv | 弱い魔法の矢を放つ。 |
| バズーカ | 25 | 26 | 腕力 | 12 | ダメージ Lv \* 2 | 弱い魔法のボールを放つ。 |
| ビームキャノン | 35 | 40 | 腕力 | 15 | ダメージ Lv \* 2 | 弱い魔法のビームを放つ。 |
| ロケット | 45 | 60 | 腕力 | 18 | ダメージ Lv \* 5 | ロケットを放つ。 |

<a name="race-37"></a>

### マーフォーク / Merfolk

> マーフォークは人型生物と水棲生物の合いの子たちの総称です。彼らは知的であり、陸上よりも水中での営みに適応している点で共通しています。彼らの真価は水中でこそ発揮されますが、彼らの文明は大抵陸上に長く滞在する何らかの術も有しています。それを失わない限り、陸上でも不自由はないでしょう。また、彼らは致命的な水難にも抗える能力を生まれつき持っています。<br>Merfolk is a general term for children of humanoids and aquatic creatures. They have in common that they are intelligent and adapted to working underwater rather than on land. Their true value comes in water, but their civilizations also have some form of staying longer on land. As long as you do not lose it, there will be no inconvenience on land. They also have the ability to withstand disaster by water.

- **内部ID / Token**: `MERFOLK` (37)
- **基本値 / Basics**: 記号 `l`, HD 10, 経験 130%, 赤外線 20ft, 生命 生物, 食料 食料
- **能力値 / Stats**: 腕力 -1, 知能 +0, 賢さ +2, 器用 +1, 耐久 -1, 魅力 +1
- **技能 / Skills**: 解除 +2, 魔道具 +3, 魔防 +2, 隠密 +1, 探索 +6, 知覚 +11, 打撃 -1, 射撃 +5
- **年齢 / Age**: 24+1d16
- **体格 / Body**: 男性 身長 66±6%, 体重 130±15% / 女性 身長 62±6%, 体重 100±10%
- **選択可能職業 / Legal classes**: 戦士, メイジ, プリースト, 盗賊, レンジャー, パラディン, 魔法戦士, 混沌の戦士, 修行僧, 超能力者, ハイ=メイジ, 魔獣使い, スペルマスター, アーチャー, 魔道具術師, 吟遊詩人, 赤魔道師, 練気術師, 青魔道師, 騎兵, 鏡使い, 忍者, スナイパー, 元素使い, 踊り子
- **先天的特性 / Intrinsics**: 水<br>Water

## ソース / Sources

- `src/player/race-info-table.cpp`: 能力・技能・HD・経験・年齢・体格・赤外線・職業可否・生命/食料タイプ・先天的特性
- `src/birth/birth-explanations-table.cpp`: 種族説明文
- `src/racial/race-racial-command-setter.cpp`: レイシャルパワー
- `src/wizard/spoiler-table.cpp`: `TR_*` 特性の表示名

---

> 🤖 このページは Hengband 本体の C++ ソースから自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> Generated: 2026-12-24 04:21 UTC · hengband `6eb7c9624b` · `tools/generate-wiki.mjs`
