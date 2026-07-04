# 死者復活 / AttributeType::ANIM_DEAD

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 100 |
| enum | `AttributeType::ANIM_DEAD` |
| 分類 | モンスター制御 / Monster utility |
| プレイヤー処理 | 未処理（defaultでダメージ0） |
| モンスター処理 | 未処理（defaultでスキップ/ダメージ0） |
| 地形処理 | - |
| アイテム処理 | `effect-item.cpp` で参照 |
| 描画色 | 既定色 |

## 概要

死者復活（ANIM_DEAD）は、床に落ちている死体・骨といったモンスターの残骸（`MONSTER_REMAINS`）を、その種族のモンスターとして蘇生させる属性である。生きているモンスターやプレイヤー、地形には効果が無く、専らアイテム（残骸）に作用する。

## モンスターへの効果

`switch_effects_monster`（`effect-monster-switcher.cpp`）に ANIM_DEAD のケースは無く、default に落ちて `skipped = true`・ダメージ0となる。生きているモンスターへの効果は無い。

## プレイヤーへの効果

`effect-player-switcher.cpp` に ANIM_DEAD のケースは無く、default に落ちてダメージ0となる。プレイヤーへの効果は無い。

## アイテムへの効果

`effect-item.cpp` の `ANIM_DEAD` ケースで処理される。対象アイテムのタイプが残骸（`ItemKindType::MONSTER_REMAINS`）でなければ何もしない。

蘇生させるモンスターの陣営（`mode`）は、術者がプレイヤー、または術者がペットの場合に強制的に味方（`PM_FORCE_PET`）となる。

残骸の個数（`item.number`）分、以下の判定を繰り返す。

| 残骸の種類（sval） | 灰になる確率 |
| --- | --- |
| 死体（`SV_CORPSE`） | `randint1(100) > 80`（およそ20%） |
| 骨（`SV_SKELETON`） | `randint1(100) > 60`（およそ40%） |

灰になる判定に該当しなかった場合、`summon_named_creature` によりその残骸の種族（`monrace.idx`）を召喚する。

メッセージ（`note_kill`）:

```
生き返った時: 生き返った。
灰になった時: 灰になった。
```

処理後、残骸アイテムは削除される（`do_kill = true`）。固定・ランダムアーティファクトや無視設定のアイテムは影響を受けず、その場合は「%sは影響を受けない！」と表示される。

## 地形への効果

`effect-feature.cpp` に ANIM_DEAD のケースは無い。地形への効果は無い。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
