# 精神攻撃 / AttributeType::MIND_BLAST

[← AttributeType 一覧](Analysis-AttributeTypes)

| 項目 | 内容 |
| --- | --- |
| ID | 92 |
| enum | `AttributeType::MIND_BLAST` |
| 分類 | 精神・呪い / Mind or curse |
| プレイヤー処理 | `effect_player_mind_blast()` |
| モンスター処理 | `effect_monster_mind_blast()` |
| 地形処理 | `effect-feature.cpp` で参照 |
| アイテム処理 | - |
| 描画色 | `0x09` |

## 概要

精神攻撃（MIND_BLAST）は対象の精神を睨みつけて攻撃する属性。モンスターに対しては精神の性質（UNIQUE / NO_CONF / EMPTY_MIND / WEIRD_MIND）や耐性判定で無効化・軽減が発生し、通れば混乱を与える。プレイヤーに対しては反射判定に失敗するとダメージに加え混乱・幻覚・MP減少を受ける。地形・アイテムには効果を及ぼさない。

## モンスターへの効果

睨みつけメッセージ（プレイヤーが術者の場合）：

> 「%sをじっと睨んだ。」

### 免疫・耐性判定

以下のいずれかを満たすと「には効果がなかった。」でダメージ0。

- UNIQUE を持つ
- NO_CONF（混乱耐性）を持つ
- レベル > d(max(1, 術者レベル − 10)) + 10

上記に該当しない場合、精神の性質で分岐：

| 条件 | 結果 |
|------|------|
| EMPTY_MIND を持つ | 完全耐性。ダメージ0。「には完全な耐性がある！」 |
| WEIRD_MIND を持つ | 耐性。ダメージ 1/3。「には耐性がある。」 |
| いずれでもない | 精神攻撃が通る。「は精神攻撃を食らった。」 |

### 混乱（効果が通った場合）

| 術者 | 混乱量 |
|------|--------|
| モンスターが術者 | randint0(4) + 4 |
| プレイヤーが術者 | randint0(8) + 8 |

### 死亡時メッセージ

> 「の精神は崩壊し、肉体は抜け殻となった。」

## プレイヤーへの効果

反射判定：

```
randint0(100 + rlev / 2) < max(5, skill_sav)  かつ  影分身でない
```

成立時：

> 「しかし効力を跳ね返した！」

失敗した場合の処理：

- 影分身中：ダメージ（`take_hit`）のみを受ける
- 通常：

> 「霊的エネルギーで精神が攻撃された。」

| 効果 | 内容 |
|------|------|
| 混乱 | 混乱耐性がなければ randint0(4) + 4 |
| 幻覚 | カオス耐性がなく、かつ 1/3 の確率で randint0(250) + 150 |
| MP減少 | csp −= 50（0未満は0に補正） |

その後ダメージ（`take_hit`）を受ける。

## アイテムへの効果

なし（`affect_item` に MIND_BLAST の分岐は存在しない）。

## 地形への効果

なし（`affect_feature` では「Ignore most effects」に分類される）。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:10 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
