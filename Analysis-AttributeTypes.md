# AttributeType 一覧

[← 解析 / Analysis](Analysis)

`AttributeType` は投射・ブレス・ボルト・LOS効果などで使われる効果属性IDです。値は `src/effect/attribute-types.h`、対象別の処理先は `src/effect/effect-*-switcher.cpp`、地形・アイテムへの副作用は `effect-feature.cpp` / `effect-item.cpp`、描画色は `src/term/gameterm.cpp` に基づきます。

| ID | 属性 / AttributeType | 分類 | プレイヤー処理 | モンスター処理 | 地形 | アイテム | 弾色 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | [なし<br><code>AttributeType::NONE</code>](Analysis-AttributeType-NONE) | その他 / Other | - | - | - | - | - |
| 1 | [電撃<br><code>AttributeType::ELEC</code>](Analysis-AttributeType-ELEC) | ダメージ / Damage | `effect_player_elements()` | `effect_monster_elec()` | ○ | ○ | `0x02` |
| 2 | [毒<br><code>AttributeType::POIS</code>](Analysis-AttributeType-POIS) | ダメージ / Damage | `effect_player_poison()` | `effect_monster_pois()` | ○ | - | `0x03` |
| 3 | [酸<br><code>AttributeType::ACID</code>](Analysis-AttributeType-ACID) | ダメージ / Damage | `effect_player_elements()` | `effect_monster_acid()` | ○ | ○ | `0x04` |
| 4 | [冷気<br><code>AttributeType::COLD</code>](Analysis-AttributeType-COLD) | ダメージ / Damage | `effect_player_elements()` | `effect_monster_cold()` | ○ | ○ | `0x01` |
| 5 | [火炎<br><code>AttributeType::FIRE</code>](Analysis-AttributeType-FIRE) | ダメージ / Damage | `effect_player_elements()` | `effect_monster_fire()` | ○ | ○ | `0x00` |
| 9 | [光の剣<br><code>AttributeType::PSY_SPEAR</code>](Analysis-AttributeType-PSY_SPEAR) | ダメージ / Damage | `effect_player_psy_spear()` | `effect_monster_nothing()` | ○ | - | `0x06` |
| 10 | [魔力の矢<br><code>AttributeType::MISSILE</code>](Analysis-AttributeType-MISSILE) | ダメージ / Damage | `effect_player_missile()` | `effect_monster_nothing()` | - | - | `0x0F` |
| 11 | [デバッグ<br><code>AttributeType::DEBUG</code>](Analysis-AttributeType-DEBUG) | その他 / Other | - | `effect_monster_nothing()` | - | - | `0x0F` |
| 12 | [プラズマ<br><code>AttributeType::PLASMA</code>](Analysis-AttributeType-PLASMA) | ダメージ / Damage | `effect_player_plasma()` | `effect_monster_plasma()` | ○ | ○ | `0x0B` |
| 14 | [水<br><code>AttributeType::WATER</code>](Analysis-AttributeType-WATER) | ダメージ / Damage | `effect_player_water()` | `effect_monster_water()` | - | - | `0x04` |
| 15 | [閃光<br><code>AttributeType::LITE</code>](Analysis-AttributeType-LITE) | ダメージ / Damage | `effect_player_lite()` | `effect_monster_lite()` | ○ | - | `0x06` |
| 16 | [暗黒<br><code>AttributeType::DARK</code>](Analysis-AttributeType-DARK) | ダメージ / Damage | `effect_player_dark()` | `effect_monster_dark()` | ○ | - | `0x07` |
| 17 | [弱い閃光<br><code>AttributeType::LITE_WEAK</code>](Analysis-AttributeType-LITE_WEAK) | ダメージ / Damage | - | `effect_monster_lite_weak()` | ○ | - | `0x06` |
| 18 | [弱い暗黒<br><code>AttributeType::DARK_WEAK</code>](Analysis-AttributeType-DARK_WEAK) | ダメージ / Damage | - | - | ○ | - | `0x07` |
| 20 | [破片<br><code>AttributeType::SHARDS</code>](Analysis-AttributeType-SHARDS) | ダメージ / Damage | `effect_player_shards()` | `effect_monster_shards()` | ○ | ○ | `0x08` |
| 21 | [轟音<br><code>AttributeType::SOUND</code>](Analysis-AttributeType-SOUND) | ダメージ / Damage | `effect_player_sound()` | `effect_monster_sound()` | ○ | ○ | `0x09` |
| 22 | [混乱<br><code>AttributeType::CONFUSION</code>](Analysis-AttributeType-CONFUSION) | ダメージ / Damage | `effect_player_confusion()` | `effect_monster_confusion()` | - | - | `mh_attr(rng, 4)` |
| 23 | [フォース<br><code>AttributeType::FORCE</code>](Analysis-AttributeType-FORCE) | ダメージ / Damage | `effect_player_force()` | `effect_monster_force()` | ○ | ○ | `0x09` |
| 24 | [遅鈍<br><code>AttributeType::INERTIAL</code>](Analysis-AttributeType-INERTIAL) | ダメージ / Damage | `effect_player_inertial()` | `effect_monster_inertial()` | - | - | `0x09` |
| 26 | [魔力<br><code>AttributeType::MANA</code>](Analysis-AttributeType-MANA) | ダメージ / Damage | `effect_player_mana()` | `effect_monster_nothing()` | ○ | ○ | `0x0E` |
| 27 | [隕石<br><code>AttributeType::METEOR</code>](Analysis-AttributeType-METEOR) | ダメージ / Damage | `effect_player_meteor()` | `effect_monster_meteor()` | ○ | ○ | `0x00` |
| 28 | [極寒<br><code>AttributeType::ICE</code>](Analysis-AttributeType-ICE) | ダメージ / Damage | `effect_player_icee()` | `effect_monster_icee_bolt()` | ○ | ○ | `0x01` |
| 30 | [カオス<br><code>AttributeType::CHAOS</code>](Analysis-AttributeType-CHAOS) | ダメージ / Damage | `effect_player_chaos()` | `effect_monster_chaos()` | ○ | ○ | `mh_attr(rng, 15)` |
| 31 | [地獄<br><code>AttributeType::NETHER</code>](Analysis-AttributeType-NETHER) | ダメージ / Damage | `effect_player_nether()` | `effect_monster_nether()` | - | - | `0x07` |
| 32 | [劣化<br><code>AttributeType::DISENCHANT</code>](Analysis-AttributeType-DISENCHANT) | ダメージ / Damage | `effect_player_disenchant()` | `effect_monster_disenchant()` | ○ | - | `0x05` |
| 33 | [因果混乱<br><code>AttributeType::NEXUS</code>](Analysis-AttributeType-NEXUS) | ダメージ / Damage | `effect_player_nexus()` | `effect_monster_nexus()` | - | - | `0x0C` |
| 34 | [時間逆転<br><code>AttributeType::TIME</code>](Analysis-AttributeType-TIME) | ダメージ / Damage | `effect_player_time()` | `effect_monster_time()` | ○ | - | `0x09` |
| 35 | [重力<br><code>AttributeType::GRAVITY</code>](Analysis-AttributeType-GRAVITY) | ダメージ / Damage | `effect_player_gravity()` | `effect_monster_gravity()` | ○ | - | `0x09` |
| 40 | [岩石溶解<br><code>AttributeType::KILL_WALL</code>](Analysis-AttributeType-KILL_WALL) | 地形 / Feature | - | `effect_monster_kill_wall()` | ○ | - | - |
| 41 | [ドア破壊<br><code>AttributeType::KILL_DOOR</code>](Analysis-AttributeType-KILL_DOOR) | 地形 / Feature | - | - | ○ | ○ | - |
| 42 | [トラップ破壊<br><code>AttributeType::KILL_TRAP</code>](Analysis-AttributeType-KILL_TRAP) | 地形 / Feature | - | - | ○ | ○ | - |
| 45 | [壁生成<br><code>AttributeType::MAKE_WALL</code>](Analysis-AttributeType-MAKE_WALL) | 地形 / Feature | - | - | - | - | - |
| 46 | [ドア生成<br><code>AttributeType::MAKE_DOOR</code>](Analysis-AttributeType-MAKE_DOOR) | 地形 / Feature | - | - | ○ | - | - |
| 47 | [トラップ生成<br><code>AttributeType::MAKE_TRAP</code>](Analysis-AttributeType-MAKE_TRAP) | 地形 / Feature | - | - | ○ | - | - |
| 48 | [森生成<br><code>AttributeType::MAKE_TREE</code>](Analysis-AttributeType-MAKE_TREE) | 地形 / Feature | - | - | ○ | - | - |
| 51 | [クローン・モンスター<br><code>AttributeType::OLD_CLONE</code>](Analysis-AttributeType-OLD_CLONE) | モンスター制御 / Monster utility | - | `effect_monster_old_clone()` | - | - | - |
| 52 | [チェンジ・モンスター<br><code>AttributeType::OLD_POLY</code>](Analysis-AttributeType-OLD_POLY) | モンスター制御 / Monster utility | - | `effect_monster_old_poly()` | - | - | - |
| 53 | [回復モンスター<br><code>AttributeType::OLD_HEAL</code>](Analysis-AttributeType-OLD_HEAL) | モンスター制御 / Monster utility | `effect_player_old_heal()` | `effect_monster_old_heal()` | - | - | - |
| 54 | [スピード・モンスター<br><code>AttributeType::OLD_SPEED</code>](Analysis-AttributeType-OLD_SPEED) | モンスター制御 / Monster utility | `effect_player_old_speed()` | `effect_monster_old_speed()` | - | - | - |
| 55 | [スロウ・モンスター<br><code>AttributeType::OLD_SLOW</code>](Analysis-AttributeType-OLD_SLOW) | モンスター制御 / Monster utility | `effect_player_old_slow()` | `effect_monster_old_slow()` | - | - | - |
| 56 | [パニック・モンスター<br><code>AttributeType::OLD_CONF</code>](Analysis-AttributeType-OLD_CONF) | モンスター制御 / Monster utility | - | `effect_monster_old_conf()` | - | - | - |
| 57 | [スリープ・モンスター<br><code>AttributeType::OLD_SLEEP</code>](Analysis-AttributeType-OLD_SLEEP) | モンスター制御 / Monster utility | `effect_player_old_sleep()` | `effect_monster_old_sleep()` | - | - | - |
| 58 | [衰弱<br><code>AttributeType::HYPODYNAMIA</code>](Analysis-AttributeType-HYPODYNAMIA) | モンスター制御 / Monster utility | - | `effect_monster_hypodynamia()` | - | - | - |
| 61 | [アンデッド・アウェイ<br><code>AttributeType::AWAY_UNDEAD</code>](Analysis-AttributeType-AWAY_UNDEAD) | モンスター制御 / Monster utility | - | `effect_monster_away_undead()` | - | - | - |
| 62 | [邪悪退散<br><code>AttributeType::AWAY_EVIL</code>](Analysis-AttributeType-AWAY_EVIL) | モンスター制御 / Monster utility | - | `effect_monster_away_evil()` | - | - | - |
| 63 | [テレポート・アウェイ<br><code>AttributeType::AWAY_ALL</code>](Analysis-AttributeType-AWAY_ALL) | モンスター制御 / Monster utility | - | `effect_monster_away_all()` | - | - | - |
| 64 | [アンデッド恐怖<br><code>AttributeType::TURN_UNDEAD</code>](Analysis-AttributeType-TURN_UNDEAD) | モンスター制御 / Monster utility | - | `effect_monster_turn_undead()` | - | - | - |
| 65 | [邪悪恐怖<br><code>AttributeType::TURN_EVIL</code>](Analysis-AttributeType-TURN_EVIL) | モンスター制御 / Monster utility | - | `effect_monster_turn_evil()` | - | - | - |
| 66 | [モンスター恐怖<br><code>AttributeType::TURN_ALL</code>](Analysis-AttributeType-TURN_ALL) | モンスター制御 / Monster utility | - | `effect_monster_turn_all()` | - | - | - |
| 67 | [アンデッド退散<br><code>AttributeType::DISP_UNDEAD</code>](Analysis-AttributeType-DISP_UNDEAD) | モンスター制御 / Monster utility | - | `effect_monster_disp_undead()` | - | - | - |
| 68 | [邪悪退散ダメージ<br><code>AttributeType::DISP_EVIL</code>](Analysis-AttributeType-DISP_EVIL) | モンスター制御 / Monster utility | - | `effect_monster_disp_evil()` | - | - | - |
| 69 | [全モンスター退散<br><code>AttributeType::DISP_ALL</code>](Analysis-AttributeType-DISP_ALL) | モンスター制御 / Monster utility | - | `effect_monster_disp_all()` | - | - | - |
| 70 | [悪魔退散<br><code>AttributeType::DISP_DEMON</code>](Analysis-AttributeType-DISP_DEMON) | モンスター制御 / Monster utility | - | `effect_monster_disp_demon()` | - | - | - |
| 71 | [生命退散<br><code>AttributeType::DISP_LIVING</code>](Analysis-AttributeType-DISP_LIVING) | モンスター制御 / Monster utility | - | `effect_monster_disp_living()` | - | - | - |
| 72 | [ロケット<br><code>AttributeType::ROCKET</code>](Analysis-AttributeType-ROCKET) | ダメージ / Damage | `effect_player_rocket()` | `effect_monster_rocket()` | ○ | - | `0x0F` |
| 73 | [放射性廃棄物<br><code>AttributeType::NUKE</code>](Analysis-AttributeType-NUKE) | ダメージ / Damage | `effect_player_nuke()` | `effect_monster_nuke()` | ○ | - | `mh_attr(rng, 2)` |
| 74 | [守りのルーン生成<br><code>AttributeType::MAKE_RUNE_PROTECTION</code>](Analysis-AttributeType-MAKE_RUNE_PROTECTION) | 地形 / Feature | - | - | ○ | - | - |
| 75 | [モンスター拘束<br><code>AttributeType::STASIS</code>](Analysis-AttributeType-STASIS) | モンスター制御 / Monster utility | - | `effect_monster_stasis()` | - | - | - |
| 76 | [壁生成<br><code>AttributeType::STONE_WALL</code>](Analysis-AttributeType-STONE_WALL) | 地形 / Feature | - | - | ○ | - | - |
| 77 | [死の光線<br><code>AttributeType::DEATH_RAY</code>](Analysis-AttributeType-DEATH_RAY) | 精神・呪い / Mind or curse | `effect_player_death_ray()` | `effect_monster_death_ray()` | ○ | - | `0x07` |
| 78 | [朦朧<br><code>AttributeType::STUN</code>](Analysis-AttributeType-STUN) | モンスター制御 / Monster utility | - | `effect_monster_stun()` | - | - | - |
| 79 | [聖なる炎<br><code>AttributeType::HOLY_FIRE</code>](Analysis-AttributeType-HOLY_FIRE) | ダメージ / Damage | `effect_player_holy_fire()` | `effect_monster_holy_fire()` | ○ | ○ | `0x00` |
| 80 | [地獄の劫火<br><code>AttributeType::HELL_FIRE</code>](Analysis-AttributeType-HELL_FIRE) | ダメージ / Damage | `effect_player_hell_fire()` | `effect_monster_hell_fire()` | ○ | ○ | `0x00` |
| 81 | [分解<br><code>AttributeType::DISINTEGRATE</code>](Analysis-AttributeType-DISINTEGRATE) | ダメージ / Damage | `effect_player_disintegration()` | `effect_monster_disintegration()` | ○ | ○ | `0x05` |
| 82 | [モンスター魅了<br><code>AttributeType::CHARM</code>](Analysis-AttributeType-CHARM) | モンスター制御 / Monster utility | - | `effect_monster_charm()` | - | - | - |
| 83 | [アンデッド支配<br><code>AttributeType::CONTROL_UNDEAD</code>](Analysis-AttributeType-CONTROL_UNDEAD) | モンスター制御 / Monster utility | - | `effect_monster_control_undead()` | - | - | - |
| 84 | [動物支配<br><code>AttributeType::CONTROL_ANIMAL</code>](Analysis-AttributeType-CONTROL_ANIMAL) | モンスター制御 / Monster utility | - | `effect_monster_control_animal()` | - | - | - |
| 85 | [精神攻撃<br><code>AttributeType::PSI</code>](Analysis-AttributeType-PSI) | 精神・呪い / Mind or curse | - | `effect_monster_psi()` | ○ | - | `0x09` |
| 86 | [精神吸収<br><code>AttributeType::PSI_DRAIN</code>](Analysis-AttributeType-PSI_DRAIN) | 精神・呪い / Mind or curse | - | `effect_monster_psi_drain()` | ○ | - | `0x09` |
| 87 | [念動力<br><code>AttributeType::TELEKINESIS</code>](Analysis-AttributeType-TELEKINESIS) | 精神・呪い / Mind or curse | - | `effect_monster_telekinesis()` | ○ | - | `0x09` |
| 88 | [施錠<br><code>AttributeType::JAM_DOOR</code>](Analysis-AttributeType-JAM_DOOR) | 地形 / Feature | - | - | ○ | - | - |
| 89 | [精神支配<br><code>AttributeType::DOMINATION</code>](Analysis-AttributeType-DOMINATION) | モンスター制御 / Monster utility | - | `effect_monster_domination()` | ○ | - | `0x09` |
| 90 | [善良退散<br><code>AttributeType::DISP_GOOD</code>](Analysis-AttributeType-DISP_GOOD) | モンスター制御 / Monster utility | - | `effect_monster_disp_good()` | - | - | - |
| 91 | [魔力吸収<br><code>AttributeType::DRAIN_MANA</code>](Analysis-AttributeType-DRAIN_MANA) | 精神・呪い / Mind or curse | `effect_player_drain_mana()` | `effect_monster_drain_mana()` | ○ | - | `0x09` |
| 92 | [精神攻撃<br><code>AttributeType::MIND_BLAST</code>](Analysis-AttributeType-MIND_BLAST) | 精神・呪い / Mind or curse | `effect_player_mind_blast()` | `effect_monster_mind_blast()` | ○ | - | `0x09` |
| 93 | [脳攻撃<br><code>AttributeType::BRAIN_SMASH</code>](Analysis-AttributeType-BRAIN_SMASH) | 精神・呪い / Mind or curse | `effect_player_brain_smash()` | `effect_monster_brain_smash()` | ○ | - | `0x09` |
| 94 | [軽傷の呪い<br><code>AttributeType::CAUSE_1</code>](Analysis-AttributeType-CAUSE_1) | 精神・呪い / Mind or curse | `effect_player_curse_1()` | `effect_monster_curse_1()` | ○ | - | `0x0E` |
| 95 | [重傷の呪い<br><code>AttributeType::CAUSE_2</code>](Analysis-AttributeType-CAUSE_2) | 精神・呪い / Mind or curse | `effect_player_curse_2()` | `effect_monster_curse_2()` | ○ | - | `0x0E` |
| 96 | [致命傷の呪い<br><code>AttributeType::CAUSE_3</code>](Analysis-AttributeType-CAUSE_3) | 精神・呪い / Mind or curse | `effect_player_curse_3()` | `effect_monster_curse_3()` | ○ | - | `0x0E` |
| 97 | [秘孔を突く<br><code>AttributeType::CAUSE_4</code>](Analysis-AttributeType-CAUSE_4) | 精神・呪い / Mind or curse | `effect_player_curse_4()` | `effect_monster_curse_4()` | ○ | - | `0x0E` |
| 98 | [破滅の手<br><code>AttributeType::HAND_DOOM</code>](Analysis-AttributeType-HAND_DOOM) | 精神・呪い / Mind or curse | `effect_player_hand_doom()` | `effect_monster_hand_doom()` | ○ | - | `0x07` |
| 99 | [捕獲<br><code>AttributeType::CAPTURE</code>](Analysis-AttributeType-CAPTURE) | モンスター制御 / Monster utility | - | `effect_monster_capture()` | ○ | - | `0x0E` |
| 100 | [死者復活<br><code>AttributeType::ANIM_DEAD</code>](Analysis-AttributeType-ANIM_DEAD) | モンスター制御 / Monster utility | - | - | - | ○ | - |
| 101 | [生命魅了<br><code>AttributeType::CHARM_LIVING</code>](Analysis-AttributeType-CHARM_LIVING) | モンスター制御 / Monster utility | - | `effect_monster_charm_living()` | - | - | - |
| 102 | [鑑定<br><code>AttributeType::IDENTIFY</code>](Analysis-AttributeType-IDENTIFY) | その他 / Other | - | - | ○ | ○ | `0x01` |
| 103 | [白兵攻撃<br><code>AttributeType::ATTACK</code>](Analysis-AttributeType-ATTACK) | 内部処理 / Internal | - | `do_cmd_attack()` | ○ | - | `0x0F` |
| 104 | [円月<br><code>AttributeType::ENGETSU</code>](Analysis-AttributeType-ENGETSU) | モンスター制御 / Monster utility | - | `effect_monster_engetsu()` | - | - | - |
| 105 | [抹殺<br><code>AttributeType::GENOCIDE</code>](Analysis-AttributeType-GENOCIDE) | モンスター制御 / Monster utility | - | `effect_monster_genocide()` | - | - | - |
| 106 | [撮影<br><code>AttributeType::PHOTO</code>](Analysis-AttributeType-PHOTO) | モンスター制御 / Monster utility | - | `effect_monster_photo()` | - | - | `0x06` |
| 107 | [悪魔支配<br><code>AttributeType::CONTROL_DEMON</code>](Analysis-AttributeType-CONTROL_DEMON) | モンスター制御 / Monster utility | - | `effect_monster_control_demon()` | - | - | - |
| 108 | [溶岩流<br><code>AttributeType::LAVA_FLOW</code>](Analysis-AttributeType-LAVA_FLOW) | 地形 / Feature | - | - | ○ | - | - |
| 109 | [血の呪い<br><code>AttributeType::BLOOD_CURSE</code>](Analysis-AttributeType-BLOOD_CURSE) | 精神・呪い / Mind or curse | - | `effect_monster_nothing()` | - | - | - |
| 110 | [シーカーレイ<br><code>AttributeType::SEEKER</code>](Analysis-AttributeType-SEEKER) | ダメージ / Damage | `effect_player_mana()` | `effect_monster_nothing()` | ○ | ○ | `0x0E` |
| 111 | [スーパーレイ<br><code>AttributeType::SUPER_RAY</code>](Analysis-AttributeType-SUPER_RAY) | ダメージ / Damage | `effect_player_mana()` | `effect_monster_nothing()` | ○ | ○ | `0x0E` |
| 112 | [星の癒し<br><code>AttributeType::STAR_HEAL</code>](Analysis-AttributeType-STAR_HEAL) | その他 / Other | - | `effect_monster_star_heal()` | - | - | - |
| 113 | [流水<br><code>AttributeType::WATER_FLOW</code>](Analysis-AttributeType-WATER_FLOW) | 地形 / Feature | - | - | ○ | - | - |
| 114 | [聖戦<br><code>AttributeType::CRUSADE</code>](Analysis-AttributeType-CRUSADE) | モンスター制御 / Monster utility | - | `effect_monster_crusade()` | - | - | - |
| 115 | [邪悪拘束<br><code>AttributeType::STASIS_EVIL</code>](Analysis-AttributeType-STASIS_EVIL) | モンスター制御 / Monster utility | - | `effect_monster_stasis()` | - | - | - |
| 116 | [創傷<br><code>AttributeType::WOUNDS</code>](Analysis-AttributeType-WOUNDS) | モンスター制御 / Monster utility | - | `effect_monster_wounds()` | - | - | - |
| 117 | [元素抹殺<br><code>AttributeType::E_GENOCIDE</code>](Analysis-AttributeType-E_GENOCIDE) | モンスター制御 / Monster utility | - | `effect_monster_elemental_genocide()` | - | - | - |
| 118 | [虚無<br><code>AttributeType::VOID_MAGIC</code>](Analysis-AttributeType-VOID_MAGIC) | ダメージ / Damage | `effect_player_void()` | `effect_monster_void()` | ○ | ○ | - |
| 119 | [深淵<br><code>AttributeType::ABYSS</code>](Analysis-AttributeType-ABYSS) | ダメージ / Damage | `effect_player_abyss()` | `effect_monster_abyss()` | ○ | - | - |
| 120 | [空腹<br><code>AttributeType::HUNGRY</code>](Analysis-AttributeType-HUNGRY) | その他 / Other | - | - | - | - | - |
| 121 | [プレイヤー射撃<br><code>AttributeType::PLAYER_SHOOT</code>](Analysis-AttributeType-PLAYER_SHOOT) | 内部処理 / Internal | - | - | - | - | - |
| 122 | [プレイヤー近接<br><code>AttributeType::PLAYER_MELEE</code>](Analysis-AttributeType-PLAYER_MELEE) | 内部処理 / Internal | - | - | - | - | - |
| 123 | [モンスター射撃<br><code>AttributeType::MONSTER_SHOOT</code>](Analysis-AttributeType-MONSTER_SHOOT) | 内部処理 / Internal | `effect_player_arrow()` | `effect_monster_nothing()` | - | - | - |
| 124 | [モンスター近接<br><code>AttributeType::MONSTER_MELEE</code>](Analysis-AttributeType-MONSTER_MELEE) | 内部処理 / Internal | `effect_player_missile()` | `effect_monster_nothing()` | - | - | - |

---

> 🤖 この解説ページは `tools/generate-wiki.mjs` により生成されています（出典: `src/effect/attribute-types.h`, `src/effect/effect-player-switcher.cpp`, `src/effect/effect-monster-switcher.cpp`, `src/effect/effect-feature.cpp`, `src/effect/effect-item.cpp`, `src/term/gameterm.cpp`）。**手動で編集しないでください** — 変更は次回の再生成で上書きされます。内容の修正は生成スクリプトを編集してください。
> 生成 / Generated: 2026-11-18 12:10 UTC · hengband `7d73047533` · `tools/generate-wiki.mjs`
