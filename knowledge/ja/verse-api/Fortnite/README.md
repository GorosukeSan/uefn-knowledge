# Fortnite（`/Fortnite.com`）の API 目次

> 要約: キャラクター、デバイス、アイテム、画面など、Fortniteに固有のVerseの型と関数の一覧です。`/Fortnite.com`の中を、モジュールごとに並べています。
> 対象: UEFN v44.10 ／ モジュール:

## `/Fortnite.com/Input`

## `/Fortnite.com/Input/Character`
- [モジュール直下](Character/README.md)（関数 0、値 11） — Fortniteがもともと持っている操作（ジャンプ、ダッシュ、射撃など）の入力アクションが入ったモジュールです。

## `/Fortnite.com/FortHealthPipeline`
- `fort_overshield_tag`（class） — Fortnite の「オーバーシールド」ヘルスプールを識別するタグ。`health_pool_tag` を継承する。
- `fort_shield_tag`（class） — Fortnite の「シールド」ヘルスプールを識別するタグ。`health_pool_tag` を継承する。
- `fort_health_tag`（class） — Fortnite の「体力」ヘルスプールを識別するタグ。`health_pool_tag` を継承する。
- [fort_overshield](fort_overshield/README.md)（class） — シールドのさらに外側にある「オーバーシールド」のプールです。
- [fort_shield](fort_shield/README.md)（class） — Fortniteのキャラクターの「シールド」にあたるプールです。
- [fort_health](fort_health/README.md)（class） — Fortniteのキャラクターの「体力」にあたるプールです。

## `/Fortnite.com/SceneGraphCameras`
- [fort_attach_to_entity_camera_modifier](fort_attach_to_entity_camera_modifier/README.md)（class） — カメラを、人や物の`entity`に付いていかせるモディファイアです。
- [fort_base_framing_camera_modifier](fort_base_framing_camera_modifier/README.md)（class） — 動く相手を画面の決まった位置に収め続けるモディファイアの、共通の設定です。
- [fort_camera_auto_rotate_direction](fort_camera_auto_rotate_direction/README.md)（enum） — カメラを自動で戻すときに、どの向きへ戻すかを表す列挙型です。
- [fort_auto_rotate_camera_modifier_settings](fort_auto_rotate_camera_modifier_settings/README.md)（class） — プレイヤーが視点を動かしていないときに、カメラの向きを自動で戻すための設定です。
- [fort_boom_arm_camera_modifier](fort_boom_arm_camera_modifier/README.md)（class） — カメラを腕の先に付けたように後ろへ引いて、プレイヤーの操作で周りを回せるようにするモディファイアです。
- [fort_camera_value_interpolation_settings](fort_camera_value_interpolation_settings/README.md)（class） — カメラの値を、目標へどう追いつかせるかを決める補間設定の基底クラスです。
- [fort_pop_value_camera_value_interpolation_settings](fort_pop_value_camera_value_interpolation_settings/README.md)（class） — 補間せずに、すぐ目標の値へ切り替える設定です。
- [fort_acceleration_deceleration_camera_value_interpolation_settings](fort_acceleration_deceleration_camera_value_interpolation_settings/README.md)（class） — 加速しながら動き出し、最高速を保ったあと、減速して止まる補間設定です。
- [fort_critical_damper_camera_value_interpolation_settings](fort_critical_damper_camera_value_interpolation_settings/README.md)（class） — 始めは速く追いかけ、目標に近づくとゆるやかになる補間設定です。
- [fort_infinite_impulse_response_camera_value_interpolation_settings](fort_infinite_impulse_response_camera_value_interpolation_settings/README.md)（class） — フィルターで値をなめらかにする補間設定です。
- [fort_double_infinite_impulse_response_camera_value_interpolation_settings](fort_double_infinite_impulse_response_camera_value_interpolation_settings/README.md)（class） — フィルターを二重に掛けて、とてもゆっくり動かす補間設定です。
- [fort_collision_push_camera_modifier](fort_collision_push_camera_modifier/README.md)（class） — カメラと対象の間に壁が入ったら、壁の手前まで近づけて、めり込みを防ぐモディファイアです。
- [fort_dolly_framing_camera_modifier](fort_dolly_framing_camera_modifier/README.md)（class） — カメラの向きはそのままで、横や縦に動いて相手を画面に収め続けるモディファイアです。
- [fort_field_of_view_camera_modifier](fort_field_of_view_camera_modifier/README.md)（class） — カメラの画角を途中で変えるモディファイアです。
- [fort_camera_offset_space](fort_camera_offset_space/README.md)（enum） — カメラをずらすときに、どの向きを基準にするかを表す列挙型です。
- [fort_offset_camera_modifier](fort_offset_camera_modifier/README.md)（class） — カメラの位置と向きを、決めた分だけずらすモディファイアです。
- [fort_panning_framing_camera_modifier](fort_panning_framing_camera_modifier/README.md)（class） — カメラの場所はそのままで、首を振って相手を画面に収め続けるモディファイアです。
- [fort_set_rotation_camera_modifier](fort_set_rotation_camera_modifier/README.md)（class） — カメラの向きを、決めた向きに置き換えるモディファイアです。
- [fort_set_translation_camera_modifier](fort_set_translation_camera_modifier/README.md)（class） — カメラの位置を、決めた場所に置き換えるモディファイアです。
- [fort_weighted_target_entity](fort_weighted_target_entity/README.md)（struct） — カメラに収めたいentityと、その重みの組です。

## `/Fortnite.com/Characters`
- [モジュール直下](Characters/README.md)（関数 2、値 0） — `agent`から、その人が操作しているキャラクターや、ダメージの「与えた人」として渡す値を取り出すモジュールです。
- [fort_boosted_jump_component](fort_boosted_jump_component/README.md)（class、関数 5） — ダッシュしながら崖の端で跳ぶと出る、勢いの付いた大ジャンプを調整する`component`です。
- [fort_crouch_component](fort_crouch_component/README.md)（class、関数 8） — しゃがんで動く速さを決め、しゃがんだことと立ったことを知らせてくれる`component`です。
- [fort_down_but_not_out_component](fort_down_but_not_out_component/README.md)（class、関数 7） — 倒されたときに、すぐ脱落せず、味方の助けを待つ「ダウン状態」を決める`component`です。
- [fort_glide_component](fort_glide_component/README.md)（class、関数 9） — グライダーの速さと、開ける高さ、空中での開き直しを決める`component`です。
- [fort_hurdle_component](fort_hurdle_component/README.md)（class、関数 5） — 柵のような低い障害物を、走る勢いのまま飛び越える動きを決める`component`です。
- [fort_jump_component](fort_jump_component/README.md)（class、関数 6） — ジャンプの勢いと、続けて跳んだときの弱まり方を変えられる`component`です。
- [fort_locomotion_component](fort_locomotion_component/README.md)（class、関数 10） — キャラクターの歩く速さ、走る速さ、空中での動かしやすさを変えられる`component`です。
- [fort_mantle_component](fort_mantle_component/README.md)（class、関数 5） — 壁の縁や高い段差に手を掛けて、よじ登る動きを決める`component`です。
- [fort_skydive_component](fort_skydive_component/README.md)（class、関数 10） — 空から落ちるときの速さと、横への動かしやすさを決める`component`です。
- [fort_slide_component](fort_slide_component/README.md)（class、関数 5） — スライディングの最高速と、滑り込みで敵に与えるダメージの有無を決める`component`です。
- [fort_sprint_component](fort_sprint_component/README.md)（class、関数 8） — ダッシュの速さ、減るエネルギー、ドアへの体当たりを決める`component`です。
- [fort_strafe_component](fort_strafe_component/README.md)（class、関数 4） — 体をカメラの向きか、決めた相手のほうへ向けたまま動かす`component`です。
- [fort_strafeable](fort_strafeable/README.md)（interface、関数 2） — 横歩きや後ろ歩きをどれくらい遅くするかを決めるインターフェースです。
- [fort_swim_component](fort_swim_component/README.md)（class、関数 4） — 泳ぐ速さを決め、水に入ったことと出たことを知らせてくれる`component`です。
- [fort_player_character](fort_player_character/README.md)（class） — プレイヤーのキャラクターを作り変えるときの、元になるプレハブです。
- `fort_cosmetic_component`（class） — Fortnite のコスメティック component。entity の cosmetic_component の代わりになる。fort_outfit_cosmetic_component などのサブクラスが、コスメティックの種類ごとのデータを追加する。
- `fort_cosmetic_loadout_component`（class） — この entity にリンクされた Fortnite キャラクターに、Fortnite のキャラクターカスタマイズ機能をすべて使ってロードアウトのアウトフィットを着せる。プレイヤーは自身のロードアウトの上からその場で着せ替えられ、ロードアウトは変更されない。fort_npc_component が出現させた NPC はその場で着せ替えられ、以後の出現時もそのアウトフィットを着る。この component は Fortnite キャラクターへのリンクが必要。
- [fort_cosmetic_prefab](fort_cosmetic_prefab/README.md)（class） — Fortniteのキャラクターに着ける見た目アイテムの、いちばん基本になるプレハブです。
- `fort_outfit_cosmetic`（class） — Fortnite のアウトフィット。fort_cosmetic_loadout_component が、その entity にリンクされた Fortnite キャラクターにこれを着せる。作るには、サブクラス化して、Styles の DefaultCosmeticStyle に、masculine_medium_outfit_template などの体型テンプレートを基にエディタで作ったプレハブを対応付ける。プレハブの基になったテンプレートが体型を決める。
- [creative_mannequin_outfit](creative_mannequin_outfit/README.md)（class） — Fortniteが用意している、マネキンの見た目のアウトフィットです。
- [masculine_medium_outfit_template](masculine_medium_outfit_template/README.md)（class） — 自作のアウトフィットを作るときの、「男性・標準体型」の土台になるプレハブです。
- [feminine_medium_outfit_template](feminine_medium_outfit_template/README.md)（class） — 自作のアウトフィットを作るときの、「女性・標準体型」の土台になるプレハブです。
- [masculine_large_outfit_template](masculine_large_outfit_template/README.md)（class） — 自作のアウトフィットを作るときの、「男性・大柄」の土台になるプレハブです。
- [feminine_large_outfit_template](feminine_large_outfit_template/README.md)（class） — 自作のアウトフィットを作るときの、「女性・大柄」の土台になるプレハブです。
- `fort_outfit_cosmetic_component`（class） — アウトフィットの Fortnite コスメティック component。ネイティブコード向けにアウトフィットの顔も保持する。
- [fort_outfit_cosmetic_prefab](fort_outfit_cosmetic_prefab/README.md)（class） — Fortniteのアウトフィットのプレハブです。
- [boar_mesh_component](boar_mesh_component/README.md)（class） — `boar_template`で出したイノシシの見た目のメッシュです。
- [chicken_mesh_component](chicken_mesh_component/README.md)（class） — `chicken_template`で出したニワトリの見た目のメッシュです。
- `guard_template`（class） — クリエイターがカスタマイズできるガードの entity プレハブ。
- [raptor_mesh_component](raptor_mesh_component/README.md)（class） — `raptor_template`で出したラプターの見た目のメッシュです。
- [wolf_mesh_component](wolf_mesh_component/README.md)（class） — `wolf_template`で出したオオカミの見た目のメッシュです。
- [fort_character](fort_character/README.md)（interface、関数 35） — プレイヤーやNPCが今動かしている体です。移動、固定、無敵、撃破の検知など、体に何かするときは、まず`agent`からこの型を取り出します。
- [stasis_args](stasis_args/README.md)（struct） — PutInStasisでキャラクターを止めるときに、何を許すかを選ぶ値です。

## `/Fortnite.com/Marketplace`
- [モジュール直下](Marketplace/README.md)（関数 10、値 8） — /UnrealEngine.com/Marketplaceへ移った販売のAPIの、古い呼び名です。

## `/Fortnite.com/Armory`
- [fort_multi_trace_weapon_component](fort_multi_trace_weapon_component/README.md)（class、関数 1） — ショットガンのように、1回で何発もまとめて撃つ銃のcomponentです。
- [fort_range_damage_multiplier](fort_range_damage_multiplier/README.md)（struct） — 「この距離なら威力は何倍」を1つ表すstructです。
- [fort_trace_weapon_component](fort_trace_weapon_component/README.md)（class、関数 37） — 銃の性能が全部入っているcomponentです。
- [fort_weapon_component](fort_weapon_component/README.md)（class、関数 1） — 銃の種類によらず共通の部分です。構えているか、しまっているかを調べるときに使います。
- `pistol_template`（class） — クリエイター側でカスタマイズできるピストルの `entity` プレハブ。
- `assault_rifle_template`（class） — クリエイター側でカスタマイズできるアサルトライフルの `entity` プレハブ。
- `sub_machine_gun_template`（class） — クリエイターがカスタマイズできるサブマシンガン用のエンティティプレハブ。
- `shotgun_template`（class） — クリエイターがカスタマイズできるショットガン用のエンティティプレハブ。
- [held_item_template](held_item_template/README.md)（class） — 手に持てる自作アイテムのプレハブの元です。拾う、持つ、見た目、アイテムとしての情報が最初からそろっています。

## `/Fortnite.com/Itemization`
- [fort_inventory_component](fort_inventory_component/README.md)（class、関数 1） — プレイヤーが最初から持っているインベントリ（武器、建築、素材など）に共通の型です。
- [fort_inventory_weapon_hotbar_component](fort_inventory_weapon_hotbar_component/README.md)（class、関数 1） — プレイヤーが持つ武器とガジェットのインベントリ（武器ホットバー）です。
- [fort_inventory_build_hotbar_component](fort_inventory_build_hotbar_component/README.md)（class） — 建築の道具（壁・床・階段・屋根）のインベントリです。
- [fort_inventory_harvest_tool_component](fort_inventory_harvest_tool_component/README.md)（class） — ツルハシを入れておく、1枠だけのインベントリです。
- [fort_inventory_trap_component](fort_inventory_trap_component/README.md)（class） — 設置するトラップのインベントリです。
- [fort_inventory_resources_component](fort_inventory_resources_component/README.md)（class） — 木材・石材・金属といった建築素材のインベントリです。
- [fort_inventory_ammo_component](fort_inventory_ammo_component/README.md)（class） — プレイヤーが持っている弾薬のインベントリです。
- [fort_inventory_currencies_component](fort_inventory_currencies_component/README.md)（class） — ゴールドのような通貨のインベントリです。
- [fort_character_pose_modifier](fort_character_pose_modifier/README.md)（class） — 自作アイテムを持ったときの構え方を選ぶための型です。
- [fort_item_owner_pose_modifier_component](fort_item_owner_pose_modifier_component/README.md)（class、関数 3） — アイテムを装備した人の構え方を変えるcomponentです。
- [fort_item_pickup_interactable_component](fort_item_pickup_interactable_component/README.md)（class、関数 9） — 置いてあるアイテムを、近づいて操作すると拾えるようにするcomponentです。

## `/Fortnite.com/Itemization/FortniteItemCategories`
- [モジュール直下](FortniteItemCategories/README.md)（関数 0、値 7） — アイテムの種類を表す値です。`item_component`の`Categories`に入れて使います。

## `/Fortnite.com/Itemization/FortniteRarities`
- [モジュール直下](FortniteRarities/README.md)（関数 0、値 7） — Fortniteのレアリティの値です。コモンからレジェンダリーに加えて、ミシックとエキゾチックがあります。

## `/Fortnite.com/FortPlayerUtilities`
- [モジュール直下](FortPlayerUtilities/README.md)（関数 6、値 0） — プレイヤーのリスポーン、ロビーへの移動、観戦の状態を扱う関数のモジュールです。

## `/Fortnite.com/Game`
- [モジュール直下](Game/README.md)（関数 1、値 0） — entityから、ラウンドの開始と終了を知らせてくれる`fort_round_manager`を取り出すモジュールです。
- [elimination_result](elimination_result/README.md)（struct） — `fort_character`の`EliminatedEvent`で届く、誰が誰を倒したかの記録です。
- [fort_round_manager](fort_round_manager/README.md)（interface、関数 2） — ラウンドの始まりと終わりを知らせ、今が何ラウンド目かを教えてくれる型です。
- [positional](positional/README.md)（interface、関数 2） — レベルの中で位置を持つ物に共通のインターフェースです。
- [healthful](healthful/README.md)（interface、関数 4） — 体力の今の値と上限を、読んだり直接決めたりするインターフェースです。
- [shieldable](shieldable/README.md)（interface、関数 6） — シールドの今の値と上限を、読んだり決めたりするインターフェースです。
- [damageable](damageable/README.md)（interface、関数 2） — ダメージを受けられる物に共通のインターフェースです。
- [healable](healable/README.md)（interface、関数 2） — 回復できる物に共通のインターフェースです。`fort_character`の体力を`Heal`で戻します。
- [damage_args](damage_args/README.md)（struct） — `Damage`に「誰が、何で、どれだけ」をまとめて渡すための構造体です。
- [damage_result](damage_result/README.md)（struct） — `DamagedEvent`で届く、1回分のダメージの内容です。
- [healing_args](healing_args/README.md)（struct） — `Heal`に「誰が、何で、どれだけ」をまとめて渡すための構造体です。
- [healing_result](healing_result/README.md)（struct） — 回復したときに届く、「誰が、誰を、どれだけ」の結果です。
- [game_action_instigator](game_action_instigator/README.md)（interface、関数 1） — ダメージや回復を起こした本人を表します。damage_resultなどで届くので、`agent`にしてから使います。
- `game_action_causer`（interface） — ダメージや回復などのゲームアクションイベントに渡せる Fortnite オブジェクト（プレイヤー・乗り物など）が実装するインターフェース。

## `/Fortnite.com/Playspaces`
- [モジュール直下](Playspaces/README.md)（関数 1、値 0） — Scene Graphのentityから、いま遊んでいる人の一覧やチームを持つ`fort_playspace`を取り出すモジュールです。
- [fort_playspace](fort_playspace/README.md)（interface、関数 8） — 今この島で遊んでいる人の一覧と、参加や退出の知らせをまとめて持っている型です。

## `/Fortnite.com/Teams`
- [team_attitude](team_attitude/README.md)（enum） — チームどうし、または2人の間柄です。味方、中立、敵のどれかになります。
- [fort_team_collection](fort_team_collection/README.md)（interface、関数 6） — 島のチームをまとめて持っている型です。誰がどのチームにいるかを調べる、チームを移す、味方か敵かを見分ける、はここから行います。

## `/Fortnite.com/Vehicles`
- [fort_vehicle](fort_vehicle/README.md)（interface、関数 17） — 車などの乗り物を表す型です。だれが乗っているか、燃料、速さが分かり、乗り降りやテレポートもさせられます。
- [fort_vehicle_seat](fort_vehicle_seat/README.md)（class、関数 2） — 乗り物の席1つ分です。座っている人を調べたり、席を選んで座らせたりできます。

## `/Fortnite.com/UI`
- [モジュール直下](UI/README.md)（関数 3、値 0） — Fortniteの見た目の文字・ボタン・スライダーと、標準HUDの要素を指す名前が入ったモジュールです。
- [text_button_base](text_button_base/README.md)（class、関数 3） — `button_loud`・`button_regular`・`button_quiet`の元になる型です。
- `button_loud`（class） — 目立つ大きなスタイルを適用したテキストボタン。`text_button_base` を継承する。
- `button_regular`（class） — 通常のスタイルを適用したテキストボタン。`text_button_base` を継承する。
- `button_quiet`（class） — 控えめなスタイルを適用したテキストボタン。`text_button_base` を継承する。
- [fort_hud_controller](fort_hud_controller/README.md)（interface、関数 6） — 体力バーやミニマップなど、Fortniteがもともと出しているHUDを、隠したり戻したりします。
- [hud_element_identifier](hud_element_identifier/README.md)（class） — 標準のHUDのうち、どの部分を出し入れするかを指す型。
- [slider_regular](slider_regular/README.md)（class、関数 9） — つまみを動かして数を選ばせる部品です。今の値が横に数字で出ます。
- [text_block](text_block/README.md)（class、関数 6） — 画面に文字を出す部品です。点数、残り時間、目標の表示など、Verseだけで作るHUDの文字はほとんどこれで足ります。

## `/Fortnite.com/UI/Map`
- [モジュール直下](Map/README.md)（関数 3、値 0） — ミニマップと全体マップを、Verseから人ごとに差し替えるためのモジュールです。
- [has_map_member_info](has_map_member_info/README.md)（interface） — Verseで差し替えた地図を、見る人ごとに違う拡大率や濃さで見せるための情報です。
- [map_layer](map_layer/README.md)（class、関数 5） — プレイヤーに見せる1枚の地図です。見せる相手・映す物・見た目・優先度をまとめて持ちます。
- [add_map_layer_error](add_map_layer_error/README.md)（class） — `AddMapLayer`で地図を登録できなかったときに返るエラーです。
- [remove_map_layer_error](remove_map_layer_error/README.md)（class） — `RemoveMapLayer`で外そうとした地図が、登録されていなかったときに返るエラーです。
- [map_source](map_source/README.md)（class） — 地図に「何を」「どの範囲で」映すかを表す型の、元になる型です。
- [map_capture_source](map_capture_source/README.md)（class） — 今のワールドを真上から写して、地図にします。
- [map_texture_source](map_texture_source/README.md)（class） — 用意した画像を地図にします。手描きの地図や、実際の景色とは違う見せ方をしたいときに使います。
- [map_material_source](map_material_source/README.md)（class） — マテリアルを地図にします。動く地図や、色を途中で変える地図を作れます。
- [map_shape](map_shape/README.md)（enum） — ミニマップの枠の形を選ぶ値です。map_appearanceの`Shape`に入れます。
- [map_rotation_mode](map_rotation_mode/README.md)（enum） — ミニマップを、プレイヤーの向きに合わせて回すかを選ぶ値です。
- [map_zoom](map_zoom/README.md)（class） — ミニマップの拡大の決め方を表す、元になる型です。
- [map_zoom_fixed](map_zoom_fixed/README.md)（class） — ミニマップを、決めた倍率で拡大します。数が大きいほど、近くだけが大きく映ります。
- [map_zoom_full_frame](map_zoom_full_frame/README.md)（class） — 地図の全体が、ミニマップの枠にちょうど収まるようにします。
- [map_appearance](map_appearance/README.md)（struct） — 地図の見た目をまとめた物です。拡大の度合い、形、回転、濃さを決めます。

## `/Fortnite.com/Progression`
- `fort_quest_category`（class） — Fortnite のクエスト UI 内のカテゴリ。`quest_category` を継承する抽象クラス。
- `fort_quest_collection`（class） — Fortnite のクエスト UI に表示されるクエストのコレクション。`has_description` を実装したクエストだけが表示される。`quest_collection` を継承する。

## `/Fortnite.com/Devices`
- [モジュール直下](Devices/README.md)（関数 4、値 1） — `/Fortnite.com/Devices`にある、どのデバイスにも属さない関数と値です。
- [bank_vault_interface](bank_vault_interface/README.md)（interface、関数 11） — 置き型の金庫と装甲輸送車の金庫を、同じコードで扱うための型です。
- [has_spire_functionality](has_spire_functionality/README.md)（interface、関数 6） — 大小のスパイアに共通する、出現・起動・破壊の操作をまとめたinterfaceです。
- [vfx_spawner_device](vfx_spawner_device/README.md)（class、関数 3） — 用意されたエフェクトを島に置き、Verseから出したり止めたりするデバイスです。
- [progress_device_state](progress_device_state/README.md)（enum） — progress_based_mesh_deviceが、進んでいるか、戻っているか、止まっているかを表す値です。
- [progress_based_mesh_device](progress_based_mesh_device/README.md)（class） — 進み具合に合わせてメッシュが切り替わるデバイスです。
- [vote_group_device](vote_group_device/README.md)（class、関数 6） — 投票1回分を受け持ち、受け付けを始めて、締め切って、勝った選択肢を決めるデバイスです。
- [vote_option_interface](vote_option_interface/README.md)（interface、関数 5） — 投票グループから選択肢をまとめて取り出したときの、1つ分の型です。
- [vote_option_device](vote_option_device/README.md)（class、関数 5） — 投票の選択肢1つ分です。票を受け取り、数え、勝ったことを知らせます。
- [animated_mesh_device](animated_mesh_device/README.md)（class、関数 3） — スケルタルメッシュを置き、決めたアニメーションを再生するデバイスです。
- [automated_turret_device](automated_turret_device/README.md)（class、関数 17） — 近づいた相手を見つけて撃つ、据え置きの自動タレットです。
- [carryable_spawner_device](carryable_spawner_device/README.md)（class、関数 10） — 持ち運べる物を1つ出すデバイスです。拾う・落とす・投げる・ぶつかる・爆発する、のそれぞれをイベントで受け取れます。
- [map_controller_device](map_controller_device/README.md)（class、関数 6） — その場所に入った人の地図を、狭い範囲の拡大図などに切り替えるデバイスです。
- [reboot_van_device](reboot_van_device/README.md)（class、関数 3） — 倒された仲間をゲームに戻せるリブートバンです。
- [reboot_progress_decay_behavior](reboot_progress_decay_behavior/README.md)（enum） — リブートの途中で手を離したとき、進み具合がどう減るかを表す値です。
- [reboot_card_purchase_options](reboot_card_purchase_options/README.md)（class） — リブートカードを買うときの値段と条件をまとめたクラスです。
- [reboot_van_interface](reboot_van_interface/README.md)（interface、関数 3） — 置いてあるリブートバンと、乗って動かせるリブートバンに共通する操作です。
- [post_process_device](post_process_device/README.md)（class、関数 8） — 画面の色味やぼかしなどの効果を、プレイヤーごとに、なめらかに付けたり消したりするデバイスです。
- [advanced_storm_beacon_device](advanced_storm_beacon_device/README.md)（class、関数 2） — 何フェーズも続くストームの、1つのフェーズを調整するための目印です。
- [advanced_storm_controller_device](advanced_storm_controller_device/README.md)（class） — バトルロイヤルのように、何フェーズも続くストームを作るデバイスです。
- [basic_storm_controller_device](basic_storm_controller_device/README.md)（class） — 1フェーズだけのストームを作るデバイスです。
- [storm_controller_device](storm_controller_device/README.md)（class、関数 4） — ストームを作る・消す・置き場所を変える、という機能をまとめた親の型です。
- [accolades_device](accolades_device/README.md)（class、関数 3） — 島で遊んだ人に、バトルパスのXPを渡すデバイスです。
- [analytics_device](analytics_device/README.md)（class、関数 3） — 「ここまで進んだ」「これを使った」といった出来事を、分析用に記録するデバイスです。
- [campfire_device](campfire_device/README.md)（class、関数 5） — そばにいる人の体力を少しずつ回復する焚き火です。
- [item_remover_device](item_remover_device/README.md)（class、関数 3） — プレイヤーの持ち物からアイテムを取り除くデバイスです。
- [player_marker_device](player_marker_device/README.md)（class、関数 5） — プレイヤーに目印を付けて、ミニマップで追えるようにするデバイスです。
- [prop_mover_device](prop_mover_device/README.md)（class、関数 11） — 置いてあるプロップを、決めた距離だけまっすぐ動かすデバイスです。
- [real_time_clock_device](real_time_clock_device/README.md)（class、関数 2） — 現実の日時になったら合図を送るデバイスです。
- [switch_device](switch_device/README.md)（class、関数 22） — オンとオフの状態を覚えておくスイッチです。プレイヤーの操作でも、コードからでも切り替えられます。
- [volume_device](volume_device/README.md)（class、関数 2） — 範囲への出入りを知らせ、今だれが中にいるかも答えてくれるデバイスです。
- [audio_player_device](audio_player_device/README.md)（class、関数 9） — 効果音やBGMを鳴らすデバイスです。鳴らす音、大きさ、聞こえる範囲はデバイスの設定で決め、Verseからは「いつ、誰に」を決めます。
- [audio_mixer_device](audio_mixer_device/README.md)（class、関数 5） — 音の種類ごとの音量を、まとめて切り替えるデバイスです。
- [elimination_feed_device](elimination_feed_device/README.md)（class、関数 3） — 撃破の通知が流れる欄（エリミネーションフィード）に、自分で決めた文を流すデバイスです。
- [firefly_spawner_device](firefly_spawner_device/README.md)（class、関数 4） — 捕まえられるホタルを出すデバイスです。捕まえた人をVerseで受け取れます。
- [end_game_device](end_game_device/README.md)（class、関数 3） — 今のラウンドかゲーム全体を、好きなタイミングで終わらせるデバイスです。
- [input_trigger_device](input_trigger_device/README.md)（class、関数 6） — プレイヤーがキーやボタンを押したこと、離したことを、押していた秒数と一緒に受け取るデバイスです。
- [item_placer_device](item_placer_device/README.md)（class、関数 2） — 拾えるアイテムをワールドに置くデバイスです。
- [video_player_device](video_player_device/README.md)（class、関数 14） — Fortniteに用意された動画を、島に置いたスクリーンやプレイヤーの画面に流すデバイスです。
- [changing_booth_device](changing_booth_device/README.md)（class） — ゲームの途中でアウトフィットを着替えられるブースです。
- [customizable_light_device](customizable_light_device/README.md)（class、関数 8） — 島に置いた明かりを、ゲームの出来事に合わせて点けたり、暗くしたりするデバイスです。
- [prop_manipulator_device](prop_manipulator_device/README.md)（class、関数 9） — 範囲内や登録したプロップを、まとめて隠す・出す、減った耐久力を戻す、採れる資源を空にする・戻す、といったことができるデバイスです。
- [player_counter_device](player_counter_device/README.md)（class、関数 19） — 島や範囲の中にいるプレイヤーを数え、目標の人数と合っているかを知らせるデバイスです。
- [race_checkpoint_device](race_checkpoint_device/README.md)（class、関数 3） — レースのコースを作る通過点です。race_manager_deviceと組み合わせて使います。
- [race_manager_device](race_manager_device/README.md)（class、関数 4） — コースに並べたチェックポイントをまとめて、レースの開始・周回・ゴールを管理するデバイスです。
- [day_night_cycle_mode](day_night_cycle_mode/README.md)（enum） — day_sequence_deviceが、島の時刻をどう決めるかを表す列挙型です。
- [day_sequence_blend_mode](day_sequence_blend_mode/README.md)（enum） — day_sequence_deviceの効果を、範囲の境目でどうなじませるかを表す列挙型です。
- [day_sequence_device](day_sequence_device/README.md)（class、関数 5） — 時刻、太陽、霧、空、雲など、島全体の光と空気を決めるデバイスです。
- [skydome_device](skydome_device/README.md)（class、関数 2） — 空・太陽・雲・霧などの見た目を変えるデバイスです。
- [vfx_creator_device](vfx_creator_device/README.md)（class、関数 14） — 粒子の形や色を詳細パネルで決めて、自分のエフェクトを作るデバイスです。
- [gameplay_controls_device](gameplay_controls_device/README.md)（class、関数 6） — プレイヤーの操作方法を切り替えるデバイスの、共通の親です。
- `gameplay_controls_side_scroller_device`（class） — サイドスクローラー向けの操作に適応させるデバイス。`gameplay_controls_device` を継承する。
- `gameplay_controls_third_person_device`（class） — カメラの視点に合わせて操作を適応させるデバイス。`gameplay_controls_device` を継承する。
- [barrier_device](barrier_device/README.md)（class、関数 5） — プレイヤーの移動と銃弾を止める壁を作るデバイスです。
- [damage_volume_device](damage_volume_device/README.md)（class、関数 6） — 範囲の中にいるプレイヤー・乗り物・クリーチャーへ、一定の間隔でダメージを与え続けるデバイスです。
- [effect_volume_device](effect_volume_device/README.md)（class、関数 2） — 中に入った人や物に効果を与える、範囲型デバイスの共通の親です。
- [fire_volume_device](fire_volume_device/README.md)（class、関数 2） — 範囲の中の物に火が付くかどうかを決め、コードから火を付けたり消したりするデバイスです。
- [mutator_zone_device](mutator_zone_device/README.md)（class、関数 4） — 範囲の中だけ、重力や建築・武器の可否などのルールを変えるデバイスです。
- [skydive_volume_device](skydive_volume_device/README.md)（class、関数 4） — 入った人をスカイダイブの状態にして、風で押し上げたり運んだりする範囲を作るデバイスです。
- [player_spawner_device](player_spawner_device/README.md)（class、関数 3） — プレイヤーが島に出てくる場所を決めるデバイスです。
- [player_reference_device](player_reference_device/README.md)（class、関数 8） — プレイヤーを1人だけ覚えて、その人のホログラムと、撃破数などの成績を映すデバイスです。
- [disguise_device](disguise_device/README.md)（class、関数 8） — プレイヤーの見た目を、決めた姿に変えるデバイスです。
- [crowd_volume_device](crowd_volume_device/README.md)（class、関数 2） — 範囲の中に、声援を送る観客を出すデバイスです。
- [player_checkpoint_device](player_checkpoint_device/README.md)（class、関数 5） — 倒れたあとに復帰する場所を、人ごとに登録するデバイスです。
- [hiding_prop_device](hiding_prop_device/README.md)（class、関数 6） — プレイヤーが中に隠れられる置物です。隠れたまま、別の置物へ移動することもできます。
- [bouncer_device](bouncer_device/README.md)（class、関数 2） — 触れた人や乗り物を空中へ跳ね上げるデバイスです。
- [crash_pad_device](crash_pad_device/README.md)（class、関数 2） — 乗った人を高く跳ね上げ、落下ダメージからも守るクラッシュパッドです。
- [fishing_zone_device](fishing_zone_device/README.md)（class、関数 4） — 釣りができる場所を作るデバイスです。釣った人をVerseで受け取れます。
- [water_device](water_device/README.md)（class、関数 7） — 泳ぐ・釣りをする・ボートを走らせるための水場を作るデバイスです。
- [dance_mannequin_device](dance_mannequin_device/README.md)（class、関数 7） — 踊るキャラクターのホログラムを映すデバイスです。
- [creature_manager_device](creature_manager_device/README.md)（class、関数 2） — クリーチャーの体力・攻撃・速さなどを、種類ごとに変えるデバイスです。
- [creature_placer_device](creature_placer_device/README.md)（class、関数 3） — 決めた場所に、クリーチャーを1体出すデバイスです。
- [creature_spawner_device](creature_spawner_device/README.md)（class、関数 6） — クリーチャーの群れを、決めた間隔で波のように出し続けるデバイスです。
- [ai_patrol_path_device](ai_patrol_path_device/README.md)（class、関数 4） — guard_spawner_deviceが出したガードに歩かせる、見回りの道を作るデバイスです。
- [spire_spike_device](spire_spike_device/README.md)（class、関数 6） — 近づいた人をノックバックさせる柱です。壊すとアイテムを落とします。
- [skilled_interaction_device](skilled_interaction_device/README.md)（class、関数 9） — 動くゲージをちょうどよい所で止める、タイミング合わせのミニゲームを出すデバイスです。
- [gameplay_camera_device](gameplay_camera_device/README.md)（class、関数 6） — プレイヤーの視点を切り替えるカメラデバイスに共通する型です。
- [gameplay_camera_fixed_point_device](gameplay_camera_fixed_point_device/README.md)（class） — 決めた場所から写すカメラデバイスです。防犯カメラや、部屋ごとの固定視点を作れます。
- [gameplay_camera_first_person_device](gameplay_camera_first_person_device/README.md)（class） — プレイヤーを一人称の視点にするカメラデバイスです。
- [gameplay_camera_fixed_angle_device](gameplay_camera_fixed_angle_device/README.md)（class） — 決めた角度のままプレイヤーに付いていくカメラデバイスです。
- [gameplay_camera_orbit_device](gameplay_camera_orbit_device/README.md)（class） — 対象に付いていき、プレイヤーが手で周りを回せるカメラデバイスです。
- [service_station_device](service_station_device/README.md)（class、関数 10） — 乗り入れた乗り物に、給油と修理を自動で行う整備所です。
- [character_device](character_device/README.md)（class、関数 5） — キャラクターの姿をしたマネキンを1体置き、話しかけられたり、エモートをさせたりするデバイスです。
- [item_shop_device](item_shop_device/README.md)（class、関数 2） — 作動させると、Fortniteのアイテムショップを開けるデバイスです。
- [chair_device](chair_device/README.md)（class、関数 9） — プレイヤーが座れる椅子です。誰が座っているかを調べたり、コードから座らせたり、立てないようにしたりできます。
- [hud_controller_device](hud_controller_device/README.md)（class、関数 6） — 体力バーやミニマップなど、画面の標準の表示を、チームやクラスごとに隠したり出したりするデバイスです。
- [vehicle_mod_box_spawner_device](vehicle_mod_box_spawner_device/README.md)（class、関数 27） — 車で突っ込むと改造パーツ（MOD）が付く箱を出すデバイスです。
- [vehicle_mod_box_settings](vehicle_mod_box_settings/README.md)（class、関数 1） — 車の改造パーツ（MOD）が入った箱の、色とアイコンを変えるための設定です。
- `vehicle_spawner_atk_device`（class） — `vehicle_spawner_device` を継承し、ATK（オールテレインカート）を設定してスポーンさせるデバイス。
- [vehicle_spawner_baller_device](vehicle_spawner_baller_device/README.md)（class、関数 1） — Baller（ボーラー）を出すデバイスです。
- `vehicle_spawner_pickup_truck_device`（class） — `vehicle_spawner_device` を継承し、ピックアップトラックを設定してスポーンさせるデバイス。
- `vehicle_spawner_biplane_device`（class） — `vehicle_spawner_device` を継承し、Stormwing 複葉機を設定してスポーンさせるデバイス。
- `vehicle_spawner_boat_device`（class） — `vehicle_spawner_device` を継承し、ボートを設定してスポーンさせるデバイス。
- `vehicle_spawner_cannon_device`（class） — `vehicle_spawner_device` を継承し、キャノンを設定してスポーンさせるデバイス。
- `vehicle_spawner_driftboard_device`（class） — `vehicle_spawner_device` を継承し、Driftboardを設定してスポーンさせるデバイス。
- `vehicle_spawner_big_rig_device`（class） — `vehicle_spawner_device` を継承し、Mudflap セミトラックを設定してスポーンさせるデバイス。
- `vehicle_spawner_sedan_device`（class） — `vehicle_spawner_device` を継承し、Prevalent セダンを設定してスポーンさせるデバイス。
- `vehicle_spawner_quadcrasher_device`（class） — `vehicle_spawner_device` を継承し、Quadcrasherを設定してスポーンさせるデバイス。
- `vehicle_spawner_shopping_cart_device`（class） — `vehicle_spawner_device` を継承し、ショッピングカートを設定してスポーンさせるデバイス。
- `vehicle_spawner_surfboard_device`（class） — `vehicle_spawner_device` を継承し、サーフボードを設定してスポーンさせるデバイス。
- `vehicle_spawner_taxi_device`（class） — `vehicle_spawner_device` を継承し、タクシーを設定してスポーンさせるデバイス。
- [vehicle_spawner_device](vehicle_spawner_device/README.md)（class、関数 5） — 車・バイク・ボートなど、乗り物を出すデバイスに共通の親クラスです。
- `vehicle_spawner_sports_car_device`（class） — `vehicle_spawner_device` を継承し、Whiplash スポーツカーを設定してスポーンさせるデバイス。
- [boost_pad_rocketracing_device](boost_pad_rocketracing_device/README.md)（class、関数 3） — 上を走ったRocket Racingの乗り物を加速させるパッドです。
- [player_movement_settings_device](player_movement_settings_device/README.md)（class、関数 9） — 走る・跳ぶなどの動き方の設定をひとまとめにして、好きなプレイヤーに付けたり外したりするデバイスです。
- [class_selector_ui_device](class_selector_ui_device/README.md)（class、関数 3） — プレイヤーにクラスを選ばせる画面を出すデバイスです。
- [popup_dialog_device](popup_dialog_device/README.md)（class、関数 11） — タイトル・説明・ボタンの付いたダイアログをプレイヤーの画面に出し、どのボタンが選ばれたかを受け取るデバイスです。
- [spawn_on_enable_behavior](spawn_on_enable_behavior/README.md)（enum） — スポナーを有効にした瞬間に、1体出すかどうかの設定です。
- [roly_poly_spawner_device](roly_poly_spawner_device/README.md)（class、関数 7） — 乗って転がれる生き物、ローリーポリーを出すデバイスです。
- [roly_poly](roly_poly/README.md)（class、関数 10） — roly_poly_spawner_deviceが出した、ローリーポリーそのものです。
- [nitro_hoop_device](nitro_hoop_device/README.md)（class、関数 10） — くぐった人や乗り物を加速させ、ニトロを与える炎のリングです。
- [conversation_device](conversation_device/README.md)（class、関数 11） — 会話グラフで作った会話を始め、選ばれた選択肢をVerseで受け取るデバイスです。
- [earth_sprite_device](earth_sprite_device/README.md)（class、関数 9） — 武器を渡すと、別の武器やアイテムと交換してくれるアーススプライトを出すデバイスです。
- [guard_spawner_accuracy](guard_spawner_accuracy/README.md)（enum） — ガードの射撃がどれくらい当たるかを選ぶ値です。
- [guard_spawner_visibility_range_restriction](guard_spawner_visibility_range_restriction/README.md)（enum） — ガードに見つかった後、遠くまで離れれば逃げ切れるかどうかを選ぶ値です。
- [guard_spawner_device](guard_spawner_device/README.md)（class、関数 16） — 見回りをして、見つけた相手を襲うガードを出すデバイスです。
- [wilds_plant_device](wilds_plant_device/README.md)（class、関数 6） — 爆発する実をつける植物を出すデバイスです。実は、その場で爆発させることも、飛ばすこともできます。
- [grind_rail_device](grind_rail_device/README.md)（class、関数 5） — プレイヤーが乗って滑れるレールです。滑り始めと終わりが分かり、色もVerseから変えられます。
- [vine_rail_device](vine_rail_device/README.md)（class、関数 4） — ツタの見た目をしたグラインドレールです。
- [npc_spawner_device](npc_spawner_device/README.md)（class、関数 8） — NPCを出すデバイスです。出すNPCはキャラクター定義のアセットで決め、Verseからは出す時と場所、片付けを操作します。
- [sentry_device](sentry_device/README.md)（class、関数 10） — 置いた場所を守り、近づいたプレイヤーを攻撃するボットを出すデバイスです。
- [nitro_barrel_spawner_device](nitro_barrel_spawner_device/README.md)（class、関数 10） — 飛ばすと爆発し、周りの人や物にニトロを与える樽を出すデバイスです。
- [rift_point_volume_device](rift_point_volume_device/README.md)（class、関数 5） — 爆弾を設置する側と解除する側に分かれて戦う、設置場所のデバイスです。
- [down_but_not_out_device](down_but_not_out_device/README.md)（class、関数 4） — 倒されてから脱落するまでの間の「ダウン」を扱うデバイスです。
- [healing_cactus_device](healing_cactus_device/README.md)（class、関数 4） — 実をつけるサボテンを出すデバイスです。実がはじけると、近くの人の体力が回復します。
- [wildlife_spawner_device](wildlife_spawner_device/README.md)（class、関数 19） — イノシシやオオカミのような動物を出すデバイスです。
- [emp_volume_hazard_rocketracing_device](emp_volume_hazard_rocketracing_device/README.md)（class、関数 3） — 範囲に入ったRocket Racingの乗り物を減速させる仕掛けです。
- [scout_spire_device](scout_spire_device/README.md)（class、関数 10） — 近づいた人をレーザーで撃つ、小型のスパイアです。
- [cinematic_sequence_device](cinematic_sequence_device/README.md)（class、関数 13） — シーケンサーで作った演出を、Verseから再生したり止めたりするデバイスです。
- [bank_vault_device](bank_vault_device/README.md)（class、関数 14） — 光る弱点を順番に壊していくと開く、金庫の扉です。
- [hero_chest_rank](hero_chest_rank/README.md)（enum） — hero_chest_deviceの宝箱の良さを表す値です。
- [hero_chest_device](hero_chest_device/README.md)（class、関数 13） — 壊せない宝箱です。鍵を全員分でも1人分でも掛け外しでき、ランクで中身が変わります。
- [overlord_spire_device](overlord_spire_device/README.md)（class、関数 13） — 4つのアビリティで攻めてくる、ボス級のスパイアです。
- [supply_drop_spawner_device](supply_drop_spawner_device/README.md)（class、関数 6） — 気球につるした補給箱を空から落とすデバイスです。
- `vehicle_spawner_octane_device`（class） — `vehicle_spawner_device` を継承し、Octane（ロケットブースト・ジャンプ・ドリフトに特化した軽量車両）を設定してスポーンさせるデバイス。
- `vehicle_spawner_hammerhead_choppa_device`（class） — `vehicle_spawner_device` を継承し、Hammerhead Choppaを設定してスポーンさせるデバイス。
- `vehicle_spawner_helicopter_device`（class） — `vehicle_spawner_device` を継承し、ヘリコプターを設定してスポーンさせるデバイス。
- `vehicle_spawner_heavy_turret_device`（class） — `vehicle_spawner_device` を継承し、対車両タレットを設定してスポーンさせるデバイス。
- `vehicle_spawner_siege_cannon_device`（class） — `vehicle_spawner_device` を継承し、攻城キャノンを設定してスポーンさせるデバイス。
- `vehicle_spawner_ufo_device`（class） — `vehicle_spawner_device` を継承し、UFOを設定してスポーンさせるデバイス。
- `vehicle_spawner_tank_device`（class） — `vehicle_spawner_device` を継承し、戦車を設定してスポーンさせるデバイス。
- `vehicle_spawner_armored_battle_bus_device`（class） — `vehicle_spawner_device` を継承し、装甲バトルバスを設定してスポーンさせるデバイス。
- `vehicle_spawner_dirtbike_device`（class） — `vehicle_spawner_device` を継承し、ダートバイクを設定してスポーンさせるデバイス。
- `vehicle_spawner_nitro_drifter_sedan_device`（class） — `vehicle_spawner_device` を継承し、Nitro Drifter セダンを設定してスポーンさせるデバイス。
- `vehicle_spawner_sportbike_device`（class） — `vehicle_spawner_device` を継承し、スポーツバイクを設定してスポーンさせるデバイス。
- `vehicle_spawner_valet_suv_device`（class） — `vehicle_spawner_device` を継承し、バレット SUVを設定してスポーンさせるデバイス。
- `vehicle_spawner_getaway_device`（class） — `vehicle_spawner_device` を継承し、GetAway カーを設定してスポーンさせるデバイス。
- `vehicle_spawner_war_bus_device`（class） — `vehicle_spawner_device` を継承し、ウォーバスを設定してスポーンさせるデバイス。
- [vehicle_spawner_drivable_reboot_van_device](vehicle_spawner_drivable_reboot_van_device/README.md)（class、関数 6） — 運転できるリブートバンを出すデバイスです。倒された味方をゲームに戻す機能を、走る車に載せたものです。
- `vehicle_spawner_xwing_device`（class） — `vehicle_spawner_device` を継承し、X-wingを設定してスポーンさせるデバイス。
- `vehicle_spawner_tie_fighter_device`（class） — `vehicle_spawner_device` を継承し、TIE ファイターを設定してスポーンさせるデバイス。
- `vehicle_spawner_n1_starfighter_device`（class） — `vehicle_spawner_device` を継承し、N-1 スターファイターを設定してスポーンさせるデバイス。
- `vehicle_spawner_armored_assault_tank_device`（class） — `vehicle_spawner_device` を継承し、装甲強襲戦車を設定してスポーンさせるデバイス。
- `vehicle_spawner_turbolaser_device`（class） — `vehicle_spawner_device` を継承し、ターボレーザータレットを設定してスポーンさせるデバイス。
- `vehicle_spawner_df9_device`（class） — `vehicle_spawner_device` を継承し、DF.9 タレットを設定してスポーンさせるデバイス。
- [vehicle_spawner_rocketracing_device](vehicle_spawner_rocketracing_device/README.md)（class） — Rocket Racingの車を出すデバイスです。
- [vehicle_spawner_armored_transport_device](vehicle_spawner_armored_transport_device/README.md)（class） — 荷台に金庫を積んだ装甲輸送車を出すデバイスです。
- [hive_stash_style](hive_stash_style/README.md)（enum） — hive_stash_deviceの中に何が見えるかを表す値です。
- [hive_stash_device](hive_stash_device/README.md)（class、関数 15） — 壊すかインタラクトして開ける、有機的な見た目の入れ物です。
- [physics_boulder_device](physics_boulder_device/README.md)（class、関数 3） — 台座に載った岩を、転がしてぶつける仕掛けです。
- [physics_object_base_device](physics_object_base_device/README.md)（class） — 転がる岩や倒れる木など、物理で動く仕掛けに共通する親の型です。
- [physics_tree_device](physics_tree_device/README.md)（class、関数 3） — 切り倒せる木です。倒れた丸太が、人・乗り物・クリーチャー・建物にダメージを与えます。
- [stat_creator_device](stat_creator_device/README.md)（class、関数 9） — スコアボードに出る自作の数値（経験値、集めた宝石など）を作るデバイスです。
- [stat_powerup_device](stat_powerup_device/README.md)（class、関数 2） — 拾った人のスタット（得点などの数値）を増やしたり減らしたりするパワーアップです。
- [health_powerup_device](health_powerup_device/README.md)（class、関数 2） — 拾った人の体力やシールドを回復するパワーアップです。
- [air_vent_device](air_vent_device/README.md)（class、関数 3） — 人や乗り物、物を上空へ吹き上げるデバイスです。
- [attribute_evaluator_device](attribute_evaluator_device/README.md)（class、関数 1） — プレイヤーが条件（撃破数やスコアなど）を満たしているかを調べ、合格と不合格に分けて知らせるデバイスです。
- [ball_spawner_device](ball_spawner_device/README.md)（class、関数 2） — 転がしたり蹴ったりできるボールを出すデバイスです。
- [base_item_spawner_device](base_item_spawner_device/README.md)（class、関数 2） — アイテムを出すデバイスに共通する親の型です。
- [beacon_device](beacon_device/README.md)（class、関数 5） — 次に行く場所を、島の中に見える目印やHUDのマーカーで示すデバイスです。
- [billboard_device](billboard_device/README.md)（class、関数 8） — 島の中の看板に、好きな文を出すデバイスです。
- [button_device](button_device/README.md)（class、関数 8） — プレイヤーが近づいて操作すると、押した人を知らせてくれるボタンです。
- [capture_area_device](capture_area_device/README.md)（class、関数 17） — チームで取り合う陣地や、物を届ける納品所を作るデバイスです。
- [capture_item_spawner_device](capture_item_spawner_device/README.md)（class、関数 2） — 旗のような「奪い合う物」を1つ出し、拾われた・落とされた・運び終わったを知らせるデバイスです。
- [channel_device](channel_device/README.md)（class、関数 1） — 受け取った合図を、そのままつないだデバイスへ流す中継役です。
- [class_and_team_selector_device](class_and_team_selector_device/README.md)（class、関数 6） — プレイヤーのクラスやチームを、エディタで決めておいた行き先に切り替えるデバイスです。
- [class_designer_device](class_designer_device/README.md)（class、関数 2） — クラス（体力・移動・初めの持ち物などをまとめた役割）を作り、誰がそのクラスなのかを調べられるデバイスです。
- [collectible_object_device](collectible_object_device/README.md)（class、関数 4） — コインや宝石のような、触れると取れる物を島に置き、取った人を知らせるデバイスです。
- [color_changing_tiles_device](color_changing_tiles_device/README.md)（class、関数 6） — プレイヤーが触れると色が変わるタイルです。
- [conditional_button_device](conditional_button_device/README.md)（class、関数 16） — 決まったアイテムを必要な数だけ持っている人が押せるボタンです。
- [damage_amplifier_powerup_device](damage_amplifier_powerup_device/README.md)（class、関数 2） — 拾った人の与えるダメージを、しばらくの間だけ何倍かにするパワーアップです。
- [elimination_manager_device](elimination_manager_device/README.md)（class） — プレイヤーなどが倒されたときにアイテムを落とし、倒した人と倒された人を別々のイベントで知らせるデバイスです。
- `experience_settings_device`（class） — ゲームモードの大まかなプロパティをカスタマイズするデバイス。
- [explosive_device](explosive_device/README.md)（class、関数 4） — 壊されるか、コードから起爆すると爆発し、まわりにダメージを与えるデバイスです。
- [fuel_pump_device](fuel_pump_device/README.md)（class、関数 4） — 乗り物に燃料を入れる給油機です。燃料が空になったことを知り、入れ直せます。
- [grind_powerup_device](grind_powerup_device/README.md)（class） — どんな表面でも滑れるようにするパワーアップです。
- `holoscreen_device`（class） — 時計などの用意された画像を表示するホログラム画面を作るデバイス。
- [hud_message_device](hud_message_device/README.md)（class、関数 6） — 画面に短いメッセージを出すデバイスです。全員にも1人だけにも出せて、文と表示時間は呼ぶたびに変えられます。
- [item_granter_device](item_granter_device/README.md)（class、関数 14） — 登録しておいたアイテムを、Verseから選んだプレイヤーに渡すデバイスです。
- [item_spawner_device](item_spawner_device/README.md)（class、関数 6） — 登録したアイテムをその場に出し、拾われたら時間をおいてまた出すデバイスです。
- [lock_device](lock_device/README.md)（class、関数 6） — ドアの鍵と開け閉めをVerseから操作するデバイスです。
- [map_indicator_device](map_indicator_device/README.md)（class、関数 4） — ミニマップと全体マップに、目印や場所の名前を出すデバイスです。
- [matchmaking_portal_device](matchmaking_portal_device/README.md)（class、関数 2） — プレイヤーを別の島へ送るポータルです。Verseでできるのは、有効と無効の切り替えだけです。
- [movement_modulator_speed](movement_modulator_speed/README.md)（class） — プレイヤーや乗り物を何倍の速さに、何秒間するかの設定です。
- [movement_modulator_impulse](movement_modulator_impulse/README.md)（class） — プレイヤーを前や上へ飛ばす力の設定です。`movement_modulator_device`の`Impulse`に入れます。
- [movement_modulator_device](movement_modulator_device/README.md)（class、関数 7） — 踏んだ人や乗り物を、しばらく速くしたり、前や上へ飛ばしたりするデバイスです。
- [objective_device](objective_device/README.md)（class、関数 14） — 壊す・守る対象になる物を置くデバイスです。体力を持ち、Verseから増減や無敵の切り替えができます。
- [perception_trigger_device](perception_trigger_device/README.md)（class、関数 4） — 視線で作動するトリガーです。「プレイヤーがデバイスを見た」と「デバイスからプレイヤーが見えた」を、別々に受け取れます。
- [pinball_bumper_device](pinball_bumper_device/README.md)（class、関数 3） — 当たった人を弾き飛ばすバンパーです。ダメージや得点も付けられます。
- [pinball_flipper_device](pinball_flipper_device/README.md)（class、関数 3） — 触れた人を打ち出す、回転する板です。ダメージや得点も付けられます。
- [powerup_device](powerup_device/README.md)（class、関数 10） — 拾うと効果が付くパワーアップに共通する、出す・消す・効果の時間・直接付ける、をまとめた親の型です。
- [prop_o_matic_manager_device](prop_o_matic_manager_device/README.md)（class、関数 7） — 物に化ける武器「Prop-O-Matic」のルールを決めるデバイスです。
- [prop_spawner_base_device](prop_spawner_base_device/README.md)（class、関数 4） — 決まった物を出したり、出した分をまとめて消したりするデバイスの親の型です。
- [pulse_trigger_device](pulse_trigger_device/README.md)（class、関数 12） — 床を進む波（パルス）を出して、当たった人にダメージを与えるデバイスです。
- [radio_device](radio_device/README.md)（class、関数 7） — Fortniteに用意された曲を流すラジオです。
- [rng_device](rng_device/README.md)（class、関数 4） — サイコロのように数を1つ選び、当たりか外れかを知らせるデバイスです。
- [round_settings_device](round_settings_device/README.md)（class、関数 7） — ラウンドの始まりを知らせ、勝ったチームを決めてラウンドを終わらせ、途中参加の受け付けも切り替えられるデバイスです。
- [score_manager_device](score_manager_device/README.md)（class、関数 10） — プレイヤーのスコアに点を入れるデバイスです。
- [shooting_range_target_device](shooting_range_target_device/README.md)（class、関数 7） — 起き上がったり倒れたりする、射撃の的です。当たったことや、中心に当たったことを知らせてくれます。
- [shooting_range_target_track_device](shooting_range_target_track_device/README.md)（class、関数 13） — レールの上を左右に動く、射撃の的です。
- [support_a_creator_device](support_a_creator_device/README.md)（class） — クリエイターサポートの画面を開くためのデバイスでした。
- `sword_in_the_stone_device`（class） — 島に Infinity Blade を設置するデバイス。設置すると、チームに関係なくすべてのプレイヤーが入手できる。
- [team_settings_and_inventory_device](team_settings_and_inventory_device/README.md)（class、関数 6） — 1つのチームを受け持ち、そのチームの撃破・出現・リスポーン切れを知らせ、ラウンドの勝ちも決められるデバイスです。
- [teleporter_device](teleporter_device/README.md)（class、関数 8） — プレイヤーや小道具を、離れた場所へ瞬時に移すデバイスです。
- [timed_objective_device](timed_objective_device/README.md)（class、関数 10） — 爆弾の設置と解除のように、始めたタイマーを止められるか、間に合わずに完了するかを争う目標を作るデバイスです。
- [timer_device](timer_device/README.md)（class、関数 23） — 制限時間のカウントダウンや、かかった時間の計測ができるタイマーです。
- [tracker_device](tracker_device/README.md)（class、関数 23） — 「薬草を3つ集める」のような目標を人ごとに割り当て、進み具合をHUDに出し、達成を知らせるデバイスです。
- [trick_tile_device](trick_tile_device/README.md)（class、関数 10） — 触れると、付いている床や壁のタイルが消える罠です。
- [trigger_base_device](trigger_base_device/README.md)（class、関数 10） — トリガーの仲間に共通する、回数の上限・待ち時間・遅れをまとめた親の型です。
- [trigger_device](trigger_device/README.md)（class、関数 1） — 人が踏んだとき、またはコードから鳴らしたときに、つないだ相手へ合図を送るデバイスです。
- [vending_machine_device](vending_machine_device/README.md)（class、関数 4） — 並べたアイテムを、資源と引き換えに出す自動販売機です。
- [visual_effect_powerup_device](visual_effect_powerup_device/README.md)（class） — 拾った人の体を光らせたり、輪郭線を付けたりするパワーアップです。
- [signal_remote_manager_device](signal_remote_manager_device/README.md)（class、関数 2） — 信号リモコン（*Signal Remote*）というアイテムのボタンが押されたことを受け取るデバイスです。
- [creative_device](creative_device/README.md)（class、関数 18） — 自分の仕掛けをVerseで書いて、レベルに置けるデバイスにするための基底クラスです。
- [creative_device_base](creative_device_base/README.md)（class、関数 1） — ボタンやトリガーなどのデバイスと、自分で書くcreative_deviceに共通する親のクラスです。
- [creative_device_asset](creative_device_asset/README.md)（class） — デバイスのアセットを表す内部用の型です。自分のコードで使うことはありません。
- [creative_object](creative_object/README.md)（class、関数 13） — デバイスとpropに共通する親のクラスです。
- [creative_object_interface](creative_object_interface/README.md)（interface、関数 2） — 位置とタグを調べられる物を表すinterfaceです。
- [creative_prop](creative_prop/README.md)（class、関数 19） — 島に置いた小道具（prop）をVerseから動かす型です。
- [creative_prop_asset](creative_prop_asset/README.md)（class） — コードから出すpropの「元になるアセット」を表す型です。
- [spawn_prop_result](spawn_prop_result/README.md)（enum） — SpawnPropで小道具を出せたかどうかと、出せなかった理由です。
- [device_ai_interaction_result](device_ai_interaction_result/README.md)（struct） — ガードや動物を出すデバイスのイベントで届く、「誰が、誰に」の組です。
- [carryable_spawner_agent_impact_result](carryable_spawner_agent_impact_result/README.md)（struct） — 持ち運べる物が人に当たったときの、当たった人・投げた人・ダメージの組です。
- [move_to_result](move_to_result/README.md)（enum） — 小物や仕掛けの`MoveTo`が、目的地まで動けたかを表す値です。

## `/Fortnite.com/Devices/Patchwork`
- [patchwork_device](patchwork_device/README.md)（class、関数 2） — 音楽を組み立てるPatchworkデバイス16種類の、共通の親クラス。
- `drum_sequencer_device`（class） — Patchwork デバイス向けのドラムのノートパターンを作るデバイス。`patchwork_device` を継承する。
- `lfo_modulator_device`（class） — 他の Patchwork デバイスの設定を、一定の繰り返しパターンで変化させるデバイス。`patchwork_device` を継承する。
- `speaker_device`（class） — Patchwork のオーディオを出力し、プレイヤーに聞かせるデバイス。`patchwork_device` を継承する。
- `distortion_effect_device`（class） — Patchwork のオーディオ入力に歪みエフェクトをかけるデバイス。`patchwork_device` を継承する。
- `music_manager_device`（class） — Patchwork デバイスが従う共通のテンポ・キー・タイムラインを提供するデバイス。`patchwork_device` を継承する。
- `instrument_player_device`（class） — Patchwork のノート入力を、楽器のサンプルで音にするデバイス。`patchwork_device` を継承する。
- `note_sequencer_device`（class） — Patchwork デバイス向けのメロディのノートパターンを作るデバイス。`patchwork_device` を継承する。
- `note_trigger_device`（class） — Patchwork のノート入力に応じて、他のデバイスへイベントを送るデバイス。`patchwork_device` を継承する。
- `omega_synthesizer_device`（class） — Patchwork のノート入力を、カスタマイズ可能な音の合成で音にするデバイス。`patchwork_device` を継承する。
- `value_setter_device`（class） — トリガーされたとき別の Patchwork デバイスの設定値を変更するデバイス。`patchwork_device` を継承する。
- `echo_effect_device`（class） — Patchwork のオーディオ入力にエコーエフェクトをかけるデバイス。`patchwork_device` を継承する。
- `step_modulator_device`（class） — 別の Patchwork デバイスの設定を、時間をかけて段階的に変化させるデバイス。`patchwork_device` を継承する。
- `drum_player_device`（class） — Patchwork のノート入力を、ドラムのサンプルで音にするデバイス。`patchwork_device` を継承する。
- `note_progressor_device`（class） — Patchwork のノート入力を、コード進行に従って移調するデバイス。`patchwork_device` を継承する。
- `cable_splitter_device`（class） — 有効と無効を切り替えられる。[patchwork_device](patchwork_device/README.md)を見る。
- `song_sync_device`（class） — 有効と無効を切り替えられる。[patchwork_device](patchwork_device/README.md)を見る。

## `/Fortnite.com/Devices/CreativeAnimation`
- [cubic_bezier_parameters](cubic_bezier_parameters/README.md)（struct） — 小道具の動きの加速と減速を、自分で決めるための4つの数です。
- [keyframe_delta](keyframe_delta/README.md)（struct） — 小道具の動きの1区間です。「今の場所から、どれだけ、何秒かけて動くか」を書きます。
- [animation_mode](animation_mode/README.md)（enum） — 小道具の動きを、1回で終わらせるか、往復させるか、繰り返すかの指定です。
- [animation_controller_state](animation_controller_state/README.md)（enum） — 小道具の動きが今どうなっているかです。animation_controllerの`GetState()`が返します。
- [await_next_keyframe_result](await_next_keyframe_result/README.md)（enum） — animation_controllerの`AwaitNextKeyframe()`が、どうして返ってきたかを表します。
- [animation_controller](animation_controller/README.md)（class、関数 7） — 小道具を、決めたとおりに動かします。往復する床、回る障害物、開く門などを、毎フレームの処理を書かずに作れます。

## `/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes`
- [モジュール直下](InterpolationTypes/README.md)（関数 0、値 5） — 小道具の動きの加速と減速を、よく使う5種類から選べるモジュールです。

## `/Fortnite.com/Items`
- [アイテムの一覧と渡し方](Items/README.md)（class 319 個） — 回復・弾・食べ物・カギなど、武器以外のアイテムのclass 319個の一覧と、プレイヤーに渡す方法。
- `Bandage_BR_PreSeason_Common`（class） — 旧版（レガシー）の `Bandage_BR_PreSeason_Common` アイテムを表す `entity` プレハブ。
- [CeilingZapper_BR_CH4MS1_Rare](CeilingZapper_BR_CH4MS1_Rare/README.md)（class） — 非推奨です。代わりに`CeilingZapper_OG_CH1S1_Rare`を使います。
- [CeilingZapper_BR_CH1S1_Rare](CeilingZapper_BR_CH1S1_Rare/README.md)（class） — 非推奨です。代わりに`CeilingZapper_OG_CH1S1_Rare`を使います。
- `ChugJug_BR_CH1S2_Legendary`（class） — 旧版（レガシー）の `ChugJug_BR_CH1S2_Legendary` アイテムを表す `entity` プレハブ。
- [Grenade_BR_CH4MS1_Common](Grenade_BR_CH4MS1_Common/README.md)（class） — 非推奨です。代わりに`Grenade_OG_CH1S1_Common`を使います。
- `MedKit_BR_PreSeason_Uncommon`（class） — 旧版（レガシー）の `MedKit_BR_PreSeason_Uncommon` アイテムを表す `entity` プレハブ。
- `ShieldPotion_BR_PreSeason_Rare`（class） — アイテム用のエンティティクラス `ShieldPotion_BR_PreSeason_Rare`（`entity` を継承）。レガシー版アイテムのプレハブにあたる。
- `SmallShieldPotion_BR_CH1S2_Uncommon`（class） — アイテム用のエンティティクラス `SmallShieldPotion_BR_CH1S2_Uncommon`（`entity` を継承）。レガシー版アイテムのプレハブにあたる。
- `SpeedBoostLow_Creative_V1_Uncommon`（class） — アイテム用のエンティティクラス `SpeedBoostLow_Creative_V1_Uncommon`（`entity` を継承）。レガシー版アイテムのプレハブにあたる。
- `SpeedBoostMedium_Creative_V1_Rare`（class） — アイテム用のエンティティクラス `SpeedBoostMedium_Creative_V1_Rare`（`entity` を継承）。レガシー版アイテムのプレハブにあたる。
- `SpeedBoostHigh_Creative_V1_Epic`（class） — アイテム用のエンティティクラス `SpeedBoostHigh_Creative_V1_Epic`（`entity` を継承）。レガシー版アイテムのプレハブにあたる。
- [WallDynamo_BR_CH4MS1_Rare](WallDynamo_BR_CH4MS1_Rare/README.md)（class） — 非推奨です。代わりに`WallDynamo_OG_CH1S1_Rare`を使います。
- [WallDynamo_BR_CH1S1_Rare](WallDynamo_BR_CH1S1_Rare/README.md)（class） — 非推奨です。代わりに`WallDynamo_OG_CH1S1_Rare`を使います。
- [telekineticon_hold_point](telekineticon_hold_point/README.md)（enum） — 離れてつかんだ物の、どこを持つかを選ぶ値です。
- [telekineticon_hold_orientation](telekineticon_hold_orientation/README.md)（enum） — 離れてつかんだ物の向きを、保つか、なりゆきに任せるかを選ぶ値です。
- [telekineticon_component](telekineticon_component/README.md)（class、関数 2） — 物を離れた所からつかんで持ち上げる道具のcomponentです。

## `/Fortnite.com/Weapons`
- [武器の一覧と渡し方](Weapons/README.md)（class 1133 個） — Fortniteの武器のclass 1133個の一覧と、プレイヤーに渡す方法。
- [BurstAssaultRifle_BR_CH4MS1_Common](BurstAssaultRifle_BR_CH4MS1_Common/README.md)（class） — 非推奨です。代わりに`BurstAssaultRifle_OG_CH1S1_Common`を使います。
- [BurstAssaultRifle_BR_CH4MS1_Uncommon](BurstAssaultRifle_BR_CH4MS1_Uncommon/README.md)（class） — 非推奨です。代わりに`BurstAssaultRifle_OG_CH1S1_Uncommon`を使います。
- [BurstAssaultRifle_BR_CH4MS1_Rare](BurstAssaultRifle_BR_CH4MS1_Rare/README.md)（class） — 非推奨です。代わりに`BurstAssaultRifle_OG_CH1S1_Rare`を使います。
- [BurstAssaultRifle_BR_CH4MS1_Epic](BurstAssaultRifle_BR_CH4MS1_Epic/README.md)（class） — 非推奨です。代わりに`BurstAssaultRifle_OG_CH1S1_Epic`を使います。
- [BurstAssaultRifle_BR_CH4MS1_Legendary](BurstAssaultRifle_BR_CH4MS1_Legendary/README.md)（class） — 非推奨です。代わりに`BurstAssaultRifle_OG_CH1S1_Legendary`を使います。
- `DragonsBreathShotgun_BR_CH2S5_Epic`（class） — 旧版（レガシー）の `DragonsBreathShotgun_BR_CH2S5_Epic` アイテムを表す `entity` プレハブ。
- `DragonsBreathShotgun_BR_CH2S5_Legendary`（class） — 旧版（レガシー）の `DragonsBreathShotgun_BR_CH2S5_Legendary` アイテムを表す `entity` プレハブ。
- `EightBitShotgun_BR_CH7S4_Common`（class） — 旧版（レガシー）の `EightBitShotgun_BR_CH7S4_Common` 武器を表す `entity` プレハブ。
- `EightBitShotgun_BR_CH7S4_Uncommon`（class） — 旧版（レガシー）の `EightBitShotgun_BR_CH7S4_Uncommon` 武器を表す `entity` プレハブ。
- `EightBitShotgun_BR_CH7S4_Rare`（class） — 旧版（レガシー）の `EightBitShotgun_BR_CH7S4_Rare` 武器を表す `entity` プレハブ。
- `EightBitShotgun_BR_CH7S4_Epic`（class） — 旧版（レガシー）の `EightBitShotgun_BR_CH7S4_Epic` 武器を表す `entity` プレハブ。
- `EightBitShotgun_BR_CH7S4_Legendary`（class） — 旧版（レガシー）の `EightBitShotgun_BR_CH7S4_Legendary` 武器を表す `entity` プレハブ。
- [GuidedMissile_BR_CH4MS1_Epic](GuidedMissile_BR_CH4MS1_Epic/README.md)（class） — 非推奨です。代わりに`GuidedMissile_OG_CH1S3_Epic`を使います。
- [GuidedMissile_BR_CH4MS1_Legendary](GuidedMissile_BR_CH4MS1_Legendary/README.md)（class） — 非推奨です。代わりに`GuidedMissile_OG_CH1S3_Legendary`を使います。
- `OverclockedEightBitShotgun_BR_CH7S4_Exotic`（class） — 旧版（レガシー）の `Overclocked8BitShotgun_BR_CH7S4_Exotic` 武器を表す `entity` プレハブ。
- [PumpShotgun_BR_CH4MS1_Common](PumpShotgun_BR_CH4MS1_Common/README.md)（class） — 非推奨です。代わりに`PumpShotgun_OG_CH1S1_Common`を使います。
- [PumpShotgun_BR_CH4MS1_Uncommon](PumpShotgun_BR_CH4MS1_Uncommon/README.md)（class） — 非推奨です。代わりに`PumpShotgun_OG_CH1S1_Uncommon`を使います。
- [PumpShotgun_BR_CH4MS1_Rare](PumpShotgun_BR_CH4MS1_Rare/README.md)（class） — 非推奨です。代わりに`PumpShotgun_OG_CH1S3_Rare`を使います。
- [PumpShotgun_BR_CH4MS1_Epic](PumpShotgun_BR_CH4MS1_Epic/README.md)（class） — 非推奨です。代わりに`PumpShotgun_OG_CH1S6_Epic`を使います。
- [PumpShotgun_BR_CH4MS1_Legendary](PumpShotgun_BR_CH4MS1_Legendary/README.md)（class） — 非推奨です。代わりに`PumpShotgun_OG_CH1S6_Legendary`を使います。
- [ExoticReconBow_BR_CH7S2_Exotic](ExoticReconBow_BR_CH7S2_Exotic/README.md)（class） — 非推奨です。代わりに`ReconBow_BR_CH7S2_Exotic`を使います。
- [Revolver_BR_CH4MS1_Common](Revolver_BR_CH4MS1_Common/README.md)（class） — 非推奨です。代わりに`Revolver_OG_CH1S1_Common`を使います。
- [Revolver_BR_CH4MS1_Uncommon](Revolver_BR_CH4MS1_Uncommon/README.md)（class） — 非推奨です。代わりに`Revolver_OG_CH1S1_Uncommon`を使います。
- [Revolver_BR_CH4MS1_Rare](Revolver_BR_CH4MS1_Rare/README.md)（class） — 非推奨です。代わりに`Revolver_OG_CH1S1_Rare`を使います。
- [Revolver_BR_CH4MS1_Epic](Revolver_BR_CH4MS1_Epic/README.md)（class） — 非推奨です。代わりに`Revolver_OG_CH1S1_Epic`を使います。
- [Revolver_BR_CH4MS1_Legendary](Revolver_BR_CH4MS1_Legendary/README.md)（class） — 非推奨です。代わりに`Revolver_OG_CH1S1_Legendary`を使います。
- [SubmachineGun_BR_CH4MS1_Common](SubmachineGun_BR_CH4MS1_Common/README.md)（class） — 非推奨です。代わりに`SubmachineGun_OG_CH1S1_Common`を使います。
- [SubmachineGun_BR_CH4MS1_Uncommon](SubmachineGun_BR_CH4MS1_Uncommon/README.md)（class） — 非推奨です。代わりに`SubmachineGun_OG_CH1S1_Uncommon`を使います。
- [SubmachineGun_BR_CH4MS1_Rare](SubmachineGun_BR_CH4MS1_Rare/README.md)（class） — 非推奨です。代わりに`SubmachineGun_OG_CH1S1_Rare`を使います。
- [VanguardBurstRifle_BR_CH7S3_Common](VanguardBurstRifle_BR_CH7S3_Common/README.md)（class） — 非推奨です。代わりに`SurgicalBurstRifle_BR_CH7S3_Common`を使います。
- [VanguardBurstRifle_BR_CH7S3_Uncommon](VanguardBurstRifle_BR_CH7S3_Uncommon/README.md)（class） — 非推奨です。代わりに`SurgicalBurstRifle_BR_CH7S3_Uncommon`を使います。
- [VanguardBurstRifle_BR_CH7S3_Rare](VanguardBurstRifle_BR_CH7S3_Rare/README.md)（class） — 非推奨です。代わりに`SurgicalBurstRifle_BR_CH7S3_Rare`を使います。
- [VanguardBurstRifle_BR_CH7S3_Epic](VanguardBurstRifle_BR_CH7S3_Epic/README.md)（class） — 非推奨です。代わりに`SurgicalBurstRifle_BR_CH7S3_Epic`を使います。
- [VanguardBurstRifle_BR_CH7S3_Legendary](VanguardBurstRifle_BR_CH7S3_Legendary/README.md)（class） — 非推奨です。代わりに`SurgicalBurstRifle_BR_CH7S3_Legendary`を使います。
- [Zapotron_OG_CH1S1_Legendary](Zapotron_OG_CH1S1_Legendary/README.md)（class） — 非推奨です。代わりに`Zapotron_OG_CH1S2_Legendary`を使います。

## `/Fortnite.com/LootPools`
- `fort_loot_pool_chest`（class） — 通常の Fortnite チェストのルートを抽選する `loot_pool`。
- `fort_loot_pool_chest_rare`（class） — 通常チェストが変化する上位版、レアなチェストのルートを抽選する `loot_pool`。
- `fort_loot_pool_ammo_box`（class） — Fortnite の弾薬ボックスのルートを抽選する `loot_pool`。
- `fort_loot_pool_ammo_box_rare`（class） — 弾薬ボックスが変化する上位版、レアな弾薬ボックスのルートを抽選する `loot_pool`。
- `fort_loot_pool_supply_drop`（class） — Fortnite のサプライドロップのルートを抽選する `loot_pool`。
- `fort_loot_pool_food_box`（class） — Fortnite のフードボックスのルートを抽選する `loot_pool`。

## `/Fortnite.com/AI`
- [モジュール直下](AI/README.md)（関数 2、値 0） — NPCを動かすための型と関数が入ったモジュールです。
- [ai_action_error_type](ai_action_error_type/README.md)（enum） — ガードのNPCの行動（攻撃、ジャンプ、蘇生など）が失敗したときの理由です。
- [focus_interface](focus_interface/README.md)（interface、関数 1） — NPCに、決めた場所や人のほうを向き続けさせるインターフェースです。
- [fort_leashable](fort_leashable/README.md)（interface、関数 3） — ガードのNPCを、決めた場所や人の近くから離れないようにする型です。
- [guard_actions_component](guard_actions_component/README.md)（class、関数 11） — ガードのNPCに、攻撃、しゃがみ、ジャンプ、うろつきなどをさせるcomponentです。
- [guard_awareness_component](guard_awareness_component/README.md)（class、関数 1） — ガードが今どれだけ警戒しているか、誰を一番の脅威と見ているかを読むcomponentです。
- [navigation_result](navigation_result/README.md)（enum） — navigatableの`NavigateTo`が返す、移動の結果です。
- [navigation_action_error_type](navigation_action_error_type/README.md)（enum） — NPCが目的地に着けなかったときの理由です。
- [navigation_action_success_type](navigation_action_success_type/README.md)（enum） — NPCの移動が成功したときに、目的地まで着いたのか、行ける所までだったのかを表します。
- [movement_type](movement_type/README.md)（enum） — NPCを移動させるときの速さの種類です。歩き、走り、ダッシュから選びます。
- [navigatable](navigatable/README.md)（interface、関数 5） — NPCを歩かせる、待たせる、速さを変えるためのインターフェースです。
- [npc_actions_component](npc_actions_component/README.md)（class、関数 5） — NPCを歩かせる、向きを変える、立ち止まらせるためのcomponentです。
- [npc_awareness_component](npc_awareness_component/README.md)（class） — NPCが今だれに気付いているかを教えてくれるcomponentです。
- [npc_behavior](npc_behavior/README.md)（class、関数 5） — NPCの動きをVerseで書くための基底クラスです。
- [guard_alert_level](guard_alert_level/README.md)（enum） — ガードがどこまで気付いているかを表す、4段階の値です。
- [npc_target_info](npc_target_info/README.md)（class） — NPCが気付いた相手1人分の情報です。相手がだれか、今見えているか、敵か味方か、最後にいた場所が分かります。
- [sidekick_mood](sidekick_mood/README.md)（enum） — サイドキックの気分です。気分によって、立っているときや動くときのアニメーションが変わります。
- [sidekick_reaction](sidekick_reaction/README.md)（enum） — サイドキックにさせるリアクションの種類です。
- [sidekick_component](sidekick_component/README.md)（class、関数 2） — サイドキックの気分を決めたり、喜ぶ・踊るなどのリアクションをさせたりするcomponentです。
- [npc_sidekick_component](npc_sidekick_component/README.md)（class、関数 3） — NPCとして出したサイドキックを操作するcomponentです。
- [equipped_sidekick_component](equipped_sidekick_component/README.md)（class、関数 3） — プレイヤーが連れているサイドキックを操作するcomponentです。
- [spark_mode_component](spark_mode_component/README.md)（class） — Sidekick（相棒）が「宙に浮くスパーク」の姿に変わる仕組みを調べたり、固定したりするcomponentです。

## `/Fortnite.com/AI/movement_types`
- [モジュール直下](movement_types/README.md)（関数 0、値 2） — NPCの移動の種類を値で持っていた、古いモジュールです。

## `/Fortnite.com/Animation`

## `/Fortnite.com/Animation/PlayAnimation`
- [play_animation_result](play_animation_result/README.md)（enum） — アニメーションがどう終わったかです。最後まで再生できたのか、中断されたのかを見分けます。
- [play_animation_layer](play_animation_layer/README.md)（enum） — アニメーションを、体のどこに再生するかの指定です。
- [play_animation_controller](play_animation_controller/README.md)（interface、関数 2） — プレイヤーやNPCのキャラクターに、好きなアニメーションを再生させます。
- [play_animation_instance](play_animation_instance/README.md)（class、関数 4） — 再生中のアニメーション1回分です。止める、終わりを待つ、今どの段階かを調べる、に使います。
- [play_animation_state](play_animation_state/README.md)（enum） — アニメーションが今どの段階かを表します。play_animation_instanceの`GetState()`が返します。

## `/Fortnite.com/Assets`

## `/Fortnite.com/Abilities`
- [モジュール直下](Abilities/README.md)（関数 0、値 1） — 非推奨です。代わりに`fort_self_ability_target_query`を使います。
- [fort_item_ability_component](fort_item_ability_component/README.md)（class、関数 2） — 手に持つアイテムに、能力（ability）を持たせるcomponentです。
- [projectile_impact_result](projectile_impact_result/README.md)（struct） — 弾が当たった場所と相手をまとめた結果です。fort_projectile_componentの`OnImpactEvent`で届きます。
- [fort_projectile_component](fort_projectile_component/README.md)（class、関数 7） — 飛んでいく弾の速さ・重力・届く距離を決め、当たったことを教えてくれるcomponentです。
- [projectile_template](projectile_template/README.md)（class） — 飛ばす弾のプレハブの元になるentityです。
- [fort_template_ability_effect](fort_template_ability_effect/README.md)（class） — fort_template_abilityを使うたびに作られる、効果のentityです。
- [fort_template_ability_effect_component](fort_template_ability_effect_component/README.md)（class、関数 4） — fort_template_abilityの要素を時間どおりに動かしているcomponentです。
- [fort_template_ability](fort_template_ability/README.md)（class、関数 3） — 「何秒目に何が起きるか」を並べるだけで作れる能力です。
- [fort_ability_attach_socket](fort_ability_attach_socket/README.md)（enum） — 能力のパーティクルを、体のどこに付けるかを選ぶ値です。
- [fort_ability_point](fort_ability_point/README.md)（class、関数 1） — 能力の決まった時刻に、自分のVerseを1回だけ動かす要素です。
- [fort_ability_span](fort_ability_span/README.md)（class、関数 2） — 能力の「ここからここまで」の始まりと終わりで、自分のVerseを動かす要素です。
- [fort_ability_attribute](fort_ability_attribute/README.md)（enum） — 能力で変えられる値の種類です。fort_attribute_modifierの`Attribute`に入れます。
- [fort_ability_attribute_modifier](fort_ability_attribute_modifier/README.md)（enum） — 速さや体力の上限などの変え方です。足す・掛ける・置き換えるの3つから選びます。
- [fort_attribute_modifier](fort_attribute_modifier/README.md)（struct） — 「どの値を、どう、いくつ変えるか」を1つにまとめたstructです。
- [fort_ability_attribute_modifier_span](fort_ability_attribute_modifier_span/README.md)（class） — 能力の一定の間だけ、速さ・重力・体力やシールドの上限を変える要素です。
- [fort_ability_attribute_modifier_point](fort_ability_attribute_modifier_point/README.md)（class） — ある瞬間から決まった秒数だけ、速さや体力の上限などを変える要素です。
- [fort_damage_behavior](fort_damage_behavior/README.md)（enum） — 能力のダメージが、体力とシールドのどちらを減らすかを決める値です。
- [fort_ability_damage_point](fort_ability_damage_point/README.md)（class） — 能力の決まった時刻に、対象へダメージを与える要素です。
- [fort_ability_timeline_element_point](fort_ability_timeline_element_point/README.md)（class） — 能力の「この瞬間に起きること」の土台になる型です。
- [fort_ability_particle_system_element_point](fort_ability_particle_system_element_point/README.md)（class） — 能力の決まった時刻に、パーティクルを1回出す要素です。
- [fort_ability_sound_element_point](fort_ability_sound_element_point/README.md)（class） — 能力の決まった時刻に、音を鳴らす要素です。
- [fort_ability_status_effect_point](fort_ability_status_effect_point/README.md)（class） — 燃焼などの状態異常を付ける要素の土台です。長さを決める`StatusEffectDuration`だけを持ちます。
- [fort_ability_status_effect_burn_point](fort_ability_status_effect_burn_point/README.md)（class） — 対象を燃やして、少しずつダメージを与える要素です。
- [fort_ability_status_effect_removal_point](fort_ability_status_effect_removal_point/README.md)（class） — 対象に付いている状態異常を、種類を選んで消す要素です。
- [fort_ability_timeline_element_span](fort_ability_timeline_element_span/README.md)（class） — 能力の「この間ずっと起きること」の土台になる型です。
- [fort_ability_animation_element_span](fort_ability_animation_element_span/README.md)（class） — 能力の間、キャラクターにアニメーションを再生させる要素です。
- [fort_ability_particle_system_element_span](fort_ability_particle_system_element_span/README.md)（class） — 手や頭などの部位に、一定の間パーティクルを付けておく要素です。
- [fort_ability_sound_element_span](fort_ability_sound_element_span/README.md)（class） — 能力の一定の間、音を鳴らす要素です。
- [fort_heal_behavior](fort_heal_behavior/README.md)（enum） — 能力の回復が、体力とシールドのどちらを増やすかを決める値です。
- [fort_ability_heal_point](fort_ability_heal_point/README.md)（class） — 能力の決まった時刻に、対象を回復する要素です。
- [fort_ability_projectile_point](fort_ability_projectile_point/README.md)（class） — 能力の決まった時刻に、飛ぶ弾を1つ撃つ要素です。
- [fort_target_query_affiliation](fort_target_query_affiliation/README.md)（enum） — 能力の対象にする相手を、味方・中立・敵で選ぶ値です。
- [fort_reticle_ability_target_query](fort_reticle_ability_target_query/README.md)（class） — 照準の先にいる相手を、能力の対象にする選び方です。
- [fort_wedge_ability_target_query](fort_wedge_ability_target_query/README.md)（class） — 前方の扇形にいる相手を、まとめて能力の対象にする選び方です。
