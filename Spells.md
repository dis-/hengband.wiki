# 呪文一覧 / Spell List

このデータは、ヘンガバンド（変愚蛮怒）で魔法職が唱えられる全ての呪文（技）の名前と効果説明を定義します。呪文は13の「領域」(realm) に分かれ、各領域は4冊の「呪文書」(book) を持ち、各呪文書には最大8つの呪文が収録されています（全13領域 × 4冊 × 最大8呪文 = 416呪文）。各呪文は識別番号 `spell_id`（呪文書内での0〜31の位置）、読み込み用の `spell_tag`、そして日本語・英語の呪文名と効果説明を持ちます。実際の消費MP・失敗率・最低レベルなどの数値は職業や領域ごとにプログラム側で決まるため、このファイルには含まれません。ここにあるのは呪文の「名前」と「何をするか」のテキストのみです。「歌」(MUSIC)、「武芸」(HISSATSU)、「呪術」(HEX) の3領域はメイジ系の呪文ではなく、それぞれ吟遊詩人の歌・剣術の技・呪いの詠唱ですが、データ構造は完全に共通です。

This data defines the name and effect description of every spell (or technique) that a spellcasting class can cast in Hengband. Spells are organized into 13 "realms," each realm holds 4 "spellbooks," and each book contains up to 8 spells (13 realms × 4 books × up to 8 spells = 416 spells total). Each spell carries an identifier `spell_id` (its 0–31 slot within the book), a load-time `spell_tag`, and Japanese/English name and effect description. The actual mana cost, fail rate, and minimum level are decided in code per class and realm, so they do not appear in this file — only the spell's name and a plain-text summary of what it does. Three realms — MUSIC (bard songs), HISSATSU (Kendo sword techniques), and HEX (curse chants) — are not mage-style spells, but they share exactly the same data structure.

領域名をクリックすると、その領域の呪文書・呪文一覧ページへ移動します。各呪文にはソースコードから導出した「詳細効果」を順次追記しています。 / Click a realm for its spellbooks; each spell gets a source-derived "詳細効果" (detailed effect).

| 領域 / Realm | 呪文数 / Spells |
| --- | --- |
| [生命/Life](Spell-Life) | 32 |
| [仙術/Sorcery](Spell-Sorcery) | 32 |
| [自然/Nature](Spell-Nature) | 32 |
| [カオス/Chaos](Spell-Chaos) | 32 |
| [暗黒/Death](Spell-Death) | 32 |
| [トランプ/Trump](Spell-Trump) | 32 |
| [秘術/Arcane](Spell-Arcane) | 32 |
| [匠/Craft](Spell-Craft) | 32 |
| [悪魔/Daemon](Spell-Daemon) | 32 |
| [破邪/Crusade](Spell-Crusade) | 32 |
| [歌/Music](Spell-Music) | 32 |
| [武芸/Kendo (Hissatsu)](Spell-Kendo-Hissatsu) | 32 |
| [呪術/Hex](Spell-Hex) | 32 |

---

### 凡例 / Legend

<details>
<summary>魔法領域 / Magic Realm (13)</summary>

| Token | 日本語 | English |
| --- | --- | --- |
| `LIFE` | 生命 | Life |
| `SORCERY` | 仙術 | Sorcery |
| `NATURE` | 自然 | Nature |
| `CHAOS` | カオス | Chaos |
| `DEATH` | 暗黒 | Death |
| `TRUMP` | トランプ | Trump |
| `ARCANE` | 秘術 | Arcane |
| `CRAFT` | 匠 | Craft |
| `DEMON` | 悪魔 | Daemon |
| `CRUSADE` | 破邪 | Crusade |
| `MUSIC` | 歌 | Music |
| `HISSATSU` | 武芸 | Kendo (Hissatsu) |
| `HEX` | 呪術 | Hex |

</details>

---

> 🤖 このページは `lib/edit/SpellDefinitions.jsonc` から自動生成されています。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。
> This page is auto-generated from `lib/edit/SpellDefinitions.jsonc`. **Do not edit by hand** — changes are overwritten on regeneration.
> 生成 / Generated: 2026-07-08 10:57 UTC · hengband `6f8eeac1e4` · `tools/generate-wiki.mjs`
