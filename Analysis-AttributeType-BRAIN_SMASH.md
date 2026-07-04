# 脳攻撃 / AttributeType::BRAIN_SMASH

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 93 |
| enum | `AttributeType::BRAIN_SMASH` |
| 分類 | 精神・呪い / Mind or curse |
| プレイヤー処理 | `effect_player_brain_smash()` |
| モンスター処理 | `effect_monster_brain_smash()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x09` |

## 概要

脳攻撃（BRAIN_SMASH）は精神攻撃（MIND_BLAST）を強化した属性。免疫・耐性判定は精神攻撃と同一だが、通った場合は混乱に加えて朦朧・減速を与える。プレイヤーに対しては反射失敗時に盲目・混乱・麻痺・減速・INT/WIS減少・幻覚など多彩な状態異常を与える。地形・アイテムには効果を及ぼさない。

## モンスターへの効果

睨みつけメッセージ（プレイヤーが術者の場合）：

> 「%sをじっと睨んだ。」

### 免疫・耐性判定（精神攻撃と共通）

以下のいずれかを満たすと「には効果がなかった。」でダメージ0。

- UNIQUE を持つ
- NO_CONF（混乱耐性）を持つ
- レベル > d(max(1, 術者レベル − 10)) + 10

上記に該当しない場合：

| 条件 | 結果 |
|------|------|
| EMPTY_MIND を持つ | 完全耐性。ダメージ0。「には完全な耐性がある！」 |
| WEIRD_MIND を持つ | 耐性。ダメージ 1/3。「には耐性がある！」 |
| いずれでもない | 精神攻撃が通る。「は精神攻撃を食らった。」 |

### 追加効果（効果が通った場合）

| 術者 | 混乱 | 朦朧 |
|------|------|------|
| モンスターが術者 | randint0(4) + 4 | randint0(4) + 4 |
| プレイヤーが術者 | randint0(8) + 8 | randint0(8) + 8 |

さらに減速（現在の減速量 + 10）を付与。

### 死亡時メッセージ

> 「の精神は崩壊し、肉体は抜け殻となった。」

## プレイヤーへの効果

反射判定：

```
randint0(100 + rlev / 2) < max(5, skill_sav)  かつ  影分身でない
```

成立時：

> 「しかし効力を跳ね返した！」

失敗した場合、影分身でなければ：

> 「霊的エネルギーで精神が攻撃された。」

MP減少：csp −= 100（0未満は0に補正）。その後ダメージ（`take_hit`）を受ける。影分身中はダメージのみ。

影分身でない場合の追加状態異常：

| 効果 | 内容 |
|------|------|
| 盲目 | 盲目耐性がなければ 8 + randint0(8) |
| 混乱 | 混乱耐性がなければ randint0(4) + 4 |
| 麻痺 | 自由行動がなければ randint0(4) + 4 |
| 減速 | randint0(4) + 4 |
| INT減少 | randint0(100 + rlev/2) > max(5, skill_sav) の間、繰り返し低下 |
| WIS減少 | randint0(100 + rlev/2) > max(5, skill_sav) の間、繰り返し低下 |
| 幻覚 | カオス耐性がなければ randint0(250) + 150 |

## アイテムへの効果

なし（`affect_item` に BRAIN_SMASH の分岐は存在しない）。

## 地形への効果

なし（`affect_feature` では「Ignore most effects」に分類される）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
