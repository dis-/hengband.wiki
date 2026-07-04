# プレイヤー耐性一覧 / Player Resistances

プレイヤーが持ちうる各耐性・免疫・弱点・能力値維持・防御能力の **具体的な効果**（ダメージ倍率式・状態異常の防止条件）をソースから解説します。属性側から見た処理は [AttributeType 一覧](Analysis-AttributeTypes) を参照してください（逆引きの関係）。

## 🔥 元素耐性 / Elemental

| 耐性 | フラグ |
| --- | --- |
| [酸耐性](Resistance-Acid) | `TR_RES_ACID` |
| [電撃耐性](Resistance-Elec) | `TR_RES_ELEC` |
| [火炎耐性](Resistance-Fire) | `TR_RES_FIRE` |
| [冷気耐性](Resistance-Cold) | `TR_RES_COLD` |
| [毒耐性](Resistance-Pois) | `TR_RES_POIS` |

## 🌀 上位・状態異常耐性 / High

| 耐性 | フラグ |
| --- | --- |
| [閃光耐性](Resistance-Lite) | `TR_RES_LITE` |
| [暗黒耐性](Resistance-Dark) | `TR_RES_DARK` |
| [地獄耐性](Resistance-Nether) | `TR_RES_NETHER` |
| [因果混乱耐性](Resistance-Nexus) | `TR_RES_NEXUS` |
| [カオス耐性](Resistance-Chaos) | `TR_RES_CHAOS` |
| [劣化耐性](Resistance-Disen) | `TR_RES_DISEN` |
| [轟音耐性](Resistance-Sound) | `TR_RES_SOUND` |
| [破片耐性](Resistance-Shards) | `TR_RES_SHARDS` |
| [時間逆転耐性](Resistance-Time) | `TR_RES_TIME` |
| [水耐性](Resistance-Water) | `TR_RES_WATER` |
| [混乱耐性](Resistance-Conf) | `TR_RES_CONF` |
| [恐怖耐性](Resistance-Fear) | `TR_RES_FEAR` |
| [盲目耐性](Resistance-Blind) | `TR_RES_BLIND` |
| [呪力耐性](Resistance-Curse) | `TR_RES_CURSE` |

## 🛡️ 免疫 / Immunity

| 耐性 | フラグ |
| --- | --- |
| [酸免疫](Resistance-ImmuneAcid) | `TR_IM_ACID` |
| [電撃免疫](Resistance-ImmuneElec) | `TR_IM_ELEC` |
| [火炎免疫](Resistance-ImmuneFire) | `TR_IM_FIRE` |
| [冷気免疫](Resistance-ImmuneCold) | `TR_IM_COLD` |
| [暗黒免疫](Resistance-ImmuneDark) | `TR_IM_DARK` |
| [閃光免疫](Resistance-ImmuneLite) | `TR_IM_LITE` |

## ⚠️ 弱点 / Vulnerability

| 耐性 | フラグ |
| --- | --- |
| [酸弱点](Resistance-VulAcid) | `TR_VUL_ACID` |
| [電撃弱点](Resistance-VulElec) | `TR_VUL_ELEC` |
| [火炎弱点](Resistance-VulFire) | `TR_VUL_FIRE` |
| [冷気弱点](Resistance-VulCold) | `TR_VUL_COLD` |
| [閃光弱点](Resistance-VulLite) | `TR_VUL_LITE` |
| [呪力弱点](Resistance-VulCurse) | `TR_VUL_CURSE` |

## 💪 能力値維持 / Sustain

| 耐性 | フラグ |
| --- | --- |
| [腕力維持](Resistance-SustainStr) | `TR_SUST_STR` |
| [知能維持](Resistance-SustainInt) | `TR_SUST_INT` |
| [賢さ維持](Resistance-SustainWis) | `TR_SUST_WIS` |
| [器用さ維持](Resistance-SustainDex) | `TR_SUST_DEX` |
| [耐久力維持](Resistance-SustainCon) | `TR_SUST_CON` |
| [魅力維持](Resistance-SustainChr) | `TR_SUST_CHR` |

## ✨ 防御能力 / Abilities

| 耐性 | フラグ |
| --- | --- |
| [麻痺知らず](Resistance-FreeAction) | `TR_FREE_ACT` |
| [経験値維持](Resistance-HoldExp) | `TR_HOLD_EXP` |
| [可視透明](Resistance-SeeInvis) | `TR_SEE_INVIS` |
| [反射](Resistance-Reflect) | `TR_REFLECT` |
| [浮遊](Resistance-Levitation) | `TR_LEVITATION` |


---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/object-enchant/tr-types.h`, `src/player/player-damage.cpp`, `src/player/player-status-flags.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-04 09:52 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
