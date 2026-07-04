## 概要

クローン・モンスター（OLD_CLONE）は、対象のモンスターを分裂させて増殖させる属性である。対象のHPを最大値まで回復させたうえで分裂を試みる。ダメージは常に0。

## モンスターへの効果

`effect_monster_old_clone`（`effect-monster-oldies.cpp`）で処理される。以下のいずれかに該当すると効果が無い。

| 効果が無い条件 |
| --- |
| 闘技場内（`inside_arena`） |
| 対象がペット |
| ユニークモンスター（`MonsterKindType::UNIQUE`） |
| クエスト出現モンスター（`MonsterMiscType::QUESTOR`） |
| ナズグル / 唯一無二 / ぶんぶんストライカー（`NAZGUL` / `ONLY_ONE` / `BUNBUN_STRIKER`） |

効果が無い場合のメッセージ:

```
には効果がなかった。
```

上記に該当しなければ、対象のHPを最大HP（`maxhp`）まで回復させたうえで `multiply_monster` により分裂を試みる。分裂に成功した場合のメッセージ:

```
が分裂した！
```

ダメージは常に0。なお `exe_affect_monster_by_effect`（`effect-monster.cpp`）では OLD_CLONE は完全耐性（RESIST_ALL）を貫通する特例属性に含まれる。

## プレイヤーへの効果

`effect-player-switcher.cpp` に OLD_CLONE のケースは無く、default に落ちてダメージ0となる。プレイヤーへの効果は無い。

## アイテムへの効果

`effect-item.cpp` に OLD_CLONE のケースは無い。アイテムへの効果は無い。

## 地形への効果

`effect-feature.cpp` に OLD_CLONE のケースは無い。地形への効果は無い。
