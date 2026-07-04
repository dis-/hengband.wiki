# 元素抹殺 / AttributeType::E_GENOCIDE

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 117 |
| enum | `AttributeType::E_GENOCIDE` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_elemental_genocide()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

元素抹殺（E_GENOCIDE）は、元素使い（エレメンタリスト）の元素領域に対応した属性で対象モンスターを抹殺する効果です。**ダメージを与えず盤面から除去する**点は通常の抹殺と同じですが、まず術者の元素領域に応じた属性がそのモンスターに有効かどうかを判定し、有効な場合のみ抹殺処理へ進みます。

プレイヤー・アイテム・地形には効果がありません。

## モンスターへの効果

処理は `effect_monster_elemental_genocide()`（`mind-elementalist.cpp`）で行われます。

対象を包み込む演出として、見えていれば次を表示します。

> `%sが%sを包み込んだ。`（元素名 と モンスター名）

続いて術者の元素領域の第一属性（`get_element_type(player_ptr->element_realm, 0)`）を求め、`is_elemental_genocide_effective()` でそのモンスターに有効かを判定します。

### 元素属性ごとの有効判定

対応する免疫・耐性を持つモンスターには効果がありません。下表以外の属性はすべて効果なし（default で false）となります。

| 属性 | 効果なしとなる条件 |
| --- | --- |
| FIRE（火炎） | 火炎免疫（IMMUNE_FIRE） |
| COLD（冷気） | 冷気免疫（IMMUNE_COLD） |
| ELEC（電撃） | 電撃免疫（IMMUNE_ELEC） |
| ACID（酸） | 酸免疫（IMMUNE_ACID） |
| DARK（暗黒） | 暗黒耐性（RESIST_DARK）または 光に弱い性質が判明済み（r_flags の HURT_LITE） |
| CONFUSION（混乱） | 混乱しない（NO_CONF） |
| SHARDS（破片） | 破片耐性（RESIST_SHARDS） |
| POIS（毒） | 毒免疫（IMMUNE_POISON） |
| 上記以外 | 常に効果なし |

有効でない場合、見えていれば `%sには効果がなかった。`（`%s^ is unaffected.`）を表示して終了します。

### 抹殺処理（除去）

有効な場合、`genocide_aux()`（`spells-genocide.cpp`）へ委譲します。引数は通常の抹殺と同様です。

```
power     = 効果の威力(dam)
player_cast = 発動者がプレイヤーか
dam_side  = (モンスターのレベル + 1) / 2   ... 術者への負担ダメージ算出用
spell_name = "モンスター消滅"
```

`genocide_aux()` 内の抵抗判定（除去可否）は通常の抹殺と共通です。

| 判定順 | 条件 | 結果 |
| --- | --- | --- |
| 1 | ペットであり、かつプレイヤーの発動でない | 効果なし（そのまま終了） |
| 2 | ユニーク、または QUESTOR（クエスト対象） | 抵抗（除去されない） |
| 3 | 即死無効（NO_INSTANTLY_DEATH）を持つ | 抵抗（除去されない） |
| 4 | 騎乗中のモンスター | 抵抗（除去されない） |
| 5 | 特別なフロア（`floor.is_special()`）にいる | 抵抗（除去されない） |
| 6 | プレイヤー発動、かつ `モンスターのレベル > randint0(power)` | 抵抗（除去されない） |
| 7 | プレイヤー発動、かつ抹殺無効フラグ NOGENO を持つ | 抵抗（除去されない） |
| いずれも該当せず | — | 除去される |

抵抗時の挙動（目覚め・敵対化・NOGENO 付与）も通常の抹殺と共通です。除去に成功すると `effect_monster_elemental_genocide()` 側で以下を実行します。

- 見えていれば `%sは消滅した！`（`%s^ disappeared!`）を表示。
- 徳（Virtue::VITALITY）を -1。

### 術者への負担（HPコスト）

プレイヤーの魔法による発動の場合、抵抗の成否にかかわらず術者が精神的疲労ダメージを受けます。

```
術者への負担ダメージ = randint1(dam_side)
                     = randint1((モンスターのレベル + 1) / 2)
```

ダメージ種別は `DAMAGE_GENO`、理由文言は `%s^の呪文を唱えた疲労`（`the strain of casting %s^`）です。

## プレイヤーへの効果

プレイヤーへの効果はありません（`effect-player-switcher.cpp` に該当 case なし）。なお術者への HP 負担は上記のモンスター抹殺処理の一部として発生します。

## アイテムへの効果

アイテムへの効果はありません（`effect-item.cpp` に該当処理なし）。

## 地形への効果

地形への効果はありません（`effect-feature.cpp` に該当処理なし）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
