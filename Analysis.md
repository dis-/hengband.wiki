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
| [命中率計算](Analysis-HitChance) | 基本命中値とACから命中率(%)を求める式、近接/射撃/投擲の命中値合成、モンスター側の命中判定 |
| [魔術属性攻撃](Analysis-MagicAttribute) | 武器の魔術属性(TR_BRAND_MAGIC)のランダム発動効果 |
| [カオス的効果](Analysis-ChaosEffect) | カオスブランド武器が起こすランダム効果 |

## 👹 モンスター / Monsters

| 項目 | 内容 |
| --- | --- |
| [モンスター生成](Analysis-MonsterGen) | フロア初期配置・継続スポーン・階層による選択・経過日数のOOD（格上）化・グループ/護衛/大群・生成時の睡眠 |
| [特殊部屋生成](Analysis-SpecialRooms) | 巣・巣窟・ヴォールトの出現条件（部屋タイプ別の最小階と階層別頻度）、巣/巣窟のテーマ別最小階、記号別の格上モンスター生成レベル |
| [モンスターの近接攻撃](Analysis-MonsterMelee) | モンスター打撃の命中・効果・状態異常 |
| [モンスターの攻撃魔法](Analysis-MonsterSpells) | ブレス/ボルト/ボール等のダメージ式 |
| [モンスターフラグ](Analysis-MonsterFlags) | 種族フラグの分類と意味 |
| [モンスターの行動決定](Analysis-MonsterAI) | 1ターンの行動決定フロー（エネルギーと距離による足切り・起床判定・魔法詠唱の可否と選択優先順位・SMART_LEARN耐性回避・移動方向決定・逃走判断・移動先グリッド探索） |
| [モンスター死亡処理](Analysis-MonsterDeath) | 死亡時のドロップ・召喚・クエスト処理 |
| [敵打撃の充填魔力吸収処理](Analysis-DrainCharge) | 敵打撃による杖・魔法棒・MPの吸収 |

## 🧙 キャラクター / Character

| 項目 | 内容 |
| --- | --- |
| [経験値](Analysis-Experience) | レベルアップ閾値とモンスター撃破経験値の計算 |
| [最大HP（ヒットポイント）](Analysis-HitPoints) | 体力ロール配列・ヒットダイス・CON補正・職業補正（狂戦士/スペルマスター）・一時効果による最大HPの計算 |
| [能力の最大値](Analysis-StatMax) | 能力値の内部表現と上限（18/xx の仕組み） |
| [能力が上昇時にどれだけ増えるか](Analysis-StatGain) | 能力上昇時の増加量の計算 |
| [技能・熟練度](Analysis-Skills) | 武器・素手・二刀流・乗馬・盾・呪文の熟練度：ランク閾値、上昇の契機と上昇量・条件、命中/AC/消費MP/失率などへの効果、職業別の上限一覧 |
| [自然回復](Analysis-Regen) | HP/MP の自然回復量の計算 |
| [加速内部値](Analysis-Speed) | 速度の内部値と行動頻度の関係 |
| [一時的効果](Analysis-TimedEffects) | 加速・ヒーロー等の一時ステータス一覧 |
| [朦朧処理](Analysis-Stun) | プレイヤーとモンスターの朦朧蓄積・効果・自然回復 |
| [魔法防御](Analysis-SavingThrow) | セービングスローの算出式と抵抗判定 |
| [突然変異](Analysis-Mutation) | 突然変異の分類・獲得契機・効果 |
| [呪い](Analysis-Curse) | 装備の呪いの種類と効果 |
| [アンドロイドのレベル](Analysis-Android) | 経験値でなく装備の価値で決まるレベル |
| [オートローラー](Analysis-Autoroller) | 能力値のダイスと自動振り直しの仕組み |
| [カオスパトロンからの報酬](Analysis-ChaosPatron) | カオスの守護悪魔が与える報酬・懲罰 |
| [職業魔法の習得レベル・消費MP・難易度（得意さの段階）](Analysis-ClassMagicDerivation) | 職業別の魔法の習得レベル・消費MP・難易度を「魔法の基準値＋職業×領域の得意さの段階」から求める仕組み（develop にマージ済みの式・職業×領域の段階・例外・定義の書き方・仮仕様から変わった点） |
| [暗黒領域の失敗ペナルティ](Analysis-DarkRealmPenalty) | 死の領域などの詠唱失敗時の副作用 |
| [最大MPへの装備重量ペナルティ](Analysis-ArmorManaPenalty) | 装備重量・籠手による最大MP減少 |
| [騎乗時処理](Analysis-Riding) | 騎乗の速度・落馬判定・戦闘への影響 |
| [プレイヤー耐性一覧](Resistances) | 耐性・免疫・弱点・能力値維持・防御能力の具体的効果（耐性→軽減の逆引き） |
| [突然変異一覧](Mutations) | 発動型・ランダム発動型・常時型の全96種を種類別に分類 |

## 🎒 アイテム / Items

| 項目 | 内容 |
| --- | --- |
| [アイテム生成（良品・優品・エゴ・アーティファクト）](Analysis-ItemGeneration) | 種類の抽選から品質判定までの流れと、ダンジョンの良品・優品判定率の上限 |
| [アイテムレベルが決まるルール](Analysis-ItemLevel) | アイテムの抽選深度と強化度を決める生成レベル |
| [魔法道具使用成功率](Analysis-DeviceUse) | 杖・魔法棒・ロッドの使用成否（使用魔法道具技能とアイテムレベルの判定式・成功率）とキャラ画面表示との対応 |
| [魔力喰い](Analysis-EatMagic) | 杖・魔法棒・ロッドから魔力を吸収してMPへ変換する能力の成功率・MP回復量・暴発時の破損率 |
| [折れた武器修復](Analysis-WeaponRepair) | 折れた武器・アーティファクトの修復サービス |
| [魔力充填](Analysis-Recharge) | 魔法棒・杖・ロッドへの魔力充填の充填パワー・成否判定・充填量・失敗時の破損率（クラス別） |

## ⚙️ システム・その他 / System

| 項目 | 内容 |
| --- | --- |
| [スコアの算出方法 / Scoring](Score) | ハイスコアの計算式 |
| [フロア生成](Analysis-FloorGeneration) | ダンジョン階の生成手順（フロアサイズ・洞窟/湖/破壊・部屋とトンネル・階段・物とモンスターの配置・連結性チェック・雰囲気）と特殊フロア |
| [店舗](Analysis-Store) | 店の在庫更新と売買価格の計算 |
| [噂](Analysis-Rumor) | 噂の階級・種類・取得方法（宿屋/店主/巻物）と副次効果（街解禁・帰還・知識） |
| [自動拾い](Analysis-Autopick) | 自動拾い設定の書式とマッチング判定 |
| [ガラス地形](Analysis-Glass) | ガラス地形の性質（視線・破壊・通過） |
| [太古の怨念](Analysis-AncientGrudge) | TY_CURSE が起こす凶悪なランダム効果 |
| [ウィザードコマンド](Analysis-WizardCommand) | デバッグ用ウィザードコマンド一覧 |
| [起動オプション](Analysis-LaunchOptions) | コマンドライン起動オプション（Windows版＝セーブファイル指定＋デバッグ用＋Bot向けJSON出力・設定はINI＋オプションメニュー／POSIX版＝1文字オプション一覧・-dによるlibディレクトリ再定義・--以降の表示モジュールサブオプション・環境変数ANGBAND_PATH・usageに載るが未実装の-f/-w） |
| [起動オプション](Analysis-LaunchOptions) | コマンドライン起動オプション（Windows版＝セーブファイル指定＋デバッグ用＋Bot向けJSON出力・設定はINI＋オプションメニュー／POSIX版＝1文字オプション一覧・-dによるlibディレクトリ再定義・--以降の表示モジュールサブオプション・環境変数ANGBAND_PATH・usageに載るが未実装の-f/-w） |
| [AttributeType 一覧](Analysis-AttributeTypes) | 効果属性ID（酸・火炎…）別の対象別処理（属性→効果の順引き） |

## 🛠️ 開発 / Development

| 項目 | 内容 |
| --- | --- |
| [Bot向けJSON出力モード](Analysis-BotJsonOutput) | `--bot-json-output` で有効になるJSON Lines出力（5種のスナップショットとその出力タイミング・共通スナップショットの全フィールド・記憶マップ/モンスター3系統/アイテムの鑑定段階・store/character/knowledge/lookの各ブロック・ファイル運用とフェアプレイのための伏せ字規則） |
| [固定クエストのJSONC移行](Analysis-FixedQuestJsonc) | 固定クエスト定義の .txt → per-quest JSONC 移行の仕様（ファイル構成・スキーマ・データモデル・旧 parse_qtw_* との挙動対応）とフォローアップ予定 |
| [職業魔法の得意さの段階（仮仕様）](Analysis-ClassMagicAptitude) | ClassMagicDefinitions を「魔法の基準表＋得意さの段階」に変える仮仕様（データ形式・導出の式・職業×領域の段階・移行）と、職業別の現行値との差分一覧 |
| [憑依術師の移植案（仮仕様）](Analysis-SnatcherPort) | XAngband の職業「憑依術師（Snatcher）」を変愚蛮怒へ移植する設計案（憑依の条件、身体から得る速度・HP・AC・耐性、身体の魔法、素手の打撃と打撃回数、触るソース、判断が要る点） |
| [憑依術師の移植案（仮仕様）: 試算の付録](Analysis-SnatcherPort-Appendix) | 憑依できる 930 種族について、身体のヒットダイス・速度・AC・素手の打撃ダメージ・打撃回数を試算した表 |
| [暗黒領域の調整案（仮仕様）](Analysis-DeathRealmRework) | 暗黒領域を近接主体のキャラクターにも魅力のある領域にする調整の仮案（削除・追加・巻の移動の一覧、調整後の 4 冊の配置、追加する呪文の仮仕様、残っている論点、職業への影響） |
| [テスト対象一覧 / Test targets](Development-Tests) | 開発用のテスト対象の一覧 |

※ 旧 Wiki「解析」の全項目を移植し、現行ソースで再検証・再導出済みです。関連: [鉄人オプション](Ironman)。

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `mars.kmc.gr.jp/~dis/heng_wiki` 解析/* を現行ソースで再検証）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-12-23 04:13 UTC · hengband `850059b4b6` · `tools/generate-wiki.mjs`
