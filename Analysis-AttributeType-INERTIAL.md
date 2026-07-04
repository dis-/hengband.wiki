# 遅鈍 / AttributeType::INERTIAL

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 24 |
| enum | `AttributeType::INERTIAL` |
| 分類 | ダメージ / Damage |
| プレイヤー処理 | `effect_player_inertial()` |
| モンスター処理 | `effect_monster_inertial()` |
| 地形処理 | - |
| アイテム処理 | - |
| 描画色 | `0x09` |

## 概要

遅鈍（INERTIAL）属性は、慣性（減速）のエネルギーによる打撃を与える属性である。命中したモンスターやプレイヤーを減速（slow）させる副次効果を持つ。

## モンスターへの効果

`effect_monster_inertial` により処理される。強力なモンスターは耐性を示し、通常のモンスターは減速する。

- 遅鈍への耐性（RESIST_INERTIA）を持つモンスターは「には耐性がある。」とともにダメージが軽減される。

```
耐性ありのダメージ = ダメージ × 3 ÷ (randint1(6) + 6)
```

- 耐性を持たない場合でも、ユニークモンスター、または以下の条件を満たす高レベルモンスターは効果を受けない（減速しない）。

```
効果無効の条件 = ユニークである
              または モンスターレベル > randint1( max(1, ダメージ - 10) ) + 10
```

- 上記に該当しない通常モンスターは減速する。メッセージは「の動きが遅くなった。」。

```
減速値 = 現在の残り減速量 + 50
```

| 状態 | ダメージ倍率 | 副次効果 |
| --- | --- | --- |
| 遅鈍耐性あり（RESIST_INERTIA） | ×3 ÷ (7〜12) | なし |
| ユニーク／高レベル | ×1 | なし（無効） |
| 上記以外 | ×1 | 減速 |

## プレイヤーへの効果

`effect_player_inertial` により処理される。盲目時のメッセージは「何か遅いもので攻撃された！」。

- ダメージは軽減されない（専用のダメージ倍率計算は存在しない）。
- 多重影でない場合、必ず減速状態になる。

```
減速 = mod_deceleration(randint0(4) + 4)
```

## アイテムへの効果

`affect_item` に遅鈍属性の処理は存在せず、アイテムへの効果はない。

## 地形への効果

`affect_feature` に遅鈍属性の処理は存在せず、地形への効果はない（木の破壊対象にも含まれない）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
