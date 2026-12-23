# 職業魔法の得意さの段階（仮仕様）

[← 解析 / Analysis](Analysis)

> ⚠️ **仮仕様（検討中）**。本家への提案前の設計案で、数値も含めて変わる可能性があります。
>
> **追記（2026 年 11 月）**: この案は本家の `develop` にマージされました。入った内容は [職業魔法の習得レベル・消費MP・難易度（得意さの段階）](Analysis-ClassMagicDerivation) にまとめています。このページは検討時の記録として残します。

## 目的

現行の `lib/edit/ClassMagicDefinitions.jsonc` は、職業×領域×魔法ごとに習得レベル・消費MP・難易度・初回経験値倍率の 4 値を
手で書いています（14 職業 × 最大 10 領域 × 32 魔法 = 2,784 行、約 11,000 個の数値）。魔法を 1 つ追加・調整するたびに
全職業分を直す必要があります。

これを次の 2 つに分け、職業別の値はゲームの読み込み時に計算します。

- **魔法の基準表**: `SpellDefinitions.jsonc` の各魔法に基準値 4 つ（習得レベル・消費MP・難易度・初回経験値倍率）を持たせる。
  値はメイジの現行値。歌・武芸・呪術（現在はソースに固定の `technic_info`）も同じ形で基準表に移す。
- **得意さの段階**: 職業×領域に「得意さの段階」を整数で 1 つ書く。0 がメイジ相当、**正が得意、負が不得意**。
  段階から値を導く式は 1 つで、傾き 3 つだけを持つ（段階ごとの表は持たない）。意図のある例外は、習得不可の指定と、魔法ごとの段階で書く。

## データ形式

`ClassMagicDefinitions.jsonc` は、ルートの傾き（`aptitude_steps`）と、職業ごとの領域の要素（段階と例外）になります。
職業単位の項目（`spell_type`、`magic_status`、`first_spell_level` など）は変わりません。

```jsonc
{
  "version": 2.0,
  // 段階 1 つあたりの動き
  "aptitude_steps": { "learn_level_percent": 30, "mana_cost_percent": 15, "difficulty": 3 },
  "classes": [
    {
      "name": "PRIEST",
      "spell_type": "LIFE",
      // ... 職業単位の項目は今のまま ...
      "realms": [
        { "name": "LIFE", "aptitude": 2, "aptitude_as_second": 1 },   // 第一領域なら +2、第二領域なら +1
        { "name": "SORCERY", "aptitude": -1 },
        { "name": "CRUSADE", "aptitude": 1, "aptitude_as_second": 0 },
        // ...
      ],
    },
    {
      "name": "RED_MAGE",
      // ...
      "realms": [
        { "name": "LIFE", "aptitude": -2, "max_book": 2 },              // 2 冊目まで
        { "name": "ARCANE", "aptitude": -1 },
        // ...
      ],
    },
    {
      "name": "TOURIST",
      // ...
      "realms": [
        {
          "name": "ARCANE",
          "aptitude": -1,
          "unlearnable": ["Zap", "Cure_Light_Wounds" /* ... */],        // 習得不可の魔法
          "overrides": [{ "spell_tag": "Identify", "aptitude": 3 }],    // この魔法だけ別の段階
        },
      ],
    },
  ],
}
```

| 項目 | 意味 | 省略時 |
|---|---|---|
| `aptitude` | 得意さの段階（整数。正が得意、負が不得意） | 0 |
| `aptitude_as_second` | その領域を第二領域として選んだときの段階（第一にも第二にも選べる職業だけ） | `aptitude` と同じ |
| `max_book` | 習得できる巻数（1〜4） | 4 |
| `unlearnable` | 習得不可の魔法の一覧 | なし |
| `overrides` | 魔法ごとの段階（`spell_tag` と `aptitude`） | なし |

`SpellDefinitions.jsonc` の各魔法には、基準値の 4 項目（`learn_level` / `mana_cost` / `difficulty` / `first_cast_exp_rate`）を足します。

## 導出の式

整数演算です。L・M・D は `aptitude_steps` の 3 つ、a はその魔法に使う段階（魔法ごとの段階があればそれ、無ければ領域の段階）。

```
book = spell_id / 8 + 1

book > max_book、または unlearnable にある → 習得不可（99 / 0 / 0 / 0）
それ以外:
  動き        = 四捨五入(基準 × (50 − 基準) × L × a / 5000)      // 基準は基準表の learn_level。符号つき（0 から遠い側へ丸める）
  learn_level = clamp(基準 − 動き, 1, 50)
  mana_cost   = max(1, 四捨五入(基準 × (100 − M × a) / 100))
  difficulty  = clamp(基準 − D × a, 0, 100)
  first_cast_exp_rate = 基準のまま
```

- 習得レベルは「基準 × (50 − 基準)/50 × (30 × 段階)%」だけ動きます。基準が 25 のとき最も大きく動き、1 や 50 に近いほど小さくなります。
  このため、不得意な職業でも高位の魔法がレベル 50 に張り付きにくく、巻ごとの倍率のような特例が要りません。
- 第二領域用の表では、`aptitude` の代わりに `aptitude_as_second` を使います。読み込み時に第一用・第二用の 2 表を作り、引くときに位置で選びます。
- 魔法ごとの段階は、第一用・第二用の両方の表に効きます。

## 段階ごとの早見表

| 段階 | −3 | −2 | −1 | 0 | +1 | +2 | +3 |
|---|---|---|---|---|---|---|---|
| 消費MP | ×145% | ×130% | ×115% | ×100% | ×85% | ×70% | ×55% |
| 難易度 | +9 | +6 | +3 | 0 | -3 | -6 | -9 |

習得レベル（左端が基準のレベル）:

| 基準 Lv | −3 | −2 | −1 | 0 | +1 | +2 | +3 |
|---|---|---|---|---|---|---|---|
| 1 | 2 | 2 | 1 | 1 | 1 | 1 | 1 |
| 2 | 4 | 3 | 3 | 2 | 1 | 1 | 1 |
| 3 | 6 | 5 | 4 | 3 | 2 | 1 | 1 |
| 5 | 9 | 8 | 6 | 5 | 4 | 2 | 1 |
| 7 | 12 | 11 | 9 | 7 | 5 | 3 | 2 |
| 10 | 17 | 15 | 12 | 10 | 8 | 5 | 3 |
| 12 | 20 | 17 | 15 | 12 | 9 | 7 | 4 |
| 15 | 24 | 21 | 18 | 15 | 12 | 9 | 6 |
| 20 | 31 | 27 | 24 | 20 | 16 | 13 | 9 |
| 25 | 36 | 33 | 29 | 25 | 21 | 17 | 14 |
| 30 | 41 | 37 | 34 | 30 | 26 | 23 | 19 |
| 35 | 44 | 41 | 38 | 35 | 32 | 29 | 26 |
| 40 | 47 | 45 | 42 | 40 | 38 | 35 | 33 |
| 45 | 49 | 48 | 46 | 45 | 44 | 42 | 41 |
| 48 | 50 | 49 | 49 | 48 | 47 | 47 | 46 |
| 50 | 50 | 50 | 50 | 50 | 50 | 50 | 50 |

## 職業×領域の段階（初期値）と現行値との違い

職業名から、その職業の全魔法の一覧（旧 → 新）に移動できます。

| 職業 | 領域 | 段階 | 魔法ごとの段階 | 変わる行（32 魔法中） | 大きな変化 |
|---|---|---|---|---|---|
| [メイジ](Analysis-ClassMagicAptitude-Mage) | 生命 | 0 | — | 0 | 0 |
|  | 仙術 | 0 | — | 0 | 0 |
|  | 自然 | 0 | — | 0 | 0 |
|  | カオス | 0 | — | 0 | 0 |
|  | 暗黒 | 0 | — | 0 | 0 |
|  | トランプ | 0 | — | 0 | 0 |
|  | 秘術 | 0 | — | 0 | 0 |
|  | 匠 | 0 | — | 0 | 0 |
|  | 悪魔 | 0 | — | 0 | 0 |
|  | 破邪 | 0 | — | 0 | 0 |
| [プリースト](Analysis-ClassMagicAptitude-Priest) | 生命（第一領域） | +2 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">26</b> |
|  | 生命（第二領域） | +1 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">31</b> |
|  | 仙術 | -1 | — | 32 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">9</b> |
|  | 自然 | -1 | — | 32 | 7 |
|  | カオス | -1 | — | 32 | 7 |
|  | 暗黒（第一領域） | +1 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">29</b> |
|  | 暗黒（第二領域） | 0 | — | 30 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">18</b> |
|  | トランプ | -1 | — | 32 | 3 |
|  | 秘術 | -1 | — | 32 | 1 |
|  | 匠 | -1 | — | 32 | 6 |
|  | 悪魔（第一領域） | +1 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">27</b> |
|  | 悪魔（第二領域） | 0 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">16</b> |
|  | 破邪（第一領域） | +1 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">17</b> |
|  | 破邪（第二領域） | 0 | — | 26 | 6 |
| [盗賊](Analysis-ClassMagicAptitude-Rogue) | 仙術 | -2 | — | 31 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">26</b> |
|  | 暗黒 | -2 | — | 26 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">23</b> |
|  | トランプ | -2 | — | 29 | 6 |
|  | 秘術 | 0 | — | 16 | 6 |
|  | 匠 | -2 | — | 29 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">24</b> |
| [レンジャー](Analysis-ClassMagicAptitude-Ranger) | 仙術 | -3 | — | 30 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">19</b> |
|  | 自然 | -1 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">18</b> |
|  | カオス | -3 | — | 28 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">20</b> |
|  | 暗黒 | -3 | — | 26 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">22</b> |
|  | トランプ | -3 | — | 27 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">16</b> |
|  | 秘術 | 0 | — | 31 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">25</b> |
|  | 悪魔 | -3 | — | 26 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">12</b> |
| [パラディン](Analysis-ClassMagicAptitude-Paladin) | 暗黒 | -1 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">23</b> |
|  | 破邪 | -1 | 1 魔法は +2 | 32 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">8</b> |
| [魔法戦士](Analysis-ClassMagicAptitude-WarriorMage) | 生命 | -1 | — | 32 | 6 |
|  | 仙術 | -1 | — | 32 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">8</b> |
|  | 自然 | -1 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">16</b> |
|  | カオス | -1 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">21</b> |
|  | 暗黒 | -1 | — | 32 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">12</b> |
|  | トランプ | -1 | — | 32 | 6 |
|  | 秘術 | 0 | — | 32 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">10</b> |
|  | 匠 | -1 | — | 32 | 5 |
|  | 悪魔 | -1 | — | 32 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">15</b> |
|  | 破邪 | -1 | — | 32 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">14</b> |
| [混沌の戦士](Analysis-ClassMagicAptitude-ChaosWarrior) | カオス | 0 | — | 27 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">16</b> |
|  | 悪魔 | 0 | — | 31 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">17</b> |
| [修行僧](Analysis-ClassMagicAptitude-Monk) | 生命 | 0 | — | 28 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">10</b> |
|  | 自然 | -2 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">19</b> |
|  | 暗黒 | -2 | — | 32 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">10</b> |
|  | 匠 | -2 | — | 32 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">15</b> |
| [ハイ=メイジ](Analysis-ClassMagicAptitude-HighMage) | 生命 | +2 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">19</b> |
|  | 仙術 | +2 | — | 32 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">13</b> |
|  | 自然 | +2 | — | 32 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">15</b> |
|  | カオス | +2 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">18</b> |
|  | 暗黒 | +2 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">18</b> |
|  | トランプ | +2 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">17</b> |
|  | 秘術 | +2 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">20</b> |
|  | 匠 | +2 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">17</b> |
|  | 悪魔 | +2 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">19</b> |
|  | 破邪 | +2 | — | 32 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">10</b> |
|  | 呪術 | 0 | — | 0 | 0 |
| [観光客](Analysis-ClassMagicAptitude-Tourist) | 秘術 | -1 | 1 魔法は +3 | 24 | 2 |
| [魔獣使い](Analysis-ClassMagicAptitude-Beastmaster) | トランプ | -2 | 14 魔法は 0 | 25 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">17</b> |
| [スペルマスター](Analysis-ClassMagicAptitude-Sorcerer) | 生命 | 0 | — | 0 | 0 |
|  | 仙術 | 0 | — | 0 | 0 |
|  | 自然 | 0 | — | 0 | 0 |
|  | カオス | 0 | — | 0 | 0 |
|  | 暗黒 | 0 | — | 0 | 0 |
|  | トランプ | 0 | — | 0 | 0 |
|  | 秘術 | 0 | — | 0 | 0 |
|  | 匠 | 0 | — | 0 | 0 |
|  | 悪魔 | 0 | — | 0 | 0 |
|  | 破邪 | 0 | — | 2 | 1 |
| [吟遊詩人](Analysis-ClassMagicAptitude-Bard) | 歌 | 0 | — | 0 | 0 |
| [赤魔道師](Analysis-ClassMagicAptitude-RedMage) | 生命 | -2、2 冊目まで | — | 16 | 7 |
|  | 仙術 | -2、2 冊目まで | — | 16 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">16</b> |
|  | 自然 | -2、2 冊目まで | — | 16 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">13</b> |
|  | カオス | -2、2 冊目まで | — | 16 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">13</b> |
|  | 暗黒 | -2、2 冊目まで | — | 16 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">12</b> |
|  | トランプ | -2、2 冊目まで | — | 16 | 4 |
|  | 秘術 | -1 | — | 32 | 3 |
|  | 匠 | -2、2 冊目まで | — | 16 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">15</b> |
|  | 悪魔 | -2、2 冊目まで | — | 16 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">13</b> |
|  | 破邪 | -2、2 冊目まで | — | 16 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">15</b> |
| [剣術家](Analysis-ClassMagicAptitude-Samurai) | 武芸 | 0 | — | 0 | 0 |
| [練気術師](Analysis-ClassMagicAptitude-ForceTrainer) | 生命 | 0 | — | 22 | 6 |
|  | 自然 | -1 | — | 32 | <b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">20</b> |
|  | 暗黒 | -1 | — | 32 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">11</b> |
|  | 匠 | -1 | — | 32 | 7 |
|  | 破邪 | -1 | — | 32 | <b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">9</b> |

- 旧 = 現行の `ClassMagicDefinitions.jsonc`（歌・武芸・呪術は `technic_info`）、新 = 仮仕様の式で導いた値。
- 大きな変化の件数は、32 魔法の半分以上を<b style="background:rgba(210,153,34,.45);padding:0 .3em;border-radius:3px">濃い黄</b>、4 分の 1 以上を<b style="background:rgba(210,153,34,.20);padding:0 .3em;border-radius:3px">薄い黄</b>で示します。
  職業ごとのページでは、基準を超えた値を、強くなる側は<b style="background:rgba(46,160,67,.30);padding:0 .3em;border-radius:3px">緑</b>、弱くなる側は<b style="background:rgba(248,81,73,.30);padding:0 .3em;border-radius:3px">赤</b>で示します。
- 全体では 3,008 行（2,880 行にプリーストの第二領域の 128 行を加えたもの）のうち 2,034 行が変わり、
  大きな変化（習得レベル ±3 以上、消費MP 25% 以上かつ差 3 以上、難易度 ±10 以上のどれか）を含む行は 1,001 です
  （第一領域の表だけなら 930）。
- 基準表はメイジの現行値（歌・武芸・呪術は `technic_info`）なので、メイジの値は変わりません。歌・武芸・呪術は段階 0 で、現行の値のままです。
- スペルマスターは破邪の 2 行だけメイジと違うのを、メイジの値に揃えます。
- 現行の職業別の値は手調整で、どの式でも完全には再現できません。段階は、まず職業×領域ごとに現行値に最も近いものを機械的に選び、
  そこから職業の性格と一貫性で手を入れています（第一領域の表で、習得レベルが現行と一致する行は 10 以下で約 50%、全体で約 40%）。
- 現行より強くなる・弱くなるのを承知で決めた箇所があります。
  - ハイ=メイジ: 全領域で習得が早まり、消費MP が軽くなります。
  - 赤魔道師: 仙術・自然・カオスなどで、2 冊目までの魔法が早く、軽くなります。
  - レンジャーと魔法戦士の秘術: メイジと同じ値になります。
  - 盗賊: 現行は序盤だけ極端に遅い形で、段階では表せません。序盤の習得が早まります。
  - レンジャーのトランプ: 少し弱くなります（第二領域を −3 に揃えるため）。

## 終盤の魔法の比較

カオス「魔力の嵐」、暗黒「地獄の劫火」、悪魔「深淵招来」、破邪「神威」は終盤の性能を決めるので、
レベル 50・能力値最大・熟練度最大の条件で、成功率と消費MP を職業ごとに比べた表を別に用意しています。

- [終盤の 4 魔法: Lv50 時点の成功率と消費MP](Analysis-ClassMagicAptitude-Endgame)

## 移行と互換性

- 基準表はメイジの現行値と `technic_info` から機械的に作ります。意図のある例外
  （観光客の鑑定、パラディンの啓明、魔獣使いのカード類、習得不可の一覧、赤魔道師の巻数）だけデータに残します。
- セーブデータの形式は変わりません（魔法は番号で保存）。ただし習得レベルが変わる魔法では、既存のキャラクターで
  「忘れた／思い出した」の表示が出ることがあります。
- 歌・武芸・呪術の `technic_info` は削除し、読み込み経路を魔法領域と同じにします。
- スポイラー（職業別魔法表）は、位置で値が違う領域（プリーストの生命・暗黒・悪魔・破邪）について、第一領域用と第二領域用の両方を出す形に変わります。
- CI の JSON 検査（スキーマと意味検査）、読み込みのテスト、スポイラー出力による新旧の突き合わせを合わせて更新します。
- 実装は、挙動が変わらないもの（基準表の追加、`technic_info` の移行、位置つきの引き方、巻数の指定）を先に入れ、値が変わる段階への移行を最後の 1 本にします。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/ClassMagicDefinitions.jsonc`, `lib/edit/SpellDefinitions.jsonc`, `src/info-reader/magic-reader.cpp`, `src/spell/technic-info-table.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-12-23 04:13 UTC · hengband `850059b4b6` · `tools/generate-wiki.mjs`
