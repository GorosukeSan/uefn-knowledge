# Fortnite（`/Fortnite.com`）の API 目次

> 要約: Fortnite（`/Fortnite.com`）の API 目次
> 対象: UEFN v44.10 ／ モジュール:

### `/Fortnite.com/Input`

### `/Fortnite.com/Input/Character`
- [モジュール直下](Character/README.md)（関数 0、値 11）

### `/Fortnite.com/FortHealthPipeline`
- `fort_overshield_tag`（class） — Fortnite の「オーバーシールド」ヘルスプールを識別するタグ。`health_pool_tag` を継承する。
- `fort_shield_tag`（class） — Fortnite の「シールド」ヘルスプールを識別するタグ。`health_pool_tag` を継承する。
- `fort_health_tag`（class） — Fortnite の「体力」ヘルスプールを識別するタグ。`health_pool_tag` を継承する。
- [fort_overshield](fort_overshield/README.md)（class） — Fortnite の「オーバーシールド」ヘルスプールを表すクラス。識別は `fort_overshield_tag` に固定される。`health_pool_entry` を継承する。
- [fort_shield](fort_shield/README.md)（class） — Fortnite の「シールド」ヘルスプールを表すクラス。識別は `fort_shield_tag` に固定される。`health_pool_entry` を継承する。
- [fort_health](fort_health/README.md)（class） — Fortnite の「体力」ヘルスプールを表すクラス。識別は `fort_health_tag` に固定される。`health_pool_entry` を継承する。

### `/Fortnite.com/SceneGraphCameras`
- [fort_attach_to_entity_camera_modifier](fort_attach_to_entity_camera_modifier/README.md)（class） — カメラを対象のエンティティにアタッチするカメラモディファイア。`camera_modifier` を継承する。
- [fort_base_framing_camera_modifier](fort_base_framing_camera_modifier/README.md)（class） — 対象をフレーミングするカメラモディファイアの基底クラス。`camera_modifier` を継承する。
- [fort_camera_auto_rotate_direction](fort_camera_auto_rotate_direction/README.md)（enum） — カメラの自動回転の向きを表す列挙型。
- [fort_auto_rotate_camera_modifier_settings](fort_auto_rotate_camera_modifier_settings/README.md)（class） — ブームアームカメラモディファイアの自動回転設定。
- [fort_boom_arm_camera_modifier](fort_boom_arm_camera_modifier/README.md)（class） — プレイヤー入力に応じてカメラをヨーとピッチで回転させるカメラモディファイア。`camera_modifier` を継承する。
- [fort_camera_value_interpolation_settings](fort_camera_value_interpolation_settings/README.md)（class） — カメラモディファイアが、ある値を目標へどう補間するかを制御するための補間設定の基底クラス。
- [fort_pop_value_camera_value_interpolation_settings](fort_pop_value_camera_value_interpolation_settings/README.md)（class） — 目標値へ即座に切り替える単純な値の補間設定。
- [fort_acceleration_deceleration_camera_value_interpolation_settings](fort_acceleration_deceleration_camera_value_interpolation_settings/README.md)（class） — 最大速度まで加速し、目標値の手前で減速する値の補間設定。
- [fort_critical_damper_camera_value_interpolation_settings](fort_critical_damper_camera_value_interpolation_settings/README.md)（class） — ばねと質量の系で目標値へ収束させる値の補間設定。
- [fort_infinite_impulse_response_camera_value_interpolation_settings](fort_infinite_impulse_response_camera_value_interpolation_settings/README.md)（class） — 無限インパルス応答フィルターによる値の補間設定。
- [fort_double_infinite_impulse_response_camera_value_interpolation_settings](fort_double_infinite_impulse_response_camera_value_interpolation_settings/README.md)（class） — 2段の無限インパルス応答フィルターによる値の補間設定。
- [fort_collision_push_camera_modifier](fort_collision_push_camera_modifier/README.md)（class） — ワールドのコリジョンからカメラを押し出すカメラモディファイア。`camera_modifier` を継承する。
- [fort_dolly_framing_camera_modifier](fort_dolly_framing_camera_modifier/README.md)（class） — 対象を、カメラに対して左右の横レール上を動いてフレーミングするカメラモディファイア。`fort_base_framing_camera_modifier` を継承する。
- [fort_field_of_view_camera_modifier](fort_field_of_view_camera_modifier/README.md)（class） — カメラの水平画角を設定するcamera modifier。カメラのセンサーに合わせてレンズの焦点距離を変えることで実現する。平行投影（orthographic）のカメラは変更されない。
- [fort_camera_offset_space](fort_camera_offset_space/README.md)（enum） — カメラのオフセットを適用する空間を表す列挙型。
- [fort_offset_camera_modifier](fort_offset_camera_modifier/README.md)（class） — 指定した空間でカメラをオフセットするカメラモディファイア。`camera_modifier` を継承する。
- [fort_panning_framing_camera_modifier](fort_panning_framing_camera_modifier/README.md)（class） — 対象を、その場で回転してフレーミングするカメラモディファイア。`fort_base_framing_camera_modifier` を継承する。
- [fort_set_rotation_camera_modifier](fort_set_rotation_camera_modifier/README.md)（class） — カメラが受け取った状態を上書きして、カメラの回転を設定するカメラモディファイア。`camera_modifier` を継承する。
- [fort_set_translation_camera_modifier](fort_set_translation_camera_modifier/README.md)（class） — カメラが受け取った状態を上書きして、カメラの位置を設定するカメラモディファイア。`camera_modifier` を継承する。
- [fort_weighted_target_entity](fort_weighted_target_entity/README.md)（struct） — フレーミング計算で使う、重みつきのターゲットエンティティを表す構造体。

### `/Fortnite.com/Characters`
- [モジュール直下](Characters/README.md)（関数 2、値 0）
- [fort_boosted_jump_component](fort_boosted_jump_component/README.md)（class、関数 5） — ダッシュ中に段差の縁からジャンプしたときに、強化した打ち出しを与える機能をまとめた component。
- [fort_crouch_component](fort_crouch_component/README.md)（class、関数 8） — しゃがみ移動の速さと有効・無効。
- [fort_down_but_not_out_component](fort_down_but_not_out_component/README.md)（class、関数 7） — ダウン（DBNO）の設定と有効・無効。
- [fort_glide_component](fort_glide_component/README.md)（class、関数 9） — グライダーの設定と有効・無効。
- [fort_hurdle_component](fort_hurdle_component/README.md)（class、関数 5） — 低い障害物を、前進の全速力のまま乗り越える動きをまとめたcomponent。
- [fort_jump_component](fort_jump_component/README.md)（class、関数 6） — キャラクターのジャンプの設定（速度・連続ジャンプの間隔と倍率）と有効・無効。
- [fort_locomotion_component](fort_locomotion_component/README.md)（class、関数 10） — 歩き・走り・ダッシュの速さ、加速度、空中での操作性。
- [fort_mantle_component](fort_mantle_component/README.md)（class、関数 5） — hurdleで越えられる高さを超える足場へよじ登る動きをまとめたcomponent。
- [fort_skydive_component](fort_skydive_component/README.md)（class、関数 10） — スカイダイブの設定と有効・無効。
- [fort_slide_component](fort_slide_component/README.md)（class、関数 5） — 勢いを保つスライディングと、任意で使えるスライドキックの機能をまとめたcomponent。
- [fort_sprint_component](fort_sprint_component/README.md)（class、関数 8） — Fortniteのスプリント移動を動かすための、スプリントの設定をまとめたcomponent。
- [fort_strafe_component](fort_strafe_component/README.md)（class、関数 4） — このcomponentが無い場合、キャラクターは移動方向へ向きを変える。有効な場合、possessされたキャラクターは持ち主のカメラの向きを向き、有効なTargetLockが設定されていればその対象を向く。
- [fort_strafeable](fort_strafeable/README.md)（interface、関数 2） — 移動方向とキャラクターの向きの角度によって地上速度が変わる移動componentが実装する。ジョギング中と走り中に適用され、歩きでは全速のまま。
- [fort_swim_component](fort_swim_component/README.md)（class、関数 4） — 泳ぐ速さと有効・無効。
- [fort_player_character](fort_player_character/README.md)（class） — プレイヤーキャラクターをカスタマイズするためのentityのプレハブ。
- `fort_cosmetic_component`（class） — Fortnite のコスメティック component。entity の cosmetic_component の代わりになる。fort_outfit_cosmetic_component などのサブクラスが、コスメティックの種類ごとのデータを追加する。
- `fort_cosmetic_loadout_component`（class） — この entity にリンクされた Fortnite キャラクターに、Fortnite のキャラクターカスタマイズ機能をすべて使ってロードアウトの衣装を着せる。プレイヤーは自身のロードアウトの上からその場で着せ替えられ、ロードアウトは変更されない。fort_npc_component が出現させた NPC はその場で着せ替えられ、以後の出現時もその衣装を着る。この component は Fortnite キャラクターへのリンクが必要。
- [fort_cosmetic_prefab](fort_cosmetic_prefab/README.md)（class） — Fortnite の cosmetic 用の entity prefab。cosmetic component が fort_cosmetic_component である cosmetic_prefab。
- `fort_outfit_cosmetic`（class） — Fortnite の衣装。fort_cosmetic_loadout_component が、その entity にリンクされた Fortnite キャラクターにこれを着せる。作るには、サブクラス化して、Styles の DefaultCosmeticStyle に、masculine_medium_outfit_template などの体型テンプレートを基にエディタで作ったプレハブを対応付ける。プレハブの基になったテンプレートが体型を決める。
- [creative_mannequin_outfit](creative_mannequin_outfit/README.md)（class） — Fortnite Creative のマネキンの outfit。Fortnite のキャラクターに着せるには、キャラクターの entity の fort_cosmetic_loadout_component で SetCosmetic(OutfitCosmeticCategory, creative_mannequin_outfit) を呼ぶ。
- [masculine_medium_outfit_template](masculine_medium_outfit_template/README.md)（class） — 男性型の中くらいの体型のプレハブ。この体型でコスチュームを作るには、エディタでこれを基にしたプレハブを作り、元からあるメッシュのcomponent（仮の立方体）を外して、自分のメッシュを持つメッシュのcomponentを追加し、Verseでfort_outfit_cosmeticを継承して、StylesでDefaultCosmeticStyleをそのプレハブに対応付ける。entityは各型のcomponentを1つしか持てないので、新しいメッシュのcomponentを追加する前に仮の物を外す必要がある。
- [feminine_medium_outfit_template](feminine_medium_outfit_template/README.md)（class） — 女性型 medium の体型の prefab。この体型で outfit を作るには、エディタでこれを基にした prefab を作り、既存の mesh component（仮置きのキューブ）を削除して、自分のメッシュを設定した mesh component を追加する。その後、Verse で fort_outfit_cosmetic を継承し、Styles で DefaultCosmeticStyle をその prefab に対応付ける。entity は各型の component を 1 つしか持てないため、新しい mesh component を追加する前に仮置きを削除する必要がある。
- [masculine_large_outfit_template](masculine_large_outfit_template/README.md)（class） — 男性型の大きい体型のプレハブ。この体型でコスチュームを作るには、エディタでこれを基にしたプレハブを作り、元からあるメッシュのcomponent（仮の立方体）を外して、自分のメッシュを持つメッシュのcomponentを追加し、Verseでfort_outfit_cosmeticを継承して、StylesでDefaultCosmeticStyleをそのプレハブに対応付ける。entityは各型のcomponentを1つしか持てないので、新しいメッシュのcomponentを追加する前に仮の物を外す必要がある。
- [feminine_large_outfit_template](feminine_large_outfit_template/README.md)（class） — 女性型 large の体型の prefab。この体型で outfit を作るには、エディタでこれを基にした prefab を作り、既存の mesh component（仮置きのキューブ）を削除して、自分のメッシュを設定した mesh component を追加する。その後、Verse で fort_outfit_cosmetic を継承し、Styles で DefaultCosmeticStyle をその prefab に対応付ける。entity は各型の component を 1 つしか持てないため、新しい mesh component を追加する前に仮置きを削除する必要がある。
- `fort_outfit_cosmetic_component`（class） — 衣装の Fortnite コスメティック component。ネイティブコード向けに衣装の顔も保持する。
- [fort_outfit_cosmetic_prefab](fort_outfit_cosmetic_prefab/README.md)（class） — Fortniteのコスチュームを表すentityのプレハブ。コスメティックのcomponentがfort_outfit_cosmetic_componentになっているfort_cosmetic_prefab。
- [boar_mesh_component](boar_mesh_component/README.md)（class） — イノシシのメッシュコンポーネント。`mesh_component` を継承する。
- [chicken_mesh_component](chicken_mesh_component/README.md)（class） — ニワトリのメッシュコンポーネント。`mesh_component` を継承する。
- `guard_template`（class） — クリエイターがカスタマイズできるガードの entity プレハブ。
- [raptor_mesh_component](raptor_mesh_component/README.md)（class） — `mesh_component` を継承する `raptor_mesh_component`。実験的（`@experimental`）なクラス。
- [wolf_mesh_component](wolf_mesh_component/README.md)（class） — `mesh_component` を継承する `wolf_mesh_component`。実験的（`@experimental`）なクラス。
- [fort_character](fort_character/README.md)（interface、関数 35） — プレイヤーやNPCが今動かしている体です。移動、固定、無敵、撃破の検知など、体に何かするときは、まず`agent`からこの型を取り出します。
- [stasis_args](stasis_args/README.md)（struct） — `fort_character.PutInStasis` に渡すパラメータの構造体。ステイシス中に旋回・落下・エモートを許可するかを指定する。

### `/Fortnite.com/Marketplace`
- [モジュール直下](Marketplace/README.md)（関数 10、値 8）

### `/Fortnite.com/Armory`
- [fort_multi_trace_weapon_component](fort_multi_trace_weapon_component/README.md)（class、関数 1） — 1発で複数のトレースを行う `trace_weapon_component` のサブタイプ。
- [fort_range_damage_multiplier](fort_range_damage_multiplier/README.md)（struct） — 距離に応じたダメージ倍率を定義する構造体。
- [fort_trace_weapon_component](fort_trace_weapon_component/README.md)（class、関数 37） — （武器 entity）ヒットスキャン武器の component。
- [fort_weapon_component](fort_weapon_component/README.md)（class、関数 1） — 武器に関するプロパティを持つ基底コンポーネント。
- `pistol_template`（class） — クリエイター側でカスタマイズできるピストルの `entity` プレハブ。
- `assault_rifle_template`（class） — クリエイター側でカスタマイズできるアサルトライフルの `entity` プレハブ。
- `sub_machine_gun_template`（class） — クリエイターがカスタマイズできるサブマシンガン用のエンティティプレハブ。
- `shotgun_template`（class） — クリエイターがカスタマイズできるショットガン用のエンティティプレハブ。
- [held_item_template](held_item_template/README.md)（class） — クリエイター側でカスタマイズできる手持ちアイテムの `entity` プレハブ。

### `/Fortnite.com/Itemization`
- [fort_inventory_component](fort_inventory_component/README.md)（class、関数 1） — Fortnite のインベントリに共通する基底クラス。適切な既定の UI と挙動を持つ。`inventory_component` を継承する。
- [fort_inventory_weapon_hotbar_component](fort_inventory_weapon_hotbar_component/README.md)（class、関数 1） — UEFN における Fortnite の武器とガジェット用インベントリ。`fort_inventory_component` を継承する。
- [fort_inventory_build_hotbar_component](fort_inventory_build_hotbar_component/README.md)（class） — UEFN における Fortnite のビルドツール用インベントリ。`fort_inventory_component` を継承する。
- [fort_inventory_harvest_tool_component](fort_inventory_harvest_tool_component/README.md)（class） — UEFN における Fortnite の収穫ツール用インベントリ。`fort_inventory_component` を継承する。
- [fort_inventory_trap_component](fort_inventory_trap_component/README.md)（class） — UEFN における Fortnite のトラップスロット用インベントリ。`fort_inventory_component` を継承する。
- [fort_inventory_resources_component](fort_inventory_resources_component/README.md)（class） — Fortnite の資材（リソース）のインベントリ。`fort_inventory_component` を継承する。
- [fort_inventory_ammo_component](fort_inventory_ammo_component/README.md)（class） — Fortnite の弾薬のインベントリ。`fort_inventory_component` を継承する。
- [fort_inventory_currencies_component](fort_inventory_currencies_component/README.md)（class） — Fortnite の通貨のインベントリ。`fort_inventory_component` を継承する。
- [fort_character_pose_modifier](fort_character_pose_modifier/README.md)（class） — 所有者のポーズを変えるモディファイア。アイテムが所有者の既定のアニメーション姿勢に影響でき、たとえばトーチを持つ姿勢にできる。
- [fort_item_owner_pose_modifier_component](fort_item_owner_pose_modifier_component/README.md)（class、関数 3） — アイテムの所有者のポーズを変えるコンポーネント。`item_owner_pose_modifier_component` を継承する。
- [fort_item_pickup_interactable_component](fort_item_pickup_interactable_component/README.md)（class、関数 9） — エンティティに付けると、インタラクトしたときにエージェントのインベントリへ追加できるようになるコンポーネント。`basic_interactable_component` を継承する。

### `/Fortnite.com/Itemization/FortniteItemCategories`
- [モジュール直下](FortniteItemCategories/README.md)（関数 0、値 7）

### `/Fortnite.com/Itemization/FortniteRarities`
- [モジュール直下](FortniteRarities/README.md)（関数 0、値 7）

### `/Fortnite.com/FortPlayerUtilities`
- [モジュール直下](FortPlayerUtilities/README.md)（関数 6、値 0）

### `/Fortnite.com/Game`
- [モジュール直下](Game/README.md)（関数 1、値 0）
- [elimination_result](elimination_result/README.md)（struct） — `fort_character` のエリミネーションイベントの結果データ。
- [fort_round_manager](fort_round_manager/README.md)（interface、関数 2） — シミュレーションエンティティ上にあるラウンドマネージャーが実装するインターフェース。
- [positional](positional/README.md)（interface、関数 2） — 位置情報を読み取れるようにするために、オブジェクトが実装するインターフェース。
- [healthful](healthful/README.md)（interface、関数 4） — 体力の状態を持ち、倒されうる Fortnite オブジェクトが実装するインターフェース。
- [shieldable](shieldable/README.md)（interface、関数 6） — シールドを持つ Fortnite オブジェクトが実装するインターフェース。シールドは体力状態を変えずに受けるダメージを肩代わりする防護手段。
- [damageable](damageable/README.md)（interface、関数 2） — ダメージを受けられる Fortnite オブジェクトが実装するインターフェース。
- [healable](healable/README.md)（interface、関数 2） — 回復を受けられる Fortnite オブジェクトが実装するインターフェース。
- [damage_args](damage_args/README.md)（struct） — Fortnite オブジェクトの共通ダメージ関数に渡すパラメーターをまとめた構造体。
- [damage_result](damage_result/README.md)（struct） — Fortnite オブジェクトのダメージイベントの結果を表す構造体。
- [healing_args](healing_args/README.md)（struct） — Fortnite オブジェクトの共通回復関数に渡すパラメーターをまとめた構造体。
- [healing_result](healing_result/README.md)（struct） — Fortnite オブジェクトの回復イベントの結果を表す構造体。
- [game_action_instigator](game_action_instigator/README.md)（interface、関数 1） — ダメージや回復などのゲームアクションを起こす Fortnite オブジェクト（プレイヤーやエージェントなど）が実装するインターフェース。
- `game_action_causer`（interface） — ダメージや回復などのゲームアクションイベントに渡せる Fortnite オブジェクト（プレイヤー・乗り物など）が実装するインターフェース。

### `/Fortnite.com/Playspaces`
- [モジュール直下](Playspaces/README.md)（関数 1、値 0）
- [fort_playspace](fort_playspace/README.md)（interface、関数 8） — オブジェクト・スタイル・ゲームルール・ビジュアルなどをスコープする入れ子のコンテナ。体験内のすべてのオブジェクトとプレイヤーが属する。

### `/Fortnite.com/Teams`
- [team_attitude](team_attitude/README.md)（enum） — チーム間の態度（関係）を表す汎用の列挙型。体験内のエージェントやチーム同士の関係を表現するのに使う。
- [fort_team_collection](fort_team_collection/README.md)（interface、関数 6） — `team` とそのチーム上の `agent` を管理するコレクション。`fort_playspace.GetTeamCollection()` で取得する。

### `/Fortnite.com/Vehicles`
- [fort_vehicle](fort_vehicle/README.md)（interface、関数 17） — Fortnite の乗り物が実装する主要な API。`positional`・`healthful`・`damageable` などを継承する。
- [fort_vehicle_seat](fort_vehicle_seat/README.md)（class、関数 2） — `fort_vehicle` の座席を表す。

### `/Fortnite.com/UI`
- [モジュール直下](UI/README.md)（関数 3、値 0）
- [text_button_base](text_button_base/README.md)（class、関数 3） — テキスト付きボタンの共通抽象基底クラス。表示テキストの初期値（`DefaultText`）とトリガーとなる入力アクションを持つ。
- `button_loud`（class） — 目立つ大きなスタイルを適用したテキストボタン。`text_button_base` を継承する。
- `button_regular`（class） — 通常のスタイルを適用したテキストボタン。`text_button_base` を継承する。
- `button_quiet`（class） — 控えめなスタイルを適用したテキストボタン。`text_button_base` を継承する。
- [fort_hud_controller](fort_hud_controller/README.md)（interface、関数 6） — HUD 要素の表示と非表示を切り替えられる HUD コントローラーのインターフェース。
- [hud_element_identifier](hud_element_identifier/README.md)（class） — 標準のHUDのうち、どの部分を出し入れするかを指す型。体力や地図など、部分ごとの39個の型がある。
- [slider_regular](slider_regular/README.md)（class、関数 9） — テキスト値付きのスライダーウィジェット。スライダーと進行バーと値を表示する。初期値・最小値・最大値・刻み幅の `Default…` フィールドを持つ。
- [text_block](text_block/README.md)（class、関数 6） — ユーザーにテキストを表示するテキストブロックウィジェット（`text_base` を継承）。影の向き・色・不透明度の初期値を指定するフィールドを持つ。

### `/Fortnite.com/UI/Map`
- [モジュール直下](Map/README.md)（関数 3、値 0）
- [has_map_member_info](has_map_member_info/README.md)（interface） — `map_layer`のメンバーごとの設定。
- [map_layer](map_layer/README.md)（class、関数 5） — グループのメンバーに、島のマップの代わりに表示するマップ。表示する中身は`View`、見た目は`Appearance`、順位は`Priority`で指定する。レイヤーは重ならない。agentが見るのは1つだけで、自分を含むグループを持つ有効なレイヤーのうち`Priority`が最も高いもの。
- [add_map_layer_error](add_map_layer_error/README.md)（class） — レイヤーを追加できないときに返されるエラー。
- [remove_map_layer_error](remove_map_layer_error/README.md)（class） — レイヤーを削除できないときに返されるエラー。
- [map_source](map_source/README.md)（class） — マップ画像の供給元と、その画像がカバーする範囲の基底。
- [map_capture_source](map_capture_source/README.md)（class） — ワールドからリアルタイムに描画するマップ画像。
- [map_texture_source](map_texture_source/README.md)（class） — textureから取ったマップ画像。
- [map_material_source](map_material_source/README.md)（class） — materialから取ったマップ画像。
- [map_shape](map_shape/README.md)（enum） — ミニマップのパネルの形。
- [map_rotation_mode](map_rotation_mode/README.md)（enum） — ミニマップがプレイヤーに合わせて回転するかどうか。
- [map_zoom](map_zoom/README.md)（class） — ズームの指定方法の基底。
- [map_zoom_fixed](map_zoom_fixed/README.md)（class） — 明示した倍率でズームする。数が大きいほど拡大される。
- [map_zoom_full_frame](map_zoom_full_frame/README.md)（class） — マップ全体がミニマップのパネルに収まるようにズームする。
- [map_appearance](map_appearance/README.md)（struct） — マップの見た目一式。優先度で勝ったレイヤーがすべてを提供する。

### `/Fortnite.com/Progression`
- `fort_quest_category`（class） — Fortnite のクエスト UI 内のカテゴリ。`quest_category` を継承する抽象クラス。
- `fort_quest_collection`（class） — Fortnite のクエスト UI に表示されるクエストのコレクション。`has_description` を実装したクエストだけが表示される。`quest_collection` を継承する。

### `/Fortnite.com/Devices`
- [モジュール直下](Devices/README.md)（関数 4、値 1）
- [bank_vault_interface](bank_vault_interface/README.md)（interface、関数 11） — 金庫の開閉シーケンスを扱うインターフェース。`enableable` を継承し、開始や開放などのイベントを持つ。
- [has_spire_functionality](has_spire_functionality/README.md)（interface、関数 6） — スパイア系デバイスで共通する機能のためのインターフェース。`enableable` を継承する。
- [vfx_spawner_device](vfx_spawner_device/README.md)（class、関数 3） — 島のあちこちにビジュアルエフェクトを配置するデバイス。エフェクトの有効化・無効化のイベントを持つ。
- [progress_device_state](progress_device_state/README.md)（enum） — `progress_based_mesh_device` の状態を表す列挙型。
- [progress_based_mesh_device](progress_based_mesh_device/README.md)（class） — 進行の変化をメッシュの遷移に結びつけるデバイス。進行に応じてメッシュが遷移する。
- [vote_group_device](vote_group_device/README.md)（class、関数 6） — 投票（ポール）を表すデバイス。設問を表し、回答の選択肢を持つ。投票全体の状態と選択肢を管理し、投票開始・終了・同点のイベントを持つ。
- [vote_option_interface](vote_option_interface/README.md)（interface、関数 5） — 投票における個々の選択肢を表すインターフェース。`CastVoteEvent`（投票時）と `WinVoteEvent`（勝利時）を持つ。
- [vote_option_device](vote_option_device/README.md)（class、関数 5） — `vote_option_interface` と `creative_device_base` を実装する、投票の個々の選択肢のデバイス。投票されたとき（`CastVoteEvent`）と勝ったとき（`WinVoteEvent`）のイベントを持つ。
- [animated_mesh_device](animated_mesh_device/README.md)（class、関数 3） — スケルタルメッシュを選んでスポーンし、特定のアニメーションを再生するよう設定するデバイス。
- [automated_turret_device](automated_turret_device/README.md)（class、関数 17） — 近くの標的を探して撃つタレット。
- [carryable_spawner_device](carryable_spawner_device/README.md)（class、関数 10） — 持ち運べるオブジェクトを体験内にスポーンするデバイス。`enableable` を実装する。
- [map_controller_device](map_controller_device/README.md)（class、関数 6） — マップとミニマップの挙動を制御するデバイス。`agent` ごとの有効化は自動でも行える。
- [reboot_van_device](reboot_van_device/README.md)（class、関数 3） — 倒された味方をゲームに復帰させるリブートバンのデバイス。再充電完了（`RechargeCompleteEvent`）、リブート（`RebootEvent`）、カード購入のイベントや、再充電時間・進行減衰などの設定を持つ。
- [reboot_progress_decay_behavior](reboot_progress_decay_behavior/README.md)（enum） — リブートの進行が時間とともに減衰する際の挙動を表す列挙型（`enum<open>`）。
- [reboot_card_purchase_options](reboot_card_purchase_options/README.md)（class） — リブートカードの購入に関する設定をまとめたクラス。購入コスト（`CostToPurchaseRebootCard`）、レアリティ表示、期限切れカードの購入可否を持つ。
- [reboot_van_interface](reboot_van_interface/README.md)（interface、関数 3） — リブートバンが備えるイベントや設定をまとめたインターフェース。`reboot_van_device` などが実装する。
- [post_process_device](post_process_device/README.md)（class、関数 8） — Post Process Volume ではなくクリエイティブデバイスを通して、プレイヤーにポストプロセスエフェクトを適用するデバイス。
- [advanced_storm_beacon_device](advanced_storm_beacon_device/README.md)（class、関数 2） — `advanced_storm_controller_device` と組み合わせ、ストームの各フェーズを個別に調整するデバイス。
- `advanced_storm_controller_device`（class） — 最大50フェーズのバトルロイヤル風ストームを制御するデバイス。`storm_controller_device` を継承する。`basic_storm_controller_device` と違い複数フェーズを生成できる。
- `basic_storm_controller_device`（class） — 単一フェーズのストームを作り、基本的な挙動を制御する簡易ストームデバイス。複数フェーズは `advanced_storm_controller_device` を使う。
- [storm_controller_device](storm_controller_device/README.md)（class、関数 4） — 各種ストームデバイスの基底クラス。ストームのリサイズ終了を知らせる `PhaseEndedEvent` を持つ。派生に `basic_storm_controller_device` と `advanced_storm_controller_device` がある。
- [accolades_device](accolades_device/README.md)（class、関数 3） — 島でのインタラクションに応じてプレイヤーがバトルパスXPを得られるようにするデバイス。アコレードは達成するとXPがもらえる実績。
- [analytics_device](analytics_device/README.md)（class、関数 3） — `agent` のイベントを記録して分析用データを作るためのデバイス。
- [campfire_device](campfire_device/README.md)（class、関数 5） — `agent` が体力を回復するために使えるキャンプファイアをワールドに置くデバイス。
- [item_remover_device](item_remover_device/README.md)（class、関数 3） — `agent` にインベントリのアイテムを落とさせる、または失わせるデバイス。たとえばダウン状態の `agent` に落とさせるといった使い方ができる。
- [player_marker_device](player_marker_device/README.md)（class、関数 5） — ミニマップ上に `agent` の位置を示し、マークした `agent` に表示する情報を設定するデバイス。
- [prop_mover_device](prop_mover_device/README.md)（class、関数 11） — 建物やプロップを動かし、さまざまな衝突イベントへの反応をカスタマイズするデバイス。
- [real_time_clock_device](real_time_clock_device/README.md)（class、関数 2） — 現実世界の時刻に基づいてゲーム内イベントを発生させるデバイス。指定時間経過（`DurationElapsedEvent`）や目標時刻到達（`TimeReachedEvent`）などのイベントを持つ。
- [switch_device](switch_device/README.md)（class、関数 22） — オン・オフを切り替えて、つないだデバイスを動かすスイッチ。
- [volume_device](volume_device/README.md)（class、関数 2） — エージェントがボリュームに出入りするのを追跡するデバイス。`AgentEntersEvent`・`AgentExitsEvent` に加え、プロップの出入りのイベントも持つ。
- [audio_player_device](audio_player_device/README.md)（class、関数 9） — デバイスの位置、または登録した `agent` の位置から音声を設定・再生するデバイス。
- [audio_mixer_device](audio_mixer_device/README.md)（class、関数 5） — オーディオミキサーデバイスに設定したコントロールバスミックスで、サウンドバスを管理するデバイス。
- [elimination_feed_device](elimination_feed_device/README.md)（class、関数 3） — エリミネーションフィード（撃破表示）にカスタムメッセージを送るデバイス。
- [firefly_spawner_device](firefly_spawner_device/README.md)（class、関数 4） — `agent` が集められるホタルをスポーンするデバイス。
- [end_game_device](end_game_device/README.md)（class、関数 3） — 現在のラウンドやゲームを終了させるルールを設定するデバイス。
- [input_trigger_device](input_trigger_device/README.md)（class、関数 6） — プレイヤーが特定の入力を押す、または離すのを検知するデバイス。入力は *Input* オプションで定義する。
- [item_placer_device](item_placer_device/README.md)（class、関数 2） — 拾えるアイテムをワールドに置くデバイス。
- [video_player_device](video_player_device/README.md)（class、関数 14） — 厳選された動画をゲーム内スクリーンやプレイヤーの HUD に表示するデバイス。`StreamStartedEvent` を持つ。
- [changing_booth_device](changing_booth_device/README.md)（class） — ゲーム中にプレイヤーが衣装を着替えられるようにするデバイス。
- [customizable_light_device](customizable_light_device/README.md)（class、関数 8） — ゲーム内イベントに応じて色や明るさを操作できる照明を作るデバイス。
- [prop_manipulator_device](prop_manipulator_device/README.md)（class、関数 9） — 指定したエリア内の1つ以上のプロップのプロパティ（可視性や破壊可否など）を操作するデバイス。
- [player_counter_device](player_counter_device/README.md)（class、関数 19） — 範囲内などで数えたプレイヤーの数を目標と比べ、結果を出すデバイス。
- [race_checkpoint_device](race_checkpoint_device/README.md)（class、関数 3） — `race_manager_device` と組み合わせ、プレイヤーが通るべき経路を定義するデバイス。
- [race_manager_device](race_manager_device/README.md)（class、関数 4） — `race_checkpoint_device` と組み合わせて、より高度なレースモードを作るデバイス。
- [day_night_cycle_mode](day_night_cycle_mode/README.md)（enum） — `day_sequence_device.DayNightCycleMode` で、デバイスが昼夜サイクルの時刻をどう制御するかを決める列挙型。
- [day_sequence_blend_mode](day_sequence_blend_mode/README.md)（enum） — `day_sequence_device.BlendMode` で、`IsVolumeEnabled` が `true` のときにデバイスの設定をどうブレンドするかを決める列挙型。
- [day_sequence_device](day_sequence_device/README.md)（class、関数 5） — 時間経過に合わせて島のライティングと大気を制御するデバイス。視覚効果のフェードイン・アウトや個別の切り替えができる。`enableable` を実装する。
- [skydome_device](skydome_device/README.md)（class、関数 2） — 空の見た目や太陽・雲・星などを制御するデバイス。非推奨。
- [vfx_creator_device](vfx_creator_device/README.md)（class、関数 14） — 独自のビジュアルエフェクトを作ってカスタマイズするデバイス。`vfx_spawner_device` が用意済みエフェクトから選ぶのに対し、より自由度が高い。
- [gameplay_controls_device](gameplay_controls_device/README.md)（class、関数 6） — 現在の操作モードに基づいて操作方式を更新するデバイスの基底クラス。
- `gameplay_controls_side_scroller_device`（class） — サイドスクローラー向けの操作に適応させるデバイス。`gameplay_controls_device` を継承する。
- `gameplay_controls_third_person_device`（class） — カメラの視点に合わせて操作を適応させるデバイス。`gameplay_controls_device` を継承する。
- [barrier_device](barrier_device/README.md)（class、関数 5） — `agent` の移動や武器の射撃を通さない壁の領域を作るデバイス。
- [damage_volume_device](damage_volume_device/README.md)（class、関数 6） — `agent`・乗り物・クリーチャーにダメージを与えられるエリアのボリュームを指定するデバイス。`effect_volume_device` を継承する。
- [effect_volume_device](effect_volume_device/README.md)（class、関数 2） — 特別なゲームプレイ特性を持つボリューム類の基底クラス。
- [fire_volume_device](fire_volume_device/README.md)（class、関数 2） — オブジェクト・地形・建物が燃えることを許可または防止するエリアを指定するデバイス。`effect_volume_device` を継承する。
- [mutator_zone_device](mutator_zone_device/README.md)（class、関数 4） — 重力・建築禁止・武器禁止など、カスタムのゲームプレイ効果を適用できるゾーンを指定するデバイス。`effect_volume_device` を継承する。
- [skydive_volume_device](skydive_volume_device/README.md)（class、関数 4） — プレイヤーをスカイダイブ状態にするゾーンを作るデバイス。`effect_volume_device` を継承し、押し出す力や打ち上げ速度を設定でき、入退場やゾーン占有のイベントを持つ。
- [player_spawner_device](player_spawner_device/README.md)（class、関数 3） — 島に `agent` をスポーンするデバイス。複数の `agent` をスポーンするには複数置く。
- [player_reference_device](player_reference_device/README.md)（class、関数 8） — 撃破数や被撃破数などの `agent` の統計を、他のデバイスや `agent` に中継するデバイス。
- [disguise_device](disguise_device/README.md)（class、関数 8） — プレイヤーに見た目の変装を適用するデバイス。変装の内容と適用条件はデバイス側で定義する。`enableable` を実装する。
- [crowd_volume_device](crowd_volume_device/README.md)（class、関数 2） — 観客の群衆をスポーンして応援させるデバイス。
- [player_checkpoint_device](player_checkpoint_device/README.md)（class、関数 5） — 作動したときに `agent` のスポーン地点を設定するデバイス。`agent` のインベントリを消去することもできる。
- [hiding_prop_device](hiding_prop_device/README.md)（class、関数 6） — プレイヤーに隠れ場所を与えたり、Hidden Travel の開始用の特別な手段にしたりできるデバイス。`enableable` を実装する。
- [bouncer_device](bouncer_device/README.md)（class、関数 2） — プレイヤーや乗り物などを、任意の演出つきで空中へ打ち上げるバウンサーを作るデバイス。
- [crash_pad_device](crash_pad_device/README.md)（class、関数 2） — プレイヤーを跳ね上げ、落下ダメージから守るクラッシュパッドを置くデバイス。
- [fishing_zone_device](fishing_zone_device/README.md)（class、関数 4） — 釣り大会や魚をリソースとして集めるといった釣りの仕組みを体験に加えるデバイス。
- [water_device](water_device/README.md)（class、関数 7） — 泳ぐ・釣り・ボート運転ができる水のボリュームを作って操作するデバイス。入水・出水や、水位の上昇・下降の完了のイベントを持つ。
- [dance_mannequin_device](dance_mannequin_device/README.md)（class、関数 7） — ダンスエモートを行うキャラクターのホログラムを投影するデバイス。
- [creature_manager_device](creature_manager_device/README.md)（class、関数 2） — クリーチャーの種類を1つずつカスタマイズするデバイス。種類ごとに複数置いて使う。
- [creature_placer_device](creature_placer_device/README.md)（class、関数 3） — 指定位置にクリーチャーをスポーンするデバイス。
- [creature_spawner_device](creature_spawner_device/README.md)（class、関数 6） — 指定した間隔で、カスタマイズ可能な種類のクリーチャーを1ウェーブ以上スポーンするデバイス。
- [ai_patrol_path_device](ai_patrol_path_device/README.md)（class、関数 4） — `guard_spawner_device` で出したガードに巡回行動をさせる経路を作るデバイス。
- [spire_spike_device](spire_spike_device/README.md)（class、関数 6） — 破壊すると戦利品を落とす、破壊可能な環境プロップのデバイス。プレイヤーが近づくとノックバック攻撃を行い、ノックバックや破壊のイベントを持つ。
- [skilled_interaction_device](skilled_interaction_device/README.md)（class、関数 9） — プレイヤーに特定の入力タイミングを要求するミニゲームを作るデバイス。0.0〜1.0 を動くスクラバーを使い、パーフェクト・グッド・バッドの入力や、開始・成功・失敗・キャンセルのイベントを持つ。
- [gameplay_camera_device](gameplay_camera_device/README.md)（class、関数 6） — 現在のカメラモードに基づいてカメラの視点と回転を更新するデバイスの基底クラス。
- [gameplay_camera_fixed_point_device](gameplay_camera_fixed_point_device/README.md)（class） — 固定した地点に基づいてカメラの視点と回転を更新するデバイス。`gameplay_camera_device` を継承する。
- [gameplay_camera_first_person_device](gameplay_camera_first_person_device/README.md)（class） — プレイヤーキャラクターの視点でカメラを更新するデバイス。`gameplay_camera_device` を継承する。
- [gameplay_camera_fixed_angle_device](gameplay_camera_fixed_angle_device/README.md)（class） — 固定した角度に基づいてカメラの視点と回転を更新するデバイス。`gameplay_camera_device` を継承する。
- [gameplay_camera_orbit_device](gameplay_camera_orbit_device/README.md)（class） — ターゲットを追従し、手動で回転できる視点にカメラを更新するデバイス。`gameplay_camera_device` を継承する。
- [service_station_device](service_station_device/README.md)（class、関数 10） — 車両の給油と修理を自動で行うサービスステーションのデバイス。体力・ダメージ・有効化に対応し、車両の入退場や給油・修理の開始と終了のイベントを持つ。
- [character_device](character_device/README.md)（class、関数 5） — 1体のインタラクティブなマネキンを設定し、キャラクターや服装を表示したりエモートを実行させたりするデバイス。
- [item_shop_device](item_shop_device/README.md)（class、関数 2） — 作動したときにアイテムショップを開けるようにするデバイス。
- [chair_device](chair_device/README.md)（class、関数 9） — `agent` が座れる椅子を作るデバイス。
- [hud_controller_device](hud_controller_device/README.md)（class、関数 6） — プレイヤーまたはチームに対して、HUD の一部を表示・非表示にするデバイス。`hud_message_device` などと併用する。
- [vehicle_mod_box_spawner_device](vehicle_mod_box_spawner_device/README.md)（class、関数 27） — 車両 MOD の入った箱を出すデバイス。車両で箱に当たると MOD が付く。
- [vehicle_mod_box_settings](vehicle_mod_box_settings/README.md)（class、関数 1） — `vehicle_mod_box_spawner_device` と組み合わせて使う、ビークルモッドボックスの設定クラス。塗装色・アイコン・アイコン色・アイコンのスケールを持つ。
- `vehicle_spawner_atk_device`（class） — `vehicle_spawner_device` を継承し、ATK（オールテレインカート）を設定してスポーンさせるデバイス。
- [vehicle_spawner_baller_device](vehicle_spawner_baller_device/README.md)（class、関数 1） — `vehicle_spawner_device` を継承し、Ballerを設定してスポーンさせるデバイス。エネルギー切れを知らせる `OutOfEnergyEvent` を持つ。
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
- [vehicle_spawner_device](vehicle_spawner_device/README.md)（class、関数 5） — 特定の車両タイプをスポーン・設定する各種車両スポナーの基底クラス。搭乗・降車、スポーン、車両破壊などのイベントと、スポーンした `Vehicle` を持つ。
- `vehicle_spawner_sports_car_device`（class） — `vehicle_spawner_device` を継承し、Whiplash スポーツカーを設定してスポーンさせるデバイス。
- [boost_pad_rocketracing_device](boost_pad_rocketracing_device/README.md)（class、関数 3） — 上を走る Rocket Racing の乗り物に速度を加えるブーストパッド。`enableable` を実装する。
- [player_movement_settings_device](player_movement_settings_device/README.md)（class、関数 9） — 移動モードごとに、プレイヤーキャラクターの移動設定を更新するデバイス。`enableable` を実装する。
- [class_selector_ui_device](class_selector_ui_device/README.md)（class、関数 3） — クラスセレクター UI から、プレイヤーが自分のクラスを選べるようにするデバイス。
- [popup_dialog_device](popup_dialog_device/README.md)（class、関数 11） — プレイヤーに情報を伝える HUD のテキストボックスを作り、プレイヤーの選択に応じた返答を設定できるデバイス。
- [spawn_on_enable_behavior](spawn_on_enable_behavior/README.md)（enum） — スポナーが有効化されたときにスポーンするかどうかを決める列挙型（`enum<open>`）。
- [roly_poly_spawner_device](roly_poly_spawner_device/README.md)（class、関数 7） — ローリーポーリーをスポーンさせるデバイス。自動リスポーン、リスポーン遅延、無敵、最大体力、エネルギーなどを設定できる。
- [roly_poly](roly_poly/README.md)（class、関数 10） — `roly_poly_spawner_device` からスポーンするローリーポーリー。位置・体力・回復・ダメージの各インターフェースを実装し、`Energy`（0〜100 に丸められる）を取得・設定できる。
- [nitro_hoop_device](nitro_hoop_device/README.md)（class、関数 10） — プレイヤーや乗り物を加速させ、ニトロを与える炎のフープを作るデバイス。
- [conversation_device](conversation_device/README.md)（class、関数 11） — Conversation Graph で作った会話を設定・開始するデバイス。`enableable` を実装し、割り当てた会話が起動する。
- [earth_sprite_device](earth_sprite_device/README.md)（class、関数 9） — 武器を渡すと、ランダムなレジェンダリー武器またはカスタムのアイテムリストと交換できるスプライトを作るデバイス。`enableable` を実装する。
- [guard_spawner_accuracy](guard_spawner_accuracy/README.md)（enum） — `guard_spawner_device.Accuracy` で、NPC が標的を撃つときの精度を決める列挙型。
- [guard_spawner_visibility_range_restriction](guard_spawner_visibility_range_restriction/README.md)（enum） — `guard_spawner_device.VisibilityRangeRestriction` で、ガードが `VisibilityRange` をどう使うかを決める列挙型。
- [guard_spawner_device](guard_spawner_device/README.md)（class、関数 16） — 見回りをして他の agent を襲うガードを出すデバイス。
- [wilds_plant_device](wilds_plant_device/README.md)（class、関数 6） — プレイヤーが起爆して打ち上げられる爆発する実を持つ植物を作るデバイス。成長・爆発・打ち上げのイベントを持つ。
- [grind_rail_device](grind_rail_device/README.md)（class、関数 5） — カスタマイズ可能なグラインドレールを作るデバイス。
- [vine_rail_device](vine_rail_device/README.md)（class、関数 4） — グラインドレールのツタ版を作るカスタマイズ可能なデバイス。グラインド開始・終了のイベントを持つ。
- [npc_spawner_device](npc_spawner_device/README.md)（class、関数 8） — キャラクター定義アセットで作った NPC をスポーンするデバイス。
- [sentry_device](sentry_device/README.md)（class、関数 10） — スポーンした場所で、範囲に入ったプレイヤーを通常は攻撃するAIボットを生成するデバイス。警戒・攻撃・撃破などのイベントを持つ。
- [nitro_barrel_spawner_device](nitro_barrel_spawner_device/README.md)（class、関数 10） — 破壊されると周囲にニトロを与える環境プロップを作るデバイス。
- [rift_point_volume_device](rift_point_volume_device/README.md)（class、関数 5） — リフトポイントアイテムを管理するボリュームデバイスで、プレイヤーがアイテムを設置できる領域を作り、サーチ＆デストロイ型のゲームプレイを実現する。設置・解除・起爆などのイベントを持つ。
- [down_but_not_out_device](down_but_not_out_device/README.md)（class、関数 4） — 「ダウン状態（回復可能）」を、健康状態と退場の間でカスタマイズ、または無効化するデバイス。
- [healing_cactus_device](healing_cactus_device/README.md)（class、関数 4） — 破裂させると近くのプレイヤーを回復する実がなる、回復サボテンを作るデバイス。
- [wildlife_spawner_device](wildlife_spawner_device/README.md)（class、関数 19） — 野生動物（NPC）を出して、その性質（飼いならし・騎乗・エネルギーなど）を決めるデバイス。
- [emp_volume_hazard_rocketracing_device](emp_volume_hazard_rocketracing_device/README.md)（class、関数 3） — Rocket Racing の乗り物を減速させる設定可能な EMP ボリューム型ハザード。
- [scout_spire_device](scout_spire_device/README.md)（class、関数 10） — プレイヤーに様々な攻撃をしてくるボス的な環境エンカウンターのデバイス。起動距離、体力、シールド、レーザー攻撃のダメージなどを設定でき、起動・停止・破壊のイベントを持つ。
- [cinematic_sequence_device](cinematic_sequence_device/README.md)（class、関数 13） — アニメーション・トランスフォーム・オーディオのトラックを組み合わせたレベルシーケンスを再生するデバイス。
- [bank_vault_device](bank_vault_device/README.md)（class、関数 14） — 手順を始めると弱点が順に出て、全部壊すと開く金庫の扉。
- [hero_chest_rank](hero_chest_rank/README.md)（enum） — ヒーローチェストのランクを表す列挙型。
- [hero_chest_device](hero_chest_device/README.md)（class、関数 13） — 施錠・解錠できる壊せないチェスト。`enableable` を実装する。
- [overlord_spire_device](overlord_spire_device/README.md)（class、関数 13） — さまざまなアビリティでプレイヤーを攻撃する、ボス級の環境エンカウンターを作るデバイス。`has_spire_functionality` などを継承する。
- [supply_drop_spawner_device](supply_drop_spawner_device/README.md)（class、関数 6） — 空中から落下するサプライドロップを生成・設定するデバイス。カスタム武器や物資を提供でき、バルーン破壊・開封・着地・クレート破壊のイベントを持つ。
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
- [vehicle_spawner_drivable_reboot_van_device](vehicle_spawner_drivable_reboot_van_device/README.md)（class、関数 6） — `vehicle_spawner_device` と `reboot_van_interface` を実装する、運転可能なリブートバンのスポナー。再充電・リブート・カード購入のイベントや、再充電時間・進行減衰などの設定を持つ。
- `vehicle_spawner_xwing_device`（class） — `vehicle_spawner_device` を継承し、X-wingを設定してスポーンさせるデバイス。
- `vehicle_spawner_tie_fighter_device`（class） — `vehicle_spawner_device` を継承し、TIE ファイターを設定してスポーンさせるデバイス。
- `vehicle_spawner_n1_starfighter_device`（class） — `vehicle_spawner_device` を継承し、N-1 スターファイターを設定してスポーンさせるデバイス。
- `vehicle_spawner_armored_assault_tank_device`（class） — `vehicle_spawner_device` を継承し、装甲強襲戦車を設定してスポーンさせるデバイス。
- `vehicle_spawner_turbolaser_device`（class） — `vehicle_spawner_device` を継承し、ターボレーザータレットを設定してスポーンさせるデバイス。
- `vehicle_spawner_df9_device`（class） — `vehicle_spawner_device` を継承し、DF.9 タレットを設定してスポーンさせるデバイス。
- [vehicle_spawner_rocketracing_device](vehicle_spawner_rocketracing_device/README.md)（class） — `vehicle_spawner_device` を継承し、ロケットレーシング用車両を設定してスポーンさせるデバイス。車両から降りる入力を許可するかを決める `AllowVehicleExitInput` を持つ。
- [vehicle_spawner_armored_transport_device](vehicle_spawner_armored_transport_device/README.md)（class） — `vehicle_spawner_device` を継承し、装甲輸送車を設定してスポーンさせるデバイス。フィールド `Vault` を持つ。
- [hive_stash_style](hive_stash_style/README.md)（enum） — ハイブスタッシュの見た目のスタイルを表す列挙型。
- [hive_stash_device](hive_stash_device/README.md)（class、関数 15） — 中に何かが入っているかもしれない、奇妙な有機物のデバイス。`enableable` と `healthful` を実装する。
- [physics_boulder_device](physics_boulder_device/README.md)（class、関数 3） — 外れ落ちて `agent`・乗り物・クリーチャー・構造物にダメージを与える物理ボルダーのデバイス。`physics_object_base_device` を継承する。
- [physics_object_base_device](physics_object_base_device/README.md)（class） — ボルダーや木など、物理ベースのゲームプレイ要素の基底クラス。`prop_spawner_base_device` を継承する。
- [physics_tree_device](physics_tree_device/README.md)（class、関数 3） — 切り倒せて、プレイヤー・乗り物・クリーチャー・構造物にダメージを与える物理ツリーのデバイス。`physics_object_base_device` を継承する。
- [stat_creator_device](stat_creator_device/README.md)（class、関数 9） — ゲーム終了やラウンド終了の判定に使えるスコアボード用スタットを生成するデバイス。個人・チーム・全員に適用でき、値の変化・レベル変化・最大到達のイベントを持つ。
- [stat_powerup_device](stat_powerup_device/README.md)（class、関数 2） — `agent` のスタットを増減させるパワーアップデバイス。`powerup_device` を継承する。
- [health_powerup_device](health_powerup_device/README.md)（class、関数 2） — `agent` の体力やシールドを回復するパワーアップデバイス。`powerup_device` を継承する。
- [air_vent_device](air_vent_device/README.md)（class、関数 3） — `agent`・乗り物・その他のオブジェクトを上空へ押し上げるデバイス。
- [attribute_evaluator_device](attribute_evaluator_device/README.md)（class、関数 1） — 他デバイスからの信号を受けたとき、`agent` が設定した条件をすべて満たすかを調べて、`PassEvent` か `FailEvent` に信号を送る分岐デバイス。`trigger_base_device` を継承する。
- [ball_spawner_device](ball_spawner_device/README.md)（class、関数 2） — さまざまな種類のボールをスポーンするデバイス。スポーンしたボールに関する HUD 要素も制御できる。
- [base_item_spawner_device](base_item_spawner_device/README.md)（class、関数 2） — アイテムをスポーンするデバイスの基底クラス。
- [beacon_device](beacon_device/README.md)（class、関数 5） — ワールド内の視覚効果や HUD マーカーを指定位置に表示するデバイス。
- [billboard_device](billboard_device/README.md)（class、関数 8） — 看板にカスタムのテキストメッセージを表示するデバイス。
- [button_device](button_device/README.md)（class、関数 8） — `agent` が操作すると他のデバイスを作動させられるボタンを作るデバイス。
- [capture_area_device](capture_area_device/README.md)（class、関数 17） — 入ったプレイヤーで効果を起こすエリア。チームで占領したり、持っている間に点を入れたり、アイテムを届ける場所にしたりできる。
- [capture_item_spawner_device](capture_item_spawner_device/README.md)（class、関数 2） — 旗などのゲーム目標となるアイテムを1つスポーンして追跡するデバイス。
- [channel_device](channel_device/README.md)（class、関数 1） — 受け取った信号ごとにイベントを送る単純な中継デバイス。複数のデバイスをつなぐのに使え、プレイスペースへのイベント送信も可能。
- [class_and_team_selector_device](class_and_team_selector_device/README.md)（class、関数 6） — `class_designer_device` と組み合わせ、作成したクラスをいつ・どのように `agent` が選べるかを制御するデバイス。
- [class_designer_device](class_designer_device/README.md)（class、関数 2） — `class_and_team_selector_device` と組み合わせてクラスベースのゲームプレイを作るデバイス。クラスの属性とインベントリ装備を定義する。
- [collectible_object_device](collectible_object_device/README.md)（class、関数 4） — 収集アイテムをワールドに置くデバイス。
- [color_changing_tiles_device](color_changing_tiles_device/README.md)（class、関数 6） — `agent` が触れると色が変わるタイルを作るデバイス。
- [conditional_button_device](conditional_button_device/README.md)（class、関数 16） — 決まったアイテムを持っているときだけ押せるボタン。
- [damage_amplifier_powerup_device](damage_amplifier_powerup_device/README.md)（class、関数 2） — `agent` の与ダメージを一時的に増幅するパワーアップデバイス。そのとき使っている武器すべてに適用される。`powerup_device` を継承する。
- [elimination_manager_device](elimination_manager_device/README.md)（class） — `agent` や指定ターゲットが倒されたときにアイテムをスポーンするデバイス。`base_item_spawner_device` を継承する。
- `experience_settings_device`（class） — ゲームモードの大まかなプロパティをカスタマイズするデバイス。
- [explosive_device](explosive_device/README.md)（class、関数 4） — 破壊または作動したときに周囲の半径内にダメージを与えるハザード。
- [fuel_pump_device](fuel_pump_device/README.md)（class、関数 4） — 乗り物の燃料源になるデバイス。壊れると `agent` や環境に大きなダメージを与えることもある。
- `grind_powerup_device`（class） — `agent` があらゆる表面を、視覚・音響効果つきで滑れるようにするパワーアップデバイス。`powerup_device` を継承する。
- `holoscreen_device`（class） — 時計などの用意された画像を表示するホログラム画面を作るデバイス。
- [hud_message_device](hud_message_device/README.md)（class、関数 6） — 1人以上の `agent` にカスタムの HUD メッセージを表示するデバイス。
- [item_granter_device](item_granter_device/README.md)（class、関数 14） — `agent` にアイテムを付与するデバイス。アイテムは `agent` の位置に落とすか、インベントリに直接追加できる。
- [item_spawner_device](item_spawner_device/README.md)（class、関数 6） — プレイヤーが拾って使えるアイテムを設定してスポーンするデバイス。`base_item_spawner_device` を継承する。
- [lock_device](lock_device/README.md)（class、関数 6） — ドアの状態とアクセス可否をカスタマイズするデバイス。ドアが付いたアセットでのみ動作する。
- [map_indicator_device](map_indicator_device/README.md)（class、関数 4） — ミニマップと全体マップにカスタムの注目地点やマーカーを作るデバイス。
- [matchmaking_portal_device](matchmaking_portal_device/README.md)（class、関数 2） — プレイヤーを別の島へ連れて行き、体験同士をつなぐデバイス。
- [movement_modulator_speed](movement_modulator_speed/README.md)（class） — `movement_modulator_device.Speed`で、速度の効果の倍率と持続時間を設定するために使う。
- [movement_modulator_impulse](movement_modulator_impulse/README.md)（class） — `movement_modulator_device.Impulse`でimpulseの効果を設定するために使う。
- [movement_modulator_device](movement_modulator_device/README.md)（class、関数 7） — `agent` と乗り物の速度を一時的に変えるデバイス。
- [objective_device](objective_device/README.md)（class、関数 14） — 目標として選べる、壊せるデバイスの一覧を提供するデバイス。`healthful`・`damageable` などを実装する。
- [perception_trigger_device](perception_trigger_device/README.md)（class、関数 4） — `agent` とデバイスの間の視線に基づいて出力イベントを発火する、特殊な `trigger_base_device`。
- [pinball_bumper_device](pinball_bumper_device/README.md)（class、関数 3） — 作動するとプレイヤーをノックバックしたりダメージを与えたりスコアを与えたりするバンパーのデバイス。
- [pinball_flipper_device](pinball_flipper_device/README.md)（class、関数 3） — 触れたプレイヤーを動かし、ダメージやスコアを与えるデバイス。既定ではどのプレイヤーが正面から触れても作動する。
- [powerup_device](powerup_device/README.md)（class、関数 10） — `ItemPickedUpEvent` など共通のイベントを持つ、パワーアップデバイスの基底クラス。`creative_device_base` を継承する。
- [prop_o_matic_manager_device](prop_o_matic_manager_device/README.md)（class、関数 7） — Prop-o-Matic 武器の機能と、プレイヤーが使ったときのゲームの反応をカスタマイズするデバイス。
- [prop_spawner_base_device](prop_spawner_base_device/README.md)（class、関数 4） — プロップオブジェクトをスポーンするデバイスの基底クラス。
- [pulse_trigger_device](pulse_trigger_device/README.md)（class、関数 12） — 衝突したプレイヤーにダメージを与えるデバイス。他のデバイスを作動させるトリガーとしても使える。
- [radio_device](radio_device/README.md)（class、関数 7） — `creative_device_base` を継承するラジオデバイス。デバイス自身、または登録した1人以上の `agent` に厳選された音楽を再生する。
- [rng_device](rng_device/README.md)（class、関数 4） — 最小値と最大値の間で乱数を生成するデバイス。生成値が勝利値以上なら `WinEvent`、未満なら `LoseEvent` を発する。最大値・最小値が出たときのイベントもある。
- [round_settings_device](round_settings_device/README.md)（class、関数 7） — ラウンド制ゲームの挙動を調整するデバイス。ラウンドごとの `agent` のインベントリや報酬などを定義し、ラウンド開始イベント（`RoundBeginEvent`）と現在のラウンド番号（`RoundNumber`）を持つ。
- [score_manager_device](score_manager_device/README.md)（class、関数 10） — 体験内のトリガーでスコアを操作するデバイス。最大トリガー回数に達したときの `MaxTriggersEvent` や、スコア出力の `ScoreOutputEvent` を持つ。
- [shooting_range_target_device](shooting_range_target_device/README.md)（class、関数 7） — `agent` が撃って様々なイベントを起こせる、カスタマイズ可能な単体のポップアップターゲットのデバイス。ブルズアイヒットやノックダウン、出入りのイベントを持つ。
- [shooting_range_target_track_device](shooting_range_target_track_device/README.md)（class、関数 13） — プレイヤーが撃って様々なイベントを起こせる、カスタマイズ可能なポップアップターゲットを並べたトラックのデバイス。ブルズアイヒットやノックダウンなどのイベントを持つ。
- [support_a_creator_device](support_a_creator_device/README.md)（class） — クリエイターのサポートコードに基づく他コンテンツをプレイヤーに案内するデバイス。起動するとサポート画面が開く。このデバイスは非推奨でサポート終了。
- `sword_in_the_stone_device`（class） — 島に Infinity Blade を設置するデバイス。設置すると、チームに関係なくすべてのプレイヤーが入手できる。
- [team_settings_and_inventory_device](team_settings_and_inventory_device/README.md)（class、関数 6） — My Island 設定では足りないチームとインベントリの構成を提供するデバイス。敵撃破、チームメンバーの撃破・スポーン、リスポーン切れなどのイベントを持つ。
- [teleporter_device](teleporter_device/README.md)（class、関数 8） — `agent` や `creative_props` を場所間で瞬時に移動させるカスタマイズ可能なリフトのデバイス。島内の移動や別島へのテレポートに使え、入場・テレポート完了のイベントを持つ。
- [timed_objective_device](timed_objective_device/README.md)（class、関数 10） — プレイヤーがタイマーを開始・停止して目標を進める（攻撃/防衛の爆弾など）ゲームモードを構成するデバイス。開始・終了・一時停止・再開・再スタート・完了のイベントを持つ。
- [timer_device](timer_device/README.md)（class、関数 23） — 経過時間を数えるタイマー。カウントダウンにもストップウォッチにも使える。
- [tracker_device](tracker_device/README.md)（class、関数 23） — agent ごとの目標（数を数える課題）を作って HUD に出すデバイス。
- [trick_tile_device](trick_tile_device/README.md)（class、関数 10） — 作動すると設置されたタイルを破壊するトラップデバイス。タイル除去時の `ActivatedEvent` と作動時の `TriggeredEvent` を持つ。
- [trigger_base_device](trigger_base_device/README.md)（class、関数 10） — 各種トリガーデバイスの基底クラス。派生に `trigger_device` や `perception_trigger_device` などがある。
- [trigger_device](trigger_device/README.md)（class、関数 1） — 他のリンクされたデバイスへイベントを中継するデバイス。`agent` が作動させると `TriggeredEvent` を発し、作動した `agent` を送る（いない場合は `false`）。
- [vending_machine_device](vending_machine_device/README.md)（class、関数 4） — アイテムを保持してスポーンさせる自動販売機デバイス。アイテムごとに任意のコストを設定でき、最大3つを持ち、ピッケルで叩くと切り替わる。`ItemSpawnedEvent` を持つ。
- `visual_effect_powerup_device`（class） — `agent` が拾ったときに視覚効果（発光やアウトライン）を発生させるパワーアップデバイス。`powerup_device` を継承する。
- [signal_remote_manager_device](signal_remote_manager_device/README.md)（class、関数 2） — Signal Remote アイテムが送る Primary / Secondary シグナルにカスタム応答を設定するデバイス。`PrimarySignalEvent` と `SecondarySignalEvent` を持つ。
- [creative_device](creative_device/README.md)（class、関数 18） — カスタムクリエイティブデバイスを作るために継承する基底クラス。継承したクラスは次回の Verse ビルド後に UEFN のコンテンツブラウザに現れる。
- [creative_device_base](creative_device_base/README.md)（class、関数 1） — `creative_device` の基底クラス。
- [creative_device_asset](creative_device_asset/README.md)（class） — クリエイティブデバイスを表す内部用のアセット型。
- [creative_object](creative_object/README.md)（class、関数 13） — クリエイティブデバイスとプロップの基底クラス。
- [creative_object_interface](creative_object_interface/README.md)（interface、関数 2） — クリエイティブオブジェクトの共通インターフェース。`positional` と `has_tags` を継承する。
- [creative_prop](creative_prop/README.md)（class、関数 19） — 島に配置された、またはスポーンされた Fortnite のプロップ。`creative_object` と `invalidatable` を継承する。
- [creative_prop_asset](creative_prop_asset/README.md)（class） — `creative_prop` のインスタンスをスポーンするために使うアセット。
- [spawn_prop_result](spawn_prop_result/README.md)（enum） — `SpawnProp` の結果を表す列挙型。
- [device_ai_interaction_result](device_ai_interaction_result/README.md)（struct） — `device_event_ai_interaction` のペイロードを表す構造体。
- [carryable_spawner_agent_impact_result](carryable_spawner_agent_impact_result/README.md)（struct） — `device_event_carryable_spawner_agent_impact` のペイロードを表す構造体。
- [move_to_result](move_to_result/README.md)（enum） — `MoveTo` の結果を表す列挙型。

### `/Fortnite.com/Devices/Patchwork`
- [patchwork_device](patchwork_device/README.md)（class、関数 2） — 音楽を組み立てるPatchworkデバイス16種類の、共通の親クラス。Verseからできるのは、有効と無効の切り替えだけ。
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

### `/Fortnite.com/Devices/CreativeAnimation`
- [cubic_bezier_parameters](cubic_bezier_parameters/README.md)（struct） — ベジェ補間のパラメーターを定義する構造体（3次ベジェ曲線）。
- [keyframe_delta](keyframe_delta/README.md)（struct） — キーフレームの絶対位置ではなく差分（デルタ）で指定する構造体。初期位置を基準に扱えるようにする。
- [animation_mode](animation_mode/README.md)（enum） — アニメーションの再生モードを表す列挙型。
- [animation_controller_state](animation_controller_state/README.md)（enum） — `animation_controller` の状態を表す列挙型。
- [await_next_keyframe_result](await_next_keyframe_result/README.md)（enum） — `animation_controller.AwaitNextKeyframe` 関数の結果を表す列挙型。
- [animation_controller](animation_controller/README.md)（class、関数 7） — `creative_prop` の位置を動かしたりアニメーションさせたりするためのクラス。`creative_prop.GetAnimationController` で取得し、`SetAnimation` で動きを組み立てる。

### `/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes`
- [モジュール直下](InterpolationTypes/README.md)（関数 0、値 5）

### `/Fortnite.com/Items`
- [アイテムの一覧と渡し方](Items/README.md)（class 319 個）
- `Bandage_BR_PreSeason_Common`（class） — 旧版（レガシー）の `Bandage_BR_PreSeason_Common` アイテムを表す `entity` プレハブ。
- [CeilingZapper_BR_CH4MS1_Rare](CeilingZapper_BR_CH4MS1_Rare/README.md)（class） — 武器・アイテム `CeilingZapper_BR_CH4MS1_Rare` を表す `entity` プレハブ。旧版のため `CeilingZapper_OG_CH1S1_Rare` が代わりに用意されている。
- [CeilingZapper_BR_CH1S1_Rare](CeilingZapper_BR_CH1S1_Rare/README.md)（class） — 武器・アイテム `CeilingZapper_BR_CH1S1_Rare` を表す `entity` プレハブ。旧版のため `CeilingZapper_OG_CH1S1_Rare` が代わりに用意されている。
- `ChugJug_BR_CH1S2_Legendary`（class） — 旧版（レガシー）の `ChugJug_BR_CH1S2_Legendary` アイテムを表す `entity` プレハブ。
- [Grenade_BR_CH4MS1_Common](Grenade_BR_CH4MS1_Common/README.md)（class） — 武器・アイテム `Grenade_BR_CH4MS1_Common` を表す `entity` プレハブ。旧版のため `Grenade_OG_CH1S1_Common` が代わりに用意されている。
- `MedKit_BR_PreSeason_Uncommon`（class） — 旧版（レガシー）の `MedKit_BR_PreSeason_Uncommon` アイテムを表す `entity` プレハブ。
- `ShieldPotion_BR_PreSeason_Rare`（class） — アイテム用のエンティティクラス `ShieldPotion_BR_PreSeason_Rare`（`entity` を継承）。レガシー版アイテムのプレハブにあたる。
- `SmallShieldPotion_BR_CH1S2_Uncommon`（class） — アイテム用のエンティティクラス `SmallShieldPotion_BR_CH1S2_Uncommon`（`entity` を継承）。レガシー版アイテムのプレハブにあたる。
- `SpeedBoostLow_Creative_V1_Uncommon`（class） — アイテム用のエンティティクラス `SpeedBoostLow_Creative_V1_Uncommon`（`entity` を継承）。レガシー版アイテムのプレハブにあたる。
- `SpeedBoostMedium_Creative_V1_Rare`（class） — アイテム用のエンティティクラス `SpeedBoostMedium_Creative_V1_Rare`（`entity` を継承）。レガシー版アイテムのプレハブにあたる。
- `SpeedBoostHigh_Creative_V1_Epic`（class） — アイテム用のエンティティクラス `SpeedBoostHigh_Creative_V1_Epic`（`entity` を継承）。レガシー版アイテムのプレハブにあたる。
- [WallDynamo_BR_CH4MS1_Rare](WallDynamo_BR_CH4MS1_Rare/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `WallDynamo_OG_CH1S1_Rare` を使う。
- [WallDynamo_BR_CH1S1_Rare](WallDynamo_BR_CH1S1_Rare/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `WallDynamo_OG_CH1S1_Rare` を使う。
- [telekineticon_hold_point](telekineticon_hold_point/README.md)（enum） — `telekineticon_component.HoldPoint` に使い、オブジェクトのどの位置を保持するかを決める列挙型（`enum<open>`）。
- [telekineticon_hold_orientation](telekineticon_hold_orientation/README.md)（enum） — `telekineticon_component.HoldOrientation` に使い、保持中のオブジェクトの回転の扱いを決める列挙型（`enum<open>`）。
- [telekineticon_component](telekineticon_component/README.md)（class、関数 2） — オブジェクトをつかんで操作するテレキネシスコンポーネント。つかむ（`GrabPropEvent`）、落とす（`DropPropEvent`）、保持が壊れる（`BreakHoldPropEvent`）のイベントを持つ。

### `/Fortnite.com/Weapons`
- [武器の一覧と渡し方](Weapons/README.md)（class 1133 個）
- [BurstAssaultRifle_BR_CH4MS1_Common](BurstAssaultRifle_BR_CH4MS1_Common/README.md)（class） — 武器・アイテム `BurstAssaultRifle_BR_CH4MS1_Common` を表す `entity` プレハブ。旧版のため `BurstAssaultRifle_OG_CH1S1_Common` が代わりに用意されている。
- [BurstAssaultRifle_BR_CH4MS1_Uncommon](BurstAssaultRifle_BR_CH4MS1_Uncommon/README.md)（class） — 武器・アイテム `BurstAssaultRifle_BR_CH4MS1_Uncommon` を表す `entity` プレハブ。旧版のため `BurstAssaultRifle_OG_CH1S1_Uncommon` が代わりに用意されている。
- [BurstAssaultRifle_BR_CH4MS1_Rare](BurstAssaultRifle_BR_CH4MS1_Rare/README.md)（class） — 武器・アイテム `BurstAssaultRifle_BR_CH4MS1_Rare` を表す `entity` プレハブ。旧版のため `BurstAssaultRifle_OG_CH1S1_Rare` が代わりに用意されている。
- [BurstAssaultRifle_BR_CH4MS1_Epic](BurstAssaultRifle_BR_CH4MS1_Epic/README.md)（class） — 武器・アイテム `BurstAssaultRifle_BR_CH4MS1_Epic` を表す `entity` プレハブ。旧版のため `BurstAssaultRifle_OG_CH1S1_Epic` が代わりに用意されている。
- [BurstAssaultRifle_BR_CH4MS1_Legendary](BurstAssaultRifle_BR_CH4MS1_Legendary/README.md)（class） — 武器・アイテム `BurstAssaultRifle_BR_CH4MS1_Legendary` を表す `entity` プレハブ。旧版のため `BurstAssaultRifle_OG_CH1S1_Legendary` が代わりに用意されている。
- `DragonsBreathShotgun_BR_CH2S5_Epic`（class） — 旧版（レガシー）の `DragonsBreathShotgun_BR_CH2S5_Epic` アイテムを表す `entity` プレハブ。
- `DragonsBreathShotgun_BR_CH2S5_Legendary`（class） — 旧版（レガシー）の `DragonsBreathShotgun_BR_CH2S5_Legendary` アイテムを表す `entity` プレハブ。
- `EightBitShotgun_BR_CH7S4_Common`（class） — 旧版（レガシー）の `EightBitShotgun_BR_CH7S4_Common` 武器を表す `entity` プレハブ。
- `EightBitShotgun_BR_CH7S4_Uncommon`（class） — 旧版（レガシー）の `EightBitShotgun_BR_CH7S4_Uncommon` 武器を表す `entity` プレハブ。
- `EightBitShotgun_BR_CH7S4_Rare`（class） — 旧版（レガシー）の `EightBitShotgun_BR_CH7S4_Rare` 武器を表す `entity` プレハブ。
- `EightBitShotgun_BR_CH7S4_Epic`（class） — 旧版（レガシー）の `EightBitShotgun_BR_CH7S4_Epic` 武器を表す `entity` プレハブ。
- `EightBitShotgun_BR_CH7S4_Legendary`（class） — 旧版（レガシー）の `EightBitShotgun_BR_CH7S4_Legendary` 武器を表す `entity` プレハブ。
- [GuidedMissile_BR_CH4MS1_Epic](GuidedMissile_BR_CH4MS1_Epic/README.md)（class） — 武器・アイテム `GuidedMissile_BR_CH4MS1_Epic` を表す `entity` プレハブ。旧版のため `GuidedMissile_OG_CH1S3_Epic` が代わりに用意されている。
- [GuidedMissile_BR_CH4MS1_Legendary](GuidedMissile_BR_CH4MS1_Legendary/README.md)（class） — 武器・アイテム `GuidedMissile_BR_CH4MS1_Legendary` を表す `entity` プレハブ。旧版のため `GuidedMissile_OG_CH1S3_Legendary` が代わりに用意されている。
- `OverclockedEightBitShotgun_BR_CH7S4_Exotic`（class） — 旧版（レガシー）の `Overclocked8BitShotgun_BR_CH7S4_Exotic` 武器を表す `entity` プレハブ。
- [PumpShotgun_BR_CH4MS1_Common](PumpShotgun_BR_CH4MS1_Common/README.md)（class） — 武器・アイテム `PumpShotgun_BR_CH4MS1_Common` を表す `entity` プレハブ。旧版のため `PumpShotgun_OG_CH1S1_Common` が代わりに用意されている。
- [PumpShotgun_BR_CH4MS1_Uncommon](PumpShotgun_BR_CH4MS1_Uncommon/README.md)（class） — 武器・アイテム `PumpShotgun_BR_CH4MS1_Uncommon` を表す `entity` プレハブ。旧版のため `PumpShotgun_OG_CH1S1_Uncommon` が代わりに用意されている。
- [PumpShotgun_BR_CH4MS1_Rare](PumpShotgun_BR_CH4MS1_Rare/README.md)（class） — 武器・アイテム `PumpShotgun_BR_CH4MS1_Rare` を表す `entity` プレハブ。旧版のため `PumpShotgun_OG_CH1S3_Rare` が代わりに用意されている。
- [PumpShotgun_BR_CH4MS1_Epic](PumpShotgun_BR_CH4MS1_Epic/README.md)（class） — 武器・アイテム `PumpShotgun_BR_CH4MS1_Epic` を表す `entity` プレハブ。旧版のため `PumpShotgun_OG_CH1S6_Epic` が代わりに用意されている。
- [PumpShotgun_BR_CH4MS1_Legendary](PumpShotgun_BR_CH4MS1_Legendary/README.md)（class） — 武器・アイテム `PumpShotgun_BR_CH4MS1_Legendary` を表す `entity` プレハブ。旧版のため `PumpShotgun_OG_CH1S6_Legendary` が代わりに用意されている。
- [ExoticReconBow_BR_CH7S2_Exotic](ExoticReconBow_BR_CH7S2_Exotic/README.md)（class） — 武器・アイテム `ExoticReconBow_BR_CH7S2_Exotic` を表す `entity` プレハブ。旧版のため `ReconBow_BR_CH7S2_Exotic` が代わりに用意されている。
- [Revolver_BR_CH4MS1_Common](Revolver_BR_CH4MS1_Common/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `Revolver_OG_CH1S1_Common` を使う。
- [Revolver_BR_CH4MS1_Uncommon](Revolver_BR_CH4MS1_Uncommon/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `Revolver_OG_CH1S1_Uncommon` を使う。
- [Revolver_BR_CH4MS1_Rare](Revolver_BR_CH4MS1_Rare/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `Revolver_OG_CH1S1_Rare` を使う。
- [Revolver_BR_CH4MS1_Epic](Revolver_BR_CH4MS1_Epic/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `Revolver_OG_CH1S1_Epic` を使う。
- [Revolver_BR_CH4MS1_Legendary](Revolver_BR_CH4MS1_Legendary/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `Revolver_OG_CH1S1_Legendary` を使う。
- [SubmachineGun_BR_CH4MS1_Common](SubmachineGun_BR_CH4MS1_Common/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `SubmachineGun_OG_CH1S1_Common` を使う。
- [SubmachineGun_BR_CH4MS1_Uncommon](SubmachineGun_BR_CH4MS1_Uncommon/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `SubmachineGun_OG_CH1S1_Uncommon` を使う。
- [SubmachineGun_BR_CH4MS1_Rare](SubmachineGun_BR_CH4MS1_Rare/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `SubmachineGun_OG_CH1S1_Rare` を使う。
- [VanguardBurstRifle_BR_CH7S3_Common](VanguardBurstRifle_BR_CH7S3_Common/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `SurgicalBurstRifle_BR_CH7S3_Common` を使う。
- [VanguardBurstRifle_BR_CH7S3_Uncommon](VanguardBurstRifle_BR_CH7S3_Uncommon/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `SurgicalBurstRifle_BR_CH7S3_Uncommon` を使う。
- [VanguardBurstRifle_BR_CH7S3_Rare](VanguardBurstRifle_BR_CH7S3_Rare/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `SurgicalBurstRifle_BR_CH7S3_Rare` を使う。
- [VanguardBurstRifle_BR_CH7S3_Epic](VanguardBurstRifle_BR_CH7S3_Epic/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `SurgicalBurstRifle_BR_CH7S3_Epic` を使う。
- [VanguardBurstRifle_BR_CH7S3_Legendary](VanguardBurstRifle_BR_CH7S3_Legendary/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `SurgicalBurstRifle_BR_CH7S3_Legendary` を使う。
- [Zapotron_OG_CH1S1_Legendary](Zapotron_OG_CH1S1_Legendary/README.md)（class） — 非推奨のエンティティクラス（`entity` を継承）。代わりに `Zapotron_OG_CH1S2_Legendary` を使う。

### `/Fortnite.com/LootPools`
- `fort_loot_pool_chest`（class） — 通常の Fortnite チェストのルートを抽選する `loot_pool`。
- `fort_loot_pool_chest_rare`（class） — 通常チェストが変化する上位版、レアなチェストのルートを抽選する `loot_pool`。
- `fort_loot_pool_ammo_box`（class） — Fortnite の弾薬ボックスのルートを抽選する `loot_pool`。
- `fort_loot_pool_ammo_box_rare`（class） — 弾薬ボックスが変化する上位版、レアな弾薬ボックスのルートを抽選する `loot_pool`。
- `fort_loot_pool_supply_drop`（class） — Fortnite のサプライドロップのルートを抽選する `loot_pool`。
- `fort_loot_pool_food_box`（class） — Fortnite のフードボックスのルートを抽選する `loot_pool`。

### `/Fortnite.com/AI`
- [モジュール直下](AI/README.md)（関数 2、値 0）
- [ai_action_error_type](ai_action_error_type/README.md)（enum） — AI アクションが失敗した結果の種類を表す列挙型（`enum<open>`）。
- [focus_interface](focus_interface/README.md)（interface、関数 1） — フォーカス用のインターフェース。
- [fort_leashable](fort_leashable/README.md)（interface、関数 3） — リーシュ（引き綱）できるオブジェクト用のインターフェース。
- [guard_actions_component](guard_actions_component/README.md)（class、関数 11） — Fortnite ガードの AI アクションを管理するコンポーネント。`npc_actions_component` を継承する。
- [guard_awareness_component](guard_awareness_component/README.md)（class、関数 1） — Fortnite ガードの知覚を管理するコンポーネント。`npc_awareness_component` を継承する。
- [navigation_result](navigation_result/README.md)（enum） — ナビゲーション要求の結果を表す列挙型。
- [navigation_action_error_type](navigation_action_error_type/README.md)（enum） — ナビゲーションアクションが失敗した結果の種類を表す列挙型。
- [navigation_action_success_type](navigation_action_success_type/README.md)（enum） — ナビゲーションアクションが成功した結果の種類を表す列挙型。
- [movement_type](movement_type/README.md)（enum） — 移動の種類を表す列挙型。`Walking`（歩く）と `Running`（走る）がある。
- [navigatable](navigatable/README.md)（interface、関数 5） — ナビゲーションの対象になれるオブジェクト用のインターフェース。
- [npc_actions_component](npc_actions_component/README.md)（class、関数 5） — Fortnite NPC の AI アクションを管理するコンポーネント。
- [npc_awareness_component](npc_awareness_component/README.md)（class） — Fortnite NPC の知覚を管理するコンポーネント。
- [npc_behavior](npc_behavior/README.md)（class、関数 5） — カスタムの NPC 挙動を作るために継承する抽象クラス。キャラクター定義アセット内でキャラクターに指定できる。
- [guard_alert_level](guard_alert_level/README.md)（enum） — Fortnite ガードの警戒レベルを表す列挙型。
- [npc_target_info](npc_target_info/README.md)（class） — 知覚した対象についての情報。
- [sidekick_mood](sidekick_mood/README.md)（enum） — Sidekick のムード（アニメーションを気分に合わせて変える状態）を表す列挙型。現在対応しているムードの一覧。
- [sidekick_reaction](sidekick_reaction/README.md)（enum） — Sidekick が再生できるリアクションの一覧を表す列挙型。
- [sidekick_component](sidekick_component/README.md)（class、関数 2） — すべての Sidekick に共通する機能を管理するコンポーネント。ムードの上書き（`MoodOverride`）、ムード変更・リアクション再生のイベント、待機アニメの有効化などを持つ。
- [npc_sidekick_component](npc_sidekick_component/README.md)（class、関数 3） — NPC のサイドキックの機能を管理するコンポーネント。`sidekick_component` を継承する。
- [equipped_sidekick_component](equipped_sidekick_component/README.md)（class、関数 3） — `agent` が装備しているサイドキックの機能を管理するコンポーネント。`sidekick_component` を継承する。
- [spark_mode_component](spark_mode_component/README.md)（class） — Spark モードに対応するエンティティを管理するコンポーネント。通行不可地形に入るときや視覚的な混雑を避けるとき、エンティティを浮遊する火花に変える。常時有効化と開始・終了のイベントを持つ。

### `/Fortnite.com/AI/movement_types`
- [モジュール直下](movement_types/README.md)（関数 0、値 2）

### `/Fortnite.com/Animation`

### `/Fortnite.com/Animation/PlayAnimation`
- [play_animation_result](play_animation_result/README.md)（enum） — `PlayAndAwait` 要求の結果を表す列挙型。
- [play_animation_layer](play_animation_layer/README.md)（enum） — アニメーションが再生される身体のレイヤーを表す列挙型。
- [play_animation_controller](play_animation_controller/README.md)（interface、関数 2） — オブジェクト上でアニメーションを再生するためのインターフェース。
- [play_animation_instance](play_animation_instance/README.md)（class、関数 4） — `play_animation_controller.Play` から作られ、照会や操作ができるアニメーションのインスタンス。
- [play_animation_state](play_animation_state/README.md)（enum） — 再生アニメーションのインスタンスがとりうる状態を表す列挙型。

### `/Fortnite.com/Assets`

### `/Fortnite.com/Abilities`
- [モジュール直下](Abilities/README.md)（関数 0、値 1）
- [fort_item_ability_component](fort_item_ability_component/README.md)（class、関数 2） — アイテムにアビリティを持たせる `component`。`ComponentData` と `Equipped` を持つ。
- [projectile_impact_result](projectile_impact_result/README.md)（struct） — 発射物が当たったときの結果のペイロード。
- [fort_projectile_component](fort_projectile_component/README.md)（class、関数 7） — 発射物の挙動を定義する基底の `component`。
- [projectile_template](projectile_template/README.md)（class） — スポーンできる発射物の基底の `entity`。
- [fort_template_ability_effect](fort_template_ability_effect/README.md)（class） — アビリティとゲームプレイのロジックを一か所で扱うためのプレハブ。`ability_effect` を継承する。
- [fort_template_ability_effect_component](fort_template_ability_effect_component/README.md)（class、関数 4） — テンプレートのアビリティ効果用コンポーネント。`ability_effect_component` を継承する。
- [fort_template_ability](fort_template_ability/README.md)（class、関数 3） — `fort_template_ability_effect` を使うテンプレートのアビリティ。`ActiveEffects` と `SpecHandle` を持つ。
- [fort_ability_attach_socket](fort_ability_attach_socket/README.md)（enum） — アビリティの要素をアタッチするソケットを表す列挙型。
- [fort_ability_point](fort_ability_point/README.md)（class、関数 1） — ability の timeline 上のある時点で、独自の Verse の処理を server 上で実行する。継承して AbilityPoint を override し、そのサブクラスを ability に追加する。fort_ability_point 自体は追加しないこと。単体では何もしない。
- [fort_ability_span](fort_ability_span/README.md)（class、関数 2） — ability の timeline 上の一定の区間で、独自の Verse の処理を server 上で実行する。継承して AbilitySpanStarted と AbilitySpanStopped を override し、そのサブクラスを ability に追加する。fort_ability_span 自体は追加しないこと。単体では何もしない。
- [fort_ability_attribute](fort_ability_attribute/README.md)（enum） — アビリティが扱う属性の種類を表す列挙型。
- [fort_ability_attribute_modifier](fort_ability_attribute_modifier/README.md)（enum） — アビリティの属性に対する修飾の種類を表す列挙型。
- [fort_attribute_modifier](fort_attribute_modifier/README.md)（struct） — Fortnite の属性に対する修飾を表す構造体。
- [fort_ability_attribute_modifier_span](fort_ability_attribute_modifier_span/README.md)（class） — タイムライン上の区間で属性を修飾する要素。`fort_ability_timeline_element_span` を継承する。
- [fort_ability_attribute_modifier_point](fort_ability_attribute_modifier_point/README.md)（class） — タイムライン上の一点で属性を修飾する要素。`fort_ability_timeline_element_point` を継承する。
- [fort_damage_behavior](fort_damage_behavior/README.md)（enum） — ダメージを与えるときの挙動を表す列挙型。
- [fort_ability_damage_point](fort_ability_damage_point/README.md)（class） — タイムライン上の一点でダメージを与える要素。`fort_ability_timeline_element_point` を継承する。
- [fort_ability_timeline_element_point](fort_ability_timeline_element_point/README.md)（class） — アビリティのタイムラインで、一点で起こる要素の基底クラス。`Timeline` の要素を継承する。
- [fort_ability_particle_system_element_point](fort_ability_particle_system_element_point/README.md)（class） — タイムライン上の一点でパーティクルシステムを再生する要素。`fort_ability_timeline_element_point` を継承する。
- [fort_ability_sound_element_point](fort_ability_sound_element_point/README.md)（class） — タイムライン上の一点でサウンドを鳴らす要素。`fort_ability_timeline_element_point` を継承する。
- [fort_ability_status_effect_point](fort_ability_status_effect_point/README.md)（class） — タイムライン上の一点でステータス効果を与える要素。`fort_ability_timeline_element_point` を継承する。
- [fort_ability_status_effect_burn_point](fort_ability_status_effect_burn_point/README.md)（class） — タイムライン上の一点で燃焼のステータス効果を与える要素。`fort_ability_status_effect_point` を継承する。
- [fort_ability_status_effect_removal_point](fort_ability_status_effect_removal_point/README.md)（class） — タイムライン上の一点でステータス効果を取り除く要素。`fort_ability_timeline_element_point` を継承する。
- [fort_ability_timeline_element_span](fort_ability_timeline_element_span/README.md)（class） — アビリティのタイムラインで、区間にわたる要素の基底クラス。`Timeline` の要素を継承する。
- [fort_ability_animation_element_span](fort_ability_animation_element_span/README.md)（class） — アビリティのタイムラインでアニメーションを再生する区間要素。`fort_ability_timeline_element_span` を継承する。
- [fort_ability_particle_system_element_span](fort_ability_particle_system_element_span/README.md)（class） — タイムライン上の区間でパーティクルシステムを再生する要素。`fort_ability_timeline_element_span` を継承する。
- [fort_ability_sound_element_span](fort_ability_sound_element_span/README.md)（class） — タイムライン上の区間でサウンドを鳴らす要素。`fort_ability_timeline_element_span` を継承する。
- [fort_heal_behavior](fort_heal_behavior/README.md)（enum） — 回復するときの挙動を表す列挙型。
- [fort_ability_heal_point](fort_ability_heal_point/README.md)（class） — タイムライン上の一点で回復させる要素。`fort_ability_timeline_element_point` を継承する。
- [fort_ability_projectile_point](fort_ability_projectile_point/README.md)（class） — `projectile_template` で定義した発射物を発射する、タイムライン上の一点の要素。
- [fort_target_query_affiliation](fort_target_query_affiliation/README.md)（enum） — ターゲットクエリがどの陣営（所属）を対象にするかを表す列挙型。
- [fort_reticle_ability_target_query](fort_reticle_ability_target_query/README.md)（class） — レティクルを基準に探すアビリティのターゲットクエリ。`ability_target_query` を継承する。
- [fort_wedge_ability_target_query](fort_wedge_ability_target_query/README.md)（class） — くさび形の範囲を探すアビリティのターゲットクエリ。`ability_target_query` を継承する。
