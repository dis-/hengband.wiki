# モンスター一覧 / Monster List

変愚蛮怒に登場する全モンスター種族(モンスターレース)の定義データです。各エントリはダンジョンやフィールドで生成される1種類のモンスターを表し、表示シンボルと色、加速度・体力(XdYダイス)・視認範囲・防御力・警戒度、出現階層(level)・希少度(rarity)・撃破経験値、近接打撃(手段と属性の組)、種族/耐性/行動を示すフラグ、発動型能力(ブレス・魔法・召喚)、進化先、護衛やドロップするアーティファクトなどを規定します。ユニークモンスター(UNIQUEフラグ)はゲーム内に1体しか存在しない固有の敵で、プレイヤーの深層攻略における主要な壁となります。この表はゲームの戦闘バランスとモンスター図鑑(思い出)の基礎データです。

Definition data for every monster race in Hengband. Each entry describes one kind of monster that can be generated in the dungeon or wilderness, specifying its display symbol and color, its speed, hit-point dice (XdY), vision range, armor class and alertness, the dungeon level and rarity at which it appears, the experience awarded for killing it, its melee blows (a method paired with an effect), its flags (race type, resistances, and behaviors), activated abilities (breaths, spells, summons), evolution target, and any escorts or artifacts it drops. Monsters carrying the UNIQUE flag are one-of-a-kind bosses that exist only once per game and form the major obstacles of a descent. This table is the backbone of the game's combat balance and its monster-recall (lore) system.

全 1418 種。一覧表は主要ステータスのみを表示します。各モンスター名から個別の詳細ページ（全打撃・全フラグ・発動能力・進化・護衛・ドロップ・解説）へリンクします。
1418 entries. The list tables show key stats only — click a monster's name for its full detail page.

### 探す / Find a monster

- 🔤 **[記号から探す / Browse by symbol](Monsters-by-Symbol)** — 表示記号ごとにモンスターを一覧 / group monsters by their on-screen symbol
- 🔎 **[名前で検索（五十音）/ Search by name](Monsters-by-Name)** — 日本語名の読みで五十音順に整列。Ctrl+F で日英どちらも検索可 / gojūon-ordered index, searchable with Ctrl+F in either language
- 🛡️ **[耐性表 / Resistance table](Monster-Resistance)** — 名前・レベルで行、耐性名で列を絞り込み / filter rows and columns independently

### 階層帯別 / By level band

| 階層帯 / Level band | 種数 / Count |
| --- | --- |
| [Lv00-04](Monsters-Lv00-04) | 115 |
| [Lv05-09](Monsters-Lv05-09) | 113 |
| [Lv10-19](Monsters-Lv10-19) | 218 |
| [Lv20-29](Monsters-Lv20-29) | 220 |
| [Lv30-39](Monsters-Lv30-39) | 253 |
| [Lv40-49](Monsters-Lv40-49) | 174 |
| [Lv50-69](Monsters-Lv50-69) | 199 |
| [Lv70-99](Monsters-Lv70-99) | 122 |
| [Lv100up](Monsters-Lv100up) | 4 |
| [ユニーク / Uniques](Monsters-Uniques) | 367 |

---

### 凡例 / Legend

<details>
<summary>シンボル色 / Symbol Color (16)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `Black` | 黒 | Black |
| `White` | 白 | White |
| `Gray` | 灰色 | Gray |
| `Orange` | 橙色 | Orange |
| `Red` | 赤 | Red |
| `Green` | 緑 | Green |
| `Blue` | 青 | Blue |
| `Brown` | 茶色 | Brown |
| `Dark Gray` | 暗い灰色 | Dark Gray |
| `Light Gray` | 明るい灰色 | Light Gray |
| `Violet` | 紫 | Violet |
| `Yellow` | 黄色 | Yellow |
| `Light Red` | 明るい赤 | Light Red |
| `Light Green` | 明るい緑 | Light Green |
| `Light Blue` | 明るい青 | Light Blue |
| `Light Brown` | 明るい茶色 | Light Brown |

</details>

<details>
<summary>性別 / Sex (2)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `MALE` | 男性 | Male |
| `FEMALE` | 女性 | Female |

</details>

<details>
<summary>打撃手段 / Blow Method (23)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `HIT` | 殴る | Hit |
| `TOUCH` | 触る | Touch |
| `PUNCH` | パンチする | Punch |
| `KICK` | 蹴る | Kick |
| `CLAW` | ひっかく | Claw |
| `BITE` | 噛む | Bite |
| `STING` | 刺す | Sting |
| `SLASH` | 斬る | Slash |
| `BUTT` | 角で突く | Butt |
| `CRUSH` | 押し潰す | Crush |
| `ENGULF` | 飲み込む | Engulf |
| `CHARGE` | 請求書をよこす | Charge |
| `CRAWL` | 体の上を這い回る | Crawl |
| `DROOL` | よだれをたらす | Drool |
| `SPIT` | つばを吐く | Spit |
| `EXPLODE` | 爆発する | Explode |
| `GAZE` | にらむ | Gaze |
| `WAIL` | 泣き叫ぶ | Wail |
| `SPORE` | 胞子を飛ばす | Spore |
| `BEG` | 金をせがむ | Beg |
| `INSULT` | 侮辱する | Insult |
| `MOAN` | うめく | Moan |
| `SHOW` | 歌う | Sing/Show |

</details>

<details>
<summary>打撃属性 / Blow Effect (38)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `HURT` | 通常ダメージ | Hurt |
| `POISON` | 毒 | Poison |
| `UN_BONUS` | 劣化(装備) | Disenchant |
| `UN_POWER` | 充填吸収 | Drain Charges |
| `EAT_GOLD` | 金を盗む | Eat Gold |
| `EAT_ITEM` | アイテムを盗む | Eat Item |
| `EAT_FOOD` | 食料を食べる | Eat Food |
| `EAT_LITE` | 光源を吸収 | Eat Light |
| `ACID` | 酸 | Acid |
| `ELEC` | 電撃 | Elec |
| `FIRE` | 火炎 | Fire |
| `COLD` | 冷気 | Cold |
| `BLIND` | 盲目 | Blind |
| `CONFUSE` | 混乱 | Confuse |
| `TERRIFY` | 恐怖 | Terrify |
| `PARALYZE` | 麻痺 | Paralyze |
| `LOSE_STR` | 腕力減少 | Lose STR |
| `LOSE_INT` | 知能減少 | Lose INT |
| `LOSE_WIS` | 賢さ減少 | Lose WIS |
| `LOSE_DEX` | 器用さ減少 | Lose DEX |
| `LOSE_CON` | 耐久減少 | Lose CON |
| `LOSE_CHR` | 魅力減少 | Lose CHR |
| `LOSE_ALL` | 全能力減少 | Lose All Stats |
| `SHATTER` | 地震 | Shatter |
| `EXP_10` | 経験値吸収(小) | Drain Exp 10 |
| `EXP_20` | 経験値吸収 | Drain Exp 20 |
| `EXP_40` | 経験値吸収(大) | Drain Exp 40 |
| `EXP_80` | 経験値吸収(特大) | Drain Exp 80 |
| `DISEASE` | 病気 | Disease |
| `TIME` | 時間逆転 | Time |
| `EXP_VAMP` | 生命力吸収 | Drain Life |
| `DR_MANA` | 魔力吸収 | Drain Mana |
| `SUPERHURT` | 痛恨の一撃 | Super Hurt |
| `INERTIA` | 減速 | Inertia |
| `STUN` | 朦朧 | Stun |
| `HUNGRY` | 空腹化 | Hunger |
| `CHAOS` | カオス | Chaos |
| `FLAVOR` | 演出のみ | Flavor (no damage) |

</details>

<details>
<summary>モンスターフラグ / Monster Flag (48)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `UNIQUE` | ユニーク | Unique |
| `QUESTOR` | クエスト対象 | Questor |
| `HUMAN` | 人間 | Human |
| `ORC` | オーク | Orc |
| `TROLL` | トロル | Troll |
| `GIANT` | 巨人 | Giant |
| `DRAGON` | ドラゴン | Dragon |
| `DEMON` | デーモン | Demon |
| `UNDEAD` | アンデッド | Undead |
| `ANGEL` | 天使 | Angel |
| `AMBERITE` | アンバーの王族 | Amberite |
| `QUANTUM` | 量子生物 | Quantum |
| `ANIMAL` | 自然界の動物 | Animal |
| `EVIL` | 邪悪 | Evil |
| `GOOD` | 善良 | Good |
| `NONLIVING` | 生きていない | Nonliving |
| `RES_ALL` | 全属性耐性 | Resist All |
| `IM_ACID` | 酸免疫 | Immune Acid |
| `IM_ELEC` | 電撃免疫 | Immune Elec |
| `IM_FIRE` | 火炎免疫 | Immune Fire |
| `IM_COLD` | 冷気免疫 | Immune Cold |
| `IM_POIS` | 毒免疫 | Immune Poison |
| `NO_CONF` | 混乱しない | No Confuse |
| `NO_SLEEP` | 眠らない | No Sleep |
| `NO_FEAR` | 恐怖しない | No Fear |
| `NO_STUN` | 朦朧しない | No Stun |
| `MULTIPLY` | 増殖する | Multiply |
| `REGENERATE` | 急速回復 | Regenerate |
| `POWERFUL` | 強力 | Powerful |
| `REFLECTING` | 反射 | Reflecting |
| `INVISIBLE` | 透明 | Invisible |
| `COLD_BLOOD` | 冷血 | Cold Blood |
| `PASS_WALL` | 壁抜け | Pass Wall |
| `KILL_WALL` | 壁破壊 | Kill Wall |
| `CAN_FLY` | 飛行 | Can Fly |
| `CAN_SWIM` | 泳ぐ | Can Swim |
| `AQUATIC` | 水棲 | Aquatic |
| `NEVER_MOVE` | 移動しない | Never Move |
| `OPEN_DOOR` | 扉を開ける | Open Door |
| `BASH_DOOR` | 扉を打ち破る | Bash Door |
| `TAKE_ITEM` | アイテムを拾う | Take Item |
| `SMART` | 賢い | Smart |
| `STUPID` | 愚か | Stupid |
| `FRIENDS` | 群れで出現 | Appears in Groups |
| `ESCORT` | 護衛を伴う | Has Escort |
| `RIDING` | 騎乗可能 | Rideable |
| `ELDRITCH_HORROR` | 狂気を誘う | Sanity-blasting |
| `FORCE_MAXHP` | 最大体力固定 | Force Max HP |

</details>

<details>
<summary>発動型能力 / Activated Ability (50)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `SHRIEK` | 叫ぶ | shriek |
| `ROCKET` | ロケット | rocket |
| `BR_ACID` | 酸のブレス | breathe acid |
| `BR_ELEC` | 電撃のブレス | breathe lightning |
| `BR_FIRE` | 炎のブレス | breathe fire |
| `BR_COLD` | 冷気のブレス | breathe cold |
| `BR_POIS` | 毒のブレス | breathe poison |
| `BR_NETH` | 地獄のブレス | breathe nether |
| `BR_LITE` | 閃光のブレス | breathe light |
| `BR_DARK` | 暗黒のブレス | breathe dark |
| `BR_CONF` | 混乱のブレス | breathe confusion |
| `BR_CHAO` | カオスのブレス | breathe chaos |
| `BR_DISI` | 分解のブレス | breathe disintegration |
| `BR_MANA` | 魔力のブレス | breathe mana |
| `BA_FIRE` | ファイア・ボール | fire ball |
| `BA_COLD` | アイス・ボール | frost ball |
| `BA_MANA` | 魔力の嵐 | mana storm |
| `BA_CHAO` | 純ログルス | raw Logrus |
| `BO_FIRE` | ファイア・ボルト | fire bolt |
| `MISSILE` | マジック・ミサイル | magic missile |
| `CAUSE_1` | 軽傷 | cause light wounds |
| `CAUSE_4` | 秘孔を突く | cause mortal wounds |
| `MIND_BLAST` | 精神攻撃 | mind blast |
| `BRAIN_SMASH` | 脳攻撃 | brain smash |
| `DRAIN_MANA` | 魔力吸収 | drain mana |
| `SCARE` | 恐慌 | scare |
| `BLIND` | 盲目 | blind |
| `CONF` | パニック・モンスター | confuse |
| `SLOW` | スロウ・モンスター | slow |
| `HOLD` | スリープ・モンスター | sleep |
| `HASTE` | スピード | speed |
| `HEAL` | 体力回復 | heal-self |
| `INVULNER` | 無傷の球 | make invulnerable |
| `BLINK` | ショート・テレポート | blink-self |
| `TPORT` | テレポート | teleport-self |
| `TELE_TO` | 引きよせる | teleport to |
| `TELE_AWAY` | テレポート・アウェイ | teleport away |
| `TELE_LEVEL` | テレポート・レベル | teleport level |
| `HAND_DOOM` | 破滅の手 | the Hand of Doom |
| `WORLD` | ザ・ワールド | The world |
| `S_KIN` | 援軍を呼ぶ | summon aid |
| `S_MONSTERS` | 複数のモンスターの召喚 | summon monsters |
| `S_UNDEAD` | アンデッドの召喚 | summon an undead |
| `S_DRAGON` | ドラゴンの召喚 | summon a dragon |
| `S_HI_UNDEAD` | 上級アンデッドの召喚 | summon Greater Undead |
| `S_HI_DRAGON` | 古代ドラゴンの召喚 | summon Ancient Dragon |
| `S_DEMON` | デーモンの召喚 | summon a daemon |
| `S_CYBER` | サイバーデーモンの召喚 | summon Cyberdemons |
| `S_UNIQUE` | ユニークモンスターの召喚 | summon Unique Monsters |
| `S_AMBERITES` | アンバーの王族の召喚 | summon Lords of Amber |

</details>

---

> 🤖 このページは `lib/edit/MonraceDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/MonraceDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-10-19 12:45 UTC · hengband `c125b7fbc1` · `tools/generate-wiki.mjs`
