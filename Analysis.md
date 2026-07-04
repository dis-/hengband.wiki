# 解析 / Analysis

変愚蛮怒のソースコードを読んで分かる内部仕様を、項目ごとに解説します。旧 Wiki（`mars.kmc.gr.jp/~dis/heng_wiki` の「解析」）の内容を **現行ソースから再検証・再導出** して移植したものです。

## ⚔️ 戦闘 / Combat

| 項目 | 内容 |
| --- | --- |
| [近接武器攻撃](Analysis-MeleeWeapon) | 近接武器のダメージ計算（ダイス・スレイ・会心・各種ボーナス） |
| [近接素手攻撃](Analysis-MartialArts) | モンク等の武術打撃テーブルとダメージ |
| [射撃攻撃](Analysis-Shooting) | 弓・弩の射撃ダメージ・命中・射程・矢弾破損 |
| [会心の一撃](Analysis-Critical) | 近接・射撃のクリティカル判定式と威力倍率 |
| [攻撃回数](Analysis-Blows) | 近接の攻撃回数（num_blow）の決定ルール |

## 👹 モンスター / Monsters

| 項目 | 内容 |
| --- | --- |
| [モンスターの近接攻撃](Analysis-MonsterMelee) | モンスター打撃の命中・効果・状態異常 |
| [モンスターの攻撃魔法](Analysis-MonsterSpells) | ブレス/ボルト/ボール等のダメージ式 |
| [モンスターフラグ](Analysis-MonsterFlags) | 種族フラグの分類と意味 |
| [モンスター死亡処理](Analysis-MonsterDeath) | 死亡時のドロップ・召喚・クエスト処理 |

## 🧙 キャラクター / Character

| 項目 | 内容 |
| --- | --- |
| [経験値](Analysis-Experience) | レベルアップ閾値とモンスター撃破経験値の計算 |
| [能力の最大値](Analysis-StatMax) | 能力値の内部表現と上限（18/xx の仕組み） |
| [能力が上昇時にどれだけ増えるか](Analysis-StatGain) | 能力上昇時の増加量の計算 |
| [技能](Analysis-Skills) | 武器・魔法などの熟練度とランク |
| [自然回復](Analysis-Regen) | HP/MP の自然回復量の計算 |
| [加速内部値](Analysis-Speed) | 速度の内部値と行動頻度の関係 |
| [一時的効果](Analysis-TimedEffects) | 加速・ヒーロー等の一時ステータス一覧 |
| [魔法防御](Analysis-SavingThrow) | セービングスローの算出式と抵抗判定 |
| [突然変異](Analysis-Mutation) | 突然変異の分類・獲得契機・効果 |
| [呪い](Analysis-Curse) | 装備の呪いの種類と効果 |

※ 旧 Wiki の全項目を順次移植中です。関連: [スコアの算出方法](Score) ・ [鉄人オプション](Ironman)。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `mars.kmc.gr.jp/~dis/heng_wiki` 解析/* を現行ソースで再検証）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 03:19 UTC · hengband `5ebae9734` · `tools/generate-wiki.mjs`
