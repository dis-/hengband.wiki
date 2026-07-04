# 破片耐性（`TR_RES_SHARDS`）

[← プレイヤー耐性一覧 / Resistances](Resistances)

## 概要

破片耐性は `TR_RES_SHARDS` に対応する高級耐性で、`has_resist_shard()` が真になると破片属性ダメージを軽減する。

破片属性を受けたときの副次効果として、耐性がない場合は受けた破片ダメージ量ぶんの切り傷が入る。耐性がある場合、この切り傷付与は発生しない。

## 効果

### 破片属性ダメージ

`calc_shards_damage_rate()` では、破片耐性がある場合だけ倍率が変わる。

```cpp
per = 100;
if (has_resist_shard(player_ptr)) {
    per *= 600;
    per /= randrate(4, 7, mode);
}
```

`CALC_RAND` では `randrate(4, 7)` は `(1d4 + 7) * 100` なので、実戦時の倍率は次の範囲になる。

```text
damage_rate = 600 / (1d4 + 7)
実効倍率 = 54% から 75%
```

| 条件 | ダメージ倍率 |
|---|---:|
| 破片耐性なし | 100% |
| 破片耐性あり | `600 / (1d4 + 7)`% |

### 切り傷

破片属性の副次効果は、耐性がない場合だけ発生する。

```cpp
if (!has_resist_shard(player_ptr) && !check_multishadow(player_ptr)) {
    BadStatusSetter(player_ptr).mod_cut(ep_ptr->dam);
}
```

| 条件 | 切り傷 |
|---|---|
| 破片耐性なし、かつ分身回避なし | `ep_ptr->dam` ぶん加算 |
| 破片耐性あり | 付与されない |

### ロケット属性への影響

ロケット属性のダメージ計算でも破片耐性が参照される。

```cpp
if (has_resist_shard(player_ptr)) {
    per /= 2;
}
```

| 条件 | ロケット属性ダメージ倍率 |
|---|---:|
| 破片耐性なし | 100% |
| 破片耐性あり | 50% |

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player/player-damage.cpp`, `src/player/player-status-resist.cpp`, `src/player/player-status-flags.cpp` ほか）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:52 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
