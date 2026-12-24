# 職業 / Classes

職業選択で決まる能力値補正、技能基礎値、成長、HPダイス、経験値倍率、魔法適性をまとめます。数値は `src/player-info/class-info.cpp` と `lib/edit/ClassMagicDefinitions.jsonc` に基づきます。

## 職業概要

| 職業 / Class | 腕力 / STR | 知能 / INT | 賢さ / WIS | 器用 / DEX | 耐久 / CON | 魅力 / CHR | HD | Exp% | ペット維持 / Pet | 魔法種別 / Magic | 詠唱能力 / Stat | 選択可能領域 / Realms |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [戦士](Class-warrior)<br>Warrior | +4 | -2 | -2 | +2 | +2 | -1 | 9 | 0 | 40 | 魔法なし/None | 腕力/Strength | - |
| [メイジ](Class-mage)<br>Mage | -4 | +3 | +0 | +1 | -2 | +1 | 0 | 30 | 30 | 仙術/Sorcery | 知能/Intelligence | 生命/Life, 仙術/Sorcery, 自然/Nature, カオス/Chaos, 暗黒/Death, トランプ/Trump, 秘術/Arcane, 匠/Craft, 悪魔/Daemon, 破邪/Crusade |
| [プリースト](Class-priest)<br>Priest | -1 | -3 | +3 | -1 | +0 | +2 | 2 | 20 | 35 | 生命/Life | 賢さ/Wisdom | 生命/Life, 仙術/Sorcery, 自然/Nature, カオス/Chaos, 暗黒/Death, トランプ/Trump, 秘術/Arcane, 匠/Craft, 悪魔/Daemon, 破邪/Crusade |
| [盗賊](Class-rogue)<br>Rogue | +2 | +1 | -2 | +3 | +1 | -1 | 6 | 25 | 40 | 仙術/Sorcery | 知能/Intelligence | 仙術/Sorcery, 暗黒/Death, トランプ/Trump, 秘術/Arcane, 匠/Craft |
| [レンジャー](Class-ranger)<br>Ranger | +2 | +2 | +0 | +1 | +1 | +1 | 4 | 40 | 35 | 仙術/Sorcery | 知能/Intelligence | 仙術/Sorcery, 自然/Nature, カオス/Chaos, 暗黒/Death, トランプ/Trump, 秘術/Arcane, 悪魔/Daemon |
| [パラディン](Class-paladin)<br>Paladin | +3 | -3 | +1 | +0 | +2 | +2 | 6 | 35 | 40 | 生命/Life | 賢さ/Wisdom | 暗黒/Death, 破邪/Crusade |
| [魔法戦士](Class-warrior-mage)<br>Warrior-Mage | +2 | +2 | +0 | +1 | +0 | +1 | 4 | 40 | 35 | 仙術/Sorcery | 知能/Intelligence | 生命/Life, 仙術/Sorcery, 自然/Nature, カオス/Chaos, 暗黒/Death, トランプ/Trump, 秘術/Arcane, 匠/Craft, 悪魔/Daemon, 破邪/Crusade |
| [混沌の戦士](Class-chaos-warrior)<br>Chaos-Warrior | +2 | +1 | -1 | +0 | +2 | -2 | 6 | 25 | 40 | 仙術/Sorcery | 知能/Intelligence | カオス/Chaos, 悪魔/Daemon |
| [修行僧](Class-monk)<br>Monk | +2 | -1 | +1 | +3 | +2 | +1 | 6 | 30 | 35 | 生命/Life | 賢さ/Wisdom | 生命/Life, 自然/Nature, 暗黒/Death, 匠/Craft |
| [超能力者](Class-mindcrafter)<br>Mindcrafter | -1 | +0 | +3 | -1 | -1 | +2 | 2 | 25 | 35 | 魔法なし/None | 賢さ/Wisdom | - |
| [ハイ=メイジ](Class-high-mage)<br>High-Mage | -4 | +4 | +0 | +0 | -2 | +1 | 0 | 30 | 25 | 仙術/Sorcery | 知能/Intelligence | 生命/Life, 仙術/Sorcery, 自然/Nature, カオス/Chaos, 暗黒/Death, トランプ/Trump, 秘術/Arcane, 匠/Craft, 悪魔/Daemon, 破邪/Crusade, 呪術/Hex |
| [観光客](Class-tourist)<br>Tourist | -1 | -1 | -1 | -1 | -1 | -1 | 0 | -30 | 40 | 仙術/Sorcery | 知能/Intelligence | 秘術/Arcane |
| [ものまね師](Class-imitator)<br>Imitator | +0 | +1 | -1 | +2 | +0 | +1 | 5 | 10 | 20 | 魔法なし/None | 腕力/Strength | - |
| [魔獣使い](Class-beastmaster)<br>BeastMaster | +1 | -1 | -1 | +1 | +0 | +2 | 3 | 20 | 10 | 仙術/Sorcery | 魅力/Charisma | トランプ/Trump |
| [スペルマスター](Class-sorcerer)<br>Sorcerer | -5 | +6 | -2 | +2 | +0 | -2 | 4 | 60 | 25 | 仙術/Sorcery | 知能/Intelligence | 生命/Life, 仙術/Sorcery, 自然/Nature, カオス/Chaos, 暗黒/Death, トランプ/Trump, 秘術/Arcane, 匠/Craft, 悪魔/Daemon, 破邪/Crusade |
| [アーチャー](Class-archer)<br>Archer | +2 | -1 | -1 | +2 | +1 | +0 | 6 | 10 | 40 | 魔法なし/None | 腕力/Strength | - |
| [魔道具術師](Class-magic-eater)<br>Magic-Eater | -1 | +2 | +1 | +2 | -2 | +1 | 3 | 30 | 30 | 魔法なし/None | 知能/Intelligence | - |
| [吟遊詩人](Class-bard)<br>Bard | -2 | +1 | +2 | -1 | -2 | +4 | 2 | 40 | 25 | 歌/Music | 魅力/Charisma | - |
| [赤魔道師](Class-red-mage)<br>Red-Mage | +2 | +2 | -1 | +1 | +0 | -1 | 4 | 40 | 40 | 仙術/Sorcery | 知能/Intelligence | 生命/Life, 仙術/Sorcery, 自然/Nature, カオス/Chaos, 暗黒/Death, トランプ/Trump, 秘術/Arcane, 匠/Craft, 悪魔/Daemon, 破邪/Crusade |
| [剣術家](Class-samurai)<br>Samurai | +3 | -2 | +1 | +2 | +1 | +0 | 6 | 30 | 40 | 武芸(剣術)/Kendo | 賢さ/Wisdom | - |
| [練気術師](Class-forcetrainer)<br>ForceTrainer | +0 | -1 | +3 | +2 | +1 | +1 | 2 | 35 | 40 | 生命/Life | 賢さ/Wisdom | 生命/Life, 自然/Nature, 暗黒/Death, 匠/Craft, 破邪/Crusade |
| [青魔道師](Class-blue-mage)<br>Blue-Mage | -4 | +4 | -1 | +1 | -2 | -1 | 2 | 30 | 35 | 魔法なし/None | 知能/Intelligence | - |
| [騎兵](Class-cavalry)<br>Cavalry | +2 | -2 | -2 | +2 | +2 | +0 | 5 | 20 | 35 | 魔法なし/None | 腕力/Strength | - |
| [狂戦士](Class-berserker)<br>Berserker | +8 | -20 | -20 | +4 | +4 | -5 | 11 | 60 | 255 | 魔法なし/None | 腕力/Strength | - |
| [鍛冶師](Class-smith)<br>Weaponsmith | +3 | -1 | -1 | +1 | +0 | -1 | 6 | 30 | 40 | 魔法なし/None | 腕力/Strength | - |
| [鏡使い](Class-mirror-master)<br>Mirror-Master | -2 | +3 | +1 | -1 | -2 | +1 | 2 | 30 | 30 | 魔法なし/None | 知能/Intelligence | - |
| [忍者](Class-ninja)<br>Ninja | +0 | -1 | -1 | +3 | +2 | -1 | 2 | 20 | 40 | 魔法なし/None | 器用さ/Dexterity | - |
| [スナイパー](Class-sniper)<br>Sniper | +2 | -1 | -1 | +2 | +1 | +0 | 2 | 20 | 40 | 魔法なし/None | 器用さ/Dexterity | - |
| [元素使い](Class-elementalist)<br>Elementalist | -3 | +1 | +3 | +0 | -1 | +0 | 0 | 30 | 25 | 魔法なし/None | 賢さ/Wisdom | - |
| [踊り子](Class-dancer)<br>Dancer | +0 | -1 | -2 | +2 | -1 | +3 | 6 | 30 | 15 | 魔法なし/None | 魅力/Charisma | - |

## 技能補正

`基礎` は職業の初期技能補正、`成長` はレベル上昇で加算される係数です。打撃・射撃は `player-status.cpp` で `成長 * レベル / 10` として加算されます。

| 職業 / Class | 解除 / Disarm 基礎 | 魔道具 / Device 基礎 | 魔防 / Save 基礎 | 隠密 / Stealth 基礎 | 探索 / Search 基礎 | 知覚 / Perception 基礎 | 打撃 / Melee 基礎 | 射撃 / Shooting 基礎 | 解除 / Disarm 成長 | 魔道具 / Device 成長 | 魔防 / Save 成長 | 隠密 / Stealth 成長 | 探索 / Search 成長 | 知覚 / Perception 成長 | 打撃 / Melee 成長 | 射撃 / Shooting 成長 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 戦士<br>Warrior | +25 | +18 | +31 | +1 | +14 | +2 | +70 | +55 | +12 | +7 | +10 | +0 | +0 | +0 | +30 | +30 |
| メイジ<br>Mage | +30 | +40 | +38 | +3 | +16 | +20 | +34 | +20 | +7 | +15 | +11 | +0 | +0 | +0 | +6 | +7 |
| プリースト<br>Priest | +25 | +35 | +40 | +2 | +16 | +8 | +48 | +35 | +7 | +11 | +12 | +0 | +0 | +0 | +13 | +11 |
| 盗賊<br>Rogue | +45 | +37 | +36 | +5 | +32 | +24 | +60 | +66 | +15 | +12 | +10 | +0 | +0 | +0 | +21 | +18 |
| レンジャー<br>Ranger | +30 | +37 | +36 | +3 | +24 | +16 | +56 | +72 | +8 | +11 | +10 | +0 | +0 | +0 | +18 | +28 |
| パラディン<br>Paladin | +20 | +24 | +34 | +1 | +12 | +2 | +68 | +40 | +7 | +10 | +11 | +0 | +0 | +0 | +21 | +18 |
| 魔法戦士<br>Warrior-Mage | +30 | +35 | +36 | +2 | +18 | +16 | +50 | +25 | +7 | +10 | +10 | +0 | +0 | +0 | +15 | +11 |
| 混沌の戦士<br>Chaos-Warrior | +20 | +25 | +34 | +1 | +14 | +12 | +65 | +40 | +7 | +11 | +10 | +0 | +0 | +0 | +20 | +17 |
| 修行僧<br>Monk | +45 | +34 | +36 | +5 | +32 | +24 | +64 | +60 | +15 | +11 | +10 | +0 | +0 | +0 | +18 | +18 |
| 超能力者<br>Mindcrafter | +30 | +33 | +38 | +3 | +22 | +16 | +50 | +40 | +10 | +11 | +10 | +0 | +0 | +0 | +14 | +18 |
| ハイ=メイジ<br>High-Mage | +30 | +40 | +38 | +3 | +16 | +20 | +34 | +20 | +7 | +15 | +11 | +0 | +0 | +0 | +6 | +7 |
| 観光客<br>Tourist | +15 | +18 | +28 | +1 | +12 | +2 | +40 | +20 | +5 | +7 | +9 | +0 | +0 | +0 | +11 | +11 |
| ものまね師<br>Imitator | +25 | +30 | +36 | +2 | +18 | +16 | +60 | +50 | +7 | +10 | +10 | +0 | +0 | +0 | +18 | +20 |
| 魔獣使い<br>BeastMaster | +20 | +25 | +32 | +2 | +18 | +16 | +52 | +63 | +7 | +10 | +10 | +0 | +0 | +0 | +14 | +25 |
| スペルマスター<br>Sorcerer | +30 | +48 | +75 | +2 | +12 | +22 | +0 | +0 | +7 | +18 | +13 | +0 | +0 | +0 | +0 | +0 |
| アーチャー<br>Archer | +38 | +24 | +35 | +4 | +24 | +16 | +56 | +82 | +12 | +10 | +10 | +0 | +0 | +0 | +18 | +36 |
| 魔道具術師<br>Magic-Eater | +25 | +42 | +36 | +2 | +20 | +16 | +48 | +35 | +7 | +16 | +10 | +0 | +0 | +0 | +13 | +11 |
| 吟遊詩人<br>Bard | +20 | +33 | +34 | -5 | +16 | +20 | +34 | +20 | +8 | +13 | +11 | +0 | +0 | +0 | +10 | +8 |
| 赤魔道師<br>Red-Mage | +20 | +34 | +34 | +1 | +16 | +10 | +56 | +25 | +7 | +11 | +11 | +0 | +0 | +0 | +18 | +11 |
| 剣術家<br>Samurai | +25 | +18 | +32 | +2 | +16 | +6 | +70 | +40 | +12 | +7 | +10 | +0 | +0 | +0 | +23 | +18 |
| 練気術師<br>ForceTrainer | +30 | +34 | +38 | +4 | +32 | +24 | +50 | +40 | +10 | +11 | +11 | +0 | +0 | +0 | +14 | +15 |
| 青魔道師<br>Blue-Mage | +30 | +40 | +36 | +3 | +20 | +16 | +40 | +25 | +7 | +16 | +11 | +0 | +0 | +0 | +6 | +7 |
| 騎兵<br>Cavalry | +20 | +18 | +32 | +1 | +16 | +10 | +60 | +66 | +10 | +7 | +10 | +0 | +0 | +0 | +22 | +26 |
| 狂戦士<br>Berserker | -100 | -1000 | -200 | -100 | -100 | -100 | +120 | -2000 | +0 | +0 | +0 | +0 | +0 | +0 | +50 | +0 |
| 鍛冶師<br>Weaponsmith | +30 | +28 | +28 | +1 | +20 | +10 | +60 | +45 | +10 | +10 | +10 | +0 | +0 | +0 | +21 | +15 |
| 鏡使い<br>Mirror-Master | +30 | +33 | +40 | +3 | +14 | +16 | +34 | +30 | +10 | +11 | +12 | +0 | +0 | +0 | +6 | +10 |
| 忍者<br>Ninja | +45 | +24 | +36 | +8 | +48 | +32 | +70 | +66 | +15 | +10 | +10 | +0 | +0 | +0 | +25 | +18 |
| スナイパー<br>Sniper | +25 | +24 | +28 | +5 | +32 | +18 | +56 | +72 | +12 | +10 | +10 | +0 | +0 | +0 | +18 | +28 |
| 元素使い<br>Elementalist | +30 | +40 | +38 | +3 | +16 | +20 | +34 | +20 | +7 | +15 | +11 | +0 | +0 | +0 | +6 | +7 |
| 踊り子<br>Dancer | +35 | +24 | +36 | +0 | +20 | +15 | +60 | +30 | +10 | +10 | +10 | +0 | +0 | +0 | +22 | +12 |

## 関連ページ

- [クラス別魔法](Class-Magic)
- [技能・熟練度](Analysis-Skills)
- [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty)

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player-info/class-info.cpp`, `lib/edit/ClassMagicDefinitions.jsonc`, `src/birth/birth-explanations-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-12-24 04:21 UTC · hengband `6eb7c9624b` · `tools/generate-wiki.mjs`
