# クローン地獄 / The Cloning Pits

固定クエスト「クローン地獄」の達成条件・報酬・地形・出現モンスター・クエストメッセージ。

Fixed quest "The Cloning Pits": objective, reward, terrain, monsters and messages.

[← クエスト一覧 / All quests](Quests) · [🏠 ホーム / Home](Home)

## 概要 / Overview

| 項目 | 内容 |
| --- | --- |
| 受注箇所 | 辺境の町（アウトポスト）（`BUILDING_0`） |
| 種別 | 全滅 |
| 対象Lv（危険度） | 45 |
| 目標 | エリア内の全モンスターを撃破 |
| 前提クエスト | 32: ダークエルフの王 |
| 報酬 | ★シヴァの化身の / of Shiva's Avatar |
| フラグ | PRESET / ONCE |

## 達成条件 / Objective

クエストフロアに出現する **全モンスターを撃破** すると達成。

## 報酬 / Reward

達成後、依頼建物の前に出現する。

- ★シヴァの化身の / of Shiva's Avatar

## クエストメッセージ / Messages

**依頼時**

> ここ数年、我々は強い剣闘士の軍勢を作るため、特別に強力な生物の<br>クローンを作って来ました。しかしクローン研究所で何か非常にまずい<br>ことが起きてしまいました。どうか全てのクローンを破壊して下さい。<br>報酬ははずみます。内部の自動保安システムは止まってしまったため、<br>クローンは魔法やテレポートや召喚をすることが出来ます。<br>保安ロボットである『究極ダンジョンクリーナー』も暴走してしまった<br>ので、それらも破壊して下さい。浮遊と強力な飛び道具が必要になる<br>でしょう。入口は宿屋の裏の建物にあります。

**達成（報酬）時**

> 素晴らしい!! お礼を外に置いておきました。

**失敗時**

> この仕事はあなたには難しかったようですね。

## 出現モンスター / Monsters

| 記号 | モンスター | 体数 |
| --- | --- | --- |
| `5` | ランダムモンスター（`*5`） | 6 |
| `c` | [農夫マゴットの飼犬『きば』 / Fang, Farmer Maggot's dog](Monster-55-fang-farmer-maggot-s-dog)（増殖） | 6 |
| `f` | [好まざる猫『フリージア』 / Freesia](Monster-57-freesia)（増殖） | 6 |
| `g` | [『究極ダンジョン=クリーナー』 / The Ultimate Dungeon Cleaner](Monster-451-the-ultimate-dungeon-cleaner)（増殖） | 6 |
| `O` | [『グレンデル』 / Grendel](Monster-431-grendel)（増殖） | 5 |
| `M` | [岩トロル『トム』 / Tom the Stone Troll](Monster-495-tom-the-stone-troll)（増殖） | 5 |
| `P` | [『巨人ファゾルト』 / Fasolt the Giant](Monster-506-fasolt-the-giant)（増殖） | 5 |
| `r` | [ブラック・トロル『ログログ』 / Rogrog the Black Troll](Monster-551-rogrog-the-black-troll)（増殖） | 5 |
| `t` | [『ボーシン』 / The Borshin](Monster-177-the-borshin)（増殖） | 4 |
| `I` | [それ / It](Monster-393-it)（増殖） | 3 |
| `R` | [『ガチャピン』 / Gachapin](Monster-441-gachapin)（増殖） | 3 |
| `S` | [『ボクラグ』 / Bokrug](Monster-489-bokrug)（増殖） | 3 |
| `p` | [人間トランプ『ジャート』 / Jurt the Living Trump](Monster-517-jurt-the-living-trump)（増殖） | 3 |
| `a` | [『女王アリ』 / The Queen Ant](Monster-581-the-queen-ant)（増殖） | 3 |
| `u` | [父なる『ダゴン』 / Father Dagon](Monster-595-father-dagon)（増殖） | 3 |

## 地形・マップ / Map

初期位置と固定配置。記号の意味は下の凡例を参照。

```
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
X                    |              | |  | |              |                    X
X  O  E         O    |   r          | |  | |       M      |      P       E  P  X
X        O         %%%         EE   %%%gg%%%   EE         %%%                  X
X   E              %       E        LCW  WCL        E       % P            E   X
X            O     %  r   E  r      LCW  WCL     M   E   M  %    P    P        X
X                  %      E         LCW  WCL         E      %                  X
X   O      %%%%%%%%%   r            LCW  WCL                %%%%%%%%%          X
X        %%%                       LLCW  WCLL      M                %%%        X
X||%%%%%%%   r       EE E         LLCCW  WCCLL          E EE    M     %%%%%%%||X
X  %                              LCCWW  WWCCL                              %  X
X  %LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLCWW    WWCLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLL%  X
X  %CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCW %%%% WCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC%  X
X||%WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW %<|| WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW%||X
X  g                                  %%%%                                  g  X
X  g                                                                        g  X
XEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE%%||%%EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEX
XCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC%%E  E%%CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCX
XEEEEEEEEEEEEEECEEEEEEEEEEECEEEEEEEE%CE  EC%EEEEEEEECEEEEEEEEEEECEEEEEEEEEEEEEEX
X%%%%%%%%%%%% ECE %%%%%%% ECE %%%%%%%CE  EC%%%%%%% ECE %%%%%%% ECE %%%%%%%%%%%%X
X  5 % S  S % ECE % I   % ECE % p   %CE  EC% u   % ECE % R   % ECE % a  a % 5  X
X    %      % ECE %   I % ECE %   p %CE  EC%   u % ECE %   R % ECE %      %    X
X 5      S  % ECE % I   % ECE % p   %CE  EC% u   % ECE % R   % ECE %  a      5 X
X   5       % ECE %     % ECE %     %CEttEC%     % ECE %     % ECE %       5   X
X%%%%%    %%% ECE %%   %% ECE %%   %%CE  EC%%   %% ECE %%   %% ECE %%%    %%%%%X
Xccc |        ECE         ECE        CEttEC        ECE         ECE        | fffX
Xccc |        ECE         ECE                      ECE         ECE        | fffX
X%%%%%        ECE         ECE         %%%%         ECE         ECE        %%%%%X
Xeee %                               %%YY%%                               % eeeX
Xeee |                               |    |                               | eeeX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

**地形の凡例**

| 記号 | 地形 / 内容 |
| --- | --- |
| `X` | 永久岩の壁 |
| `␣` | 床 |
| `|` | 鍵のかかったドア |
| `E` | 木 |
| `%` | 花崗岩の壁 |
| `L` | 深い溶岩溜り |
| `C` | 暗い穴 |
| `W` | 深い水 |
| `<` | 上り階段 |
| `5` | 床 |
| `e` | 床 ＋ エルフの行糧 |
| `Y` | 床 ＋ \*体力回復\* |



---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `lib/edit/quests/*.txt`, `lib/edit/QuestPreferences.txt`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-07-05 07:07 UTC · hengband `5ebae9734b` · `tools/generate-wiki.mjs`
