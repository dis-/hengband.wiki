# 器用さ維持（`TR_SUST_DEX`）

[← プレイヤー耐性一覧 / Resistances](Resistances)

## 概要
器用さ維持（TR_SUST_DEX）は、`do_dec_stat(player_ptr, ${stat})` による器用さ低下を防ぐ能力です。`dec_stat(player_ptr, stat, amount, permanent)` を直接呼ぶ処理は、この維持判定を通りません。

## 効果
`${func}(player_ptr)` は `common_cause_flags(player_ptr, ${flag})` を返し、`player_ptr->ult_res` があれば `FLAG_CAUSE_MAGIC_TIME_EFFECT` も追加します。

```cpp
BIT_FLAGS result = common_cause_flags(player_ptr, ${flag});
if (player_ptr->ult_res) {
    result |= FLAG_CAUSE_MAGIC_TIME_EFFECT;
}
return result;
```

`do_dec_stat` は能力値ごとに対応する維持を確認し、維持が有効なら通常は `dec_stat` を呼ばずに終了します。

| 条件 | 処理 |
|---|---|
| `${func}(player_ptr)` が真、かつ `(!ironman_nightmare || randint0(13))` が真 | 「一瞬低下したが元に戻った」メッセージを出し、`return true`。能力値は低下しない |
| 上記条件を満たさない | `dec_stat(player_ptr, ${stat}, 10, (ironman_nightmare && !randint0(13)))` を実行 |

## 一時耐性・補足
`ironman_nightmare` 中は `randint0(13)` が 0 の場合だけ維持をすり抜け、`permanent` 引数を真にして `dec_stat` されます。`dec_stat` 側の現在値低下は、18 以下では `amount > 90`、`amount > 50`、`amount > 20` の各条件で追加減少した後さらに 1 減少し、18 超では乱数を含む `loss` を引きます。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/player/player-damage.cpp`, `src/player/player-status-resist.cpp`, `src/player/player-status-flags.cpp` ほか）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
