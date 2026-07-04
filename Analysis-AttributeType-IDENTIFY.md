# 鑑定 / AttributeType::IDENTIFY

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 102 |
| enum | `AttributeType::IDENTIFY` |
| 分類 | その他 / Other |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | 未処理（defaultでスキップ/ダメージ0） |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | `0x01` |

## 概要

鑑定（`AttributeType::IDENTIFY`、`GF_IDENTIFY`）は、効果が及んだマス上のアイテムを鑑定する属性である。ダメージや状態異常は持たず、対象アイテムの情報を確定させることだけを目的とする。

## モンスターへの効果

`switch_effects_monster()`（`src/effect/effect-monster-switcher.cpp`）に IDENTIFY の専用分岐は無く、`default` に落ちる。`default` では `skipped = true`、`dam = 0` とされ、モンスターには何の効果も及ばない。

## プレイヤーへの効果

`switch_effects_player()`（`src/effect/effect-player-switcher.cpp`）に IDENTIFY の分岐は無く、`default` に落ちて `dam = 0` となり、プレイヤーには何の効果も無い。

## アイテムへの効果

`affect_item()`（`src/effect/effect-item.cpp`）で IDENTIFY は対象アイテムを鑑定する。

```cpp
case AttributeType::IDENTIFY:
    identify_item(player_ptr, &item);
    autopick_alter_item(player_ptr, (-this_o_idx), false);
    break;
```

`identify_item()` でアイテムを鑑定し、続く `autopick_alter_item()` で自動拾い設定に基づく処理を行う（第3引数 `false` のため破壊・放置はしない）。アイテムの破壊（`do_kill`）は発生しない。

## 地形への効果

`affect_feature()`（`src/effect/effect-feature.cpp`）では、IDENTIFY は効果を無視する属性群（`break` のみ）に含まれ、地形には一切影響しない。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
