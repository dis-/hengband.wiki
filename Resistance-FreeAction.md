# 麻痺知らず（`TR_FREE_ACT`）

[← プレイヤー耐性一覧 / Resistances](Resistances)

## 概要

麻痺知らずは `TR_FREE_ACT` に対応する能力で、プレイヤー状態では `player_ptr->free_act = has_free_act(player_ptr)` として保持される。`has_free_act()` は装備・種族・職業・構えの `TR_FREE_ACT` に加え、変異 `PlayerMutationType::MOTION`、一時効果 `ult_res` または `magicdef` を原因として成立する。

主な麻痺付与処理は、付与側で `player_ptr->free_act` または `has_free_act()` を確認してから `BadStatusSetter::mod_paralysis()` / `set_paralysis()` を呼ぶ。`BadStatusSetter::set_paralysis()` 自体には麻痺知らずの判定はなく、渡された値を `0..10000` に丸めて麻痺値として設定する。

## 効果

### 成立条件

| 条件 | 効果 |
|---|---|
| 装備・種族・職業・構えが `TR_FREE_ACT` を持つ | `has_free_act()` が真になる |
| 変異 `PlayerMutationType::MOTION` | `has_free_act()` が真になる |
| `ult_res` または `magicdef` | `has_free_act()` が真になる |

### モンスターの麻痺打撃

`RaceBlowEffectType` の麻痺打撃では、まず麻痺知らずがあるとダメージが軽減される。

```
damage = damage * (randint1(4) + 3) / 8
```

その後の麻痺付与処理 `process_paralyze_attack()` では、`player_ptr->free_act` があれば「効果がなかった」として麻痺値を設定しない。麻痺知らずがない場合は、次の抵抗判定に成功すると麻痺しない。

```
randint0(100 + monrace.level / 2) < player_ptr->skill_sav
```

抵抗にも失敗し、現在麻痺していない場合だけ、麻痺値を設定する。

```
paralysis = 3 + randint1(monap_ptr->rlev)
```

### 付与側で完全に防ぐ処理

| 処理 | 麻痺知らずがある場合 |
|---|---|
| 睡眠属性のプレイヤー効果 `effect_player_old_sleep()` | `mod_paralysis()` を呼ばない |
| 麻痺食料 `SV_FOOD_PARALYSIS` | `mod_paralysis(randint0(10) + 10)` を呼ばない |
| 宝箱の麻痺ガス | `mod_paralysis(10 + randint1(20))` を呼ばない |
| 精神攻撃・霊的効果の麻痺 | `mod_paralysis()` を呼ばない |
| 睡眠の罠 | `mod_paralysis(randint0(10) + 5)` を呼ばない |
| 移動時の罠回避判定 | 睡眠の罠を回避可能扱いにする |

## 補足

ソース上、麻痺知らずは `set_paralysis()` の内部で一律に判定される能力ではない。たとえば扉などでバランスを崩す処理は、`player_ptr->free_act` を確認せずに `mod_paralysis(2 + randint0(2))` を呼ぶ。また、ランダム効果の「彫像になった気分だ！」では、麻痺知らずがあっても別の判定に失敗すると短い麻痺が入る。

```
is_statue |= player_ptr->free_act && (randint1(125) < player_ptr->skill_sav)
turns = player_ptr->free_act ? randint1(3) : randint1(13)
```

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player/player-damage.cpp`, `src/player/player-status-resist.cpp`, `src/player/player-status-flags.cpp` ほか）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
