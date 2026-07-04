# 抹殺 / AttributeType::GENOCIDE

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 105 |
| enum | `AttributeType::GENOCIDE` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | `effect_monster_genocide()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | 既定色 |

## 概要

抹殺（GENOCIDE）は、対象モンスターを**ダメージを与えずに盤面から消し去る（除去する）**効果です。単体を対象とし、抹殺魔法の杖（SV_WAND_GENOCIDE）などから発動されます。

除去に成功したモンスターは戦闘やドロップを介さず即座に floor から取り除かれます。抹殺がプレイヤーの魔法によるものの場合、術者自身も精神的疲労として HP を消費します。プレイヤー・アイテム・地形には効果がありません。

## モンスターへの効果

処理は `effect_monster_genocide()`（`effect-monster-switcher.cpp`）から `genocide_aux()`（`spells-genocide.cpp`）へ委譲されます。

`genocide_aux()` に渡される引数は次の通りです。

```
power     = 効果の威力(dam)
player_cast = 発動者がプレイヤーか
dam_side  = (モンスターのレベル + 1) / 2   ... 術者への負担ダメージ算出用
spell_name = "モンスター消滅"
```

### 抹殺の可否（除去処理）

以下の順に判定され、いずれかに該当すると「抵抗（resist）」となり除去されません。すべて外れた場合のみ `delete_monster_idx()` で除去されます。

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

抵抗されたとき、プレイヤー発動の場合は以下が起こります。

- 見えていれば `%s^には効果がなかった。` を表示。
- 眠っていれば目を覚まし、見えていれば `%s^が目を覚ました。` を表示。
- 友好的（非ペット）なら敵対化し、見えていれば `%sは怒った！` を表示。
- `one_in_(13)` の確率で以後の抹殺を無効化する NOGENO フラグが付与される。

除去に成功すると `effect_monster_genocide()` 側で次を実行します。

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
