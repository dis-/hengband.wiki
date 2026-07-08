# 重傷の呪い / AttributeType::CAUSE_2

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 95 |
| enum | `AttributeType::CAUSE_2` |
| 分類 | 精神・呪い / Mind or curse |
| プレイヤー処理 | `effect_player_curse_2()` |
| モンスター処理 | `effect_monster_curse_2()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x0E` |

## 概要

重傷の呪い（CAUSE_2）は対象を指差して恐ろしげに呪いをかけ、ダメージを与える属性。モンスターへの抵抗判定はCAUSE_1と同一。プレイヤーへは反射判定に失敗すると装備が呪われ（CAUSE_1より強力）、ダメージを受ける。地形・アイテムには効果を及ぼさない。

## モンスターへの効果

呪いをかけるメッセージ（プレイヤーが術者の場合）：

> 「%sを指差して恐ろしげに呪いをかけた。」

### 抵抗判定（CAUSE_1と共通）

```
randint0(100 + 術者レベル / 2) < モンスターレベル + 35
```

成立時（抵抗）：

> 「には効果がなかった。」

ダメージ0。抵抗されなければ与えられたダメージがそのまま通る（switcher 側でのダメージ増減はなく、抵抗判定のみを行う）。

## プレイヤーへの効果

反射判定：

```
randint0(100 + rlev / 2) < skill_sav  かつ  影分身でない
```

成立時：

> 「しかし効力を跳ね返した！」

失敗した場合：

- 影分身でなければ装備を呪う `curse_equipment(player_ptr, 25, min(rlev / 2 − 15, 5))`（呪い発生率25、パワー min(rlev/2−15, 5)）
- ダメージ（`take_hit`）を受ける

CAUSE_1（発生率15・パワー0）に比べ、呪い発生率が高くパワーも加わる。

## アイテムへの効果

なし（`affect_item` に CAUSE_2 の分岐は存在しない）。

## 地形への効果

なし（`affect_feature` では「Ignore most effects」に分類される）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
