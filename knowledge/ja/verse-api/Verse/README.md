# Verse（`/Verse.org`）の API 目次

> 要約: Verse（`/Verse.org`）の API 目次
> 対象: UEFN v44.10 ／ モジュール:

### `/Verse.org/Progression`
- [quest_participant_info](quest_participant_info/README.md)（class、関数 3） — 参加者がクエストとどう関わるかを表すクラス（`member_info_interface` を継承）。`Contribute`・`Observe`・`Receive` を持つ。
- [quest_membership](quest_membership/README.md)（class） — クエストと参加者を参加情報とともに結び付ける記録クラス。`Quest`・`Participant`・`Info` を持つ。
- [quest_error](quest_error/README.md)（class） — クエスト参加の呼び出しを受け付けられないときに返されるエラー（抽象クラス）。
- [quest](quest/README.md)（class、関数 8） — 動的な参加と最終的な完了状態を持つ達成可能な目標（`objective` を継承する抽象クラス）。`Collection` と参加・離脱のイベントを持つ。
- [quest_complete_event_data](quest_complete_event_data/README.md)（struct） — `quest_collection.CompleteEvent` が届けるデータ構造体。`Quest` と完了理由 `Reason` を持つ。
- [quest_collection](quest_collection/README.md)（class、関数 3） — クエスト参加の唯一の情報源。スコープごとに1つのコレクションにクエストを置く。参加・離脱・完了のイベントと、クエスト・参加者の一覧を持つ。
- [quest_membership_complete_event_data](quest_membership_complete_event_data/README.md)（struct） — `quest_participant.CompleteEvent` が届けるデータ構造体。`Membership` と `Reason` を持つ。
- [quest_participant](quest_participant/README.md)（class、関数 3） — クエストに参加してメンバーシップを保持する主体の抽象クラス。`agent_quest_participant` が1人のエージェント用。参加・離脱・完了のイベントを持つ。
- [agent_quest_participant](agent_quest_participant/README.md)（class） — `agent` に裏付けられたクエスト参加者（`quest_participant` を継承）。`Agent` を持つ。
- [has_objective](has_objective/README.md)（interface、関数 1） — `objective` を持つ型が実装するインターフェース。`Objective` を持つ。
- [objective_state](objective_state/README.md)（enum） — 目標のライフサイクル状態を表す列挙型（`enum<open>`）。
- [has_objective_contributors](has_objective_contributors/README.md)（interface、関数 2） — 貢献したエージェントを追跡する目標型に実装するインターフェース。`Contributors` を持つ。
- [objective_error](objective_error/README.md)（class） — 目標のライフサイクル呼び出しを受け付けられないときに返されるエラー（抽象クラス）。
- [complete_objective_reason](complete_objective_reason/README.md)（class） — 目標が完了した理由を表す抽象クラス。
- [succeed_objective_reason](succeed_objective_reason/README.md)（class） — 目標の作業が達成されたことを表す `complete_objective_reason`。
- [fail_objective_reason](fail_objective_reason/README.md)（class） — 目標の作業をもう達成できないことを表す `complete_objective_reason`。
- [objective_complete_event_data](objective_complete_event_data/README.md)（struct） — `objective.CompleteEvent` が届けるデータ構造体。`Objective` と完了理由 `Reason` を持つ。
- [objective](objective/README.md)（class、関数 11） — `Inactive`・`Active`・`Complete` のライフサイクルを持つ追跡可能な作業単位。状態 `State` と完了・進捗・有効化・無効化のイベントを持つ。

### `/Verse.org/SceneGraph`
- [モジュール直下](SceneGraph/README.md)（関数 4、値 0）
- [entity_streaming_policy](entity_streaming_policy/README.md)（enum） — エンティティのクライアントへのストリーミングモードを表す列挙型。
- [children_streaming_policy](children_streaming_policy/README.md)（enum） — 子エンティティのクライアントへのストリーミングモードを表す列挙型。
- [execution_listenable](execution_listenable/README.md)（class、関数 2） — 物理フェーズなどからの DeltaTime ベースのコールバックを購読・待機できる `listenable(float)`。
- [easing_window](easing_window/README.md)（struct） — イージング関数と相対的な時間窓を組み合わせた構造体。`Easing` を持つ。
- [easeable](easeable/README.md)（interface、関数 1） — イージング挙動を起動するためのインターフェース（`cancelable` を継承）。
- [component](component/README.md)（class、関数 10） — SceneGraph でロジックとデータを書くための基底クラス。`Entity` と `TickEvents` を持つ。
- [scene_event](scene_event/README.md)（interface） — SendUp / SendDown で entity の間に送る出来事の interface（自分でクラスを作って実装する）。
- [entity](entity/README.md)（class、関数 44） — シーンに置く物の土台です。`entity`そのものは入れ物で、見た目や動きは`component`を付けて足し、`entity`どうしを親子につないで大きな物を組み立てます。
- [entity_prefab](entity_prefab/README.md)（class） — エディターで定義されたプレハブへの参照型。生成されたダイジェストコードだけが参照すべきものとされる。
- [entity_handle](entity_handle/README.md)（class、関数 1） — entityを指す参照。中身のentityは`GetEntity[]`で取り出す。
- [icon_component](icon_component/README.md)（class、関数 2） — エンティティのアイコンを保持するコンポーネント（`has_icon` を継承）。`Icon` を持つ。
- [origin](origin/README.md)（interface、関数 1） — エンティティの代わりの原点（既定では親）を提供するインターフェース。
- [entity_origin](entity_origin/README.md)（class、関数 1） — `transform_component` に代わりの原点としてエンティティを与えるクラス（`origin` を継承）。
- [rarity](rarity/README.md)（class） — レア度の基底クラス（Color を持つ）。子クラスほど高いレア度。
- [uncommon_rarity](uncommon_rarity/README.md)（class） — アンコモン（common_rarity の子）。
- [rare_rarity](rare_rarity/README.md)（class） — レア（uncommon_rarity の子）。
- [epic_rarity](epic_rarity/README.md)（class） — エピック（rare_rarity の子）。
- [legendary_rarity](legendary_rarity/README.md)（class） — レジェンダリー（epic_rarity の子）。
- [rarity_component](rarity_component/README.md)（class、関数 2） — エンティティのレアリティを示すコンポーネント。`Rarity` を持つ。
- [stackable_component](stackable_component/README.md)（class、関数 7） — エンティティに付けると他のエンティティとマージ（スタック）できるようになる抽象コンポーネント。スタックサイズ変更のイベントなどを持つ。
- [change_stack_size_result](change_stack_size_result/README.md)（class） — スタックサイズ変更の結果を表すクラス。対象コンポーネント、変更前後のスタックサイズを持つ。
- [change_max_stack_size_result](change_max_stack_size_result/README.md)（class） — 最大スタックサイズ変更の結果を表すクラス。対象コンポーネント、変更前後の最大スタックサイズを持つ。
- [has_merge_rules](has_merge_rules/README.md)（interface、関数 2） — エンティティのマージに参加するコンポーネントが実装するマージルール用インターフェース。
- [basic_stackable_component](basic_stackable_component/README.md)（class、関数 2） — `stackable_component` を継承するスタック可能コンポーネントの基本実装。
- [tick_events](tick_events/README.md)（class） — フレーム更新の離散的なフェーズを表すクラス。`PrePhysics`・`PostPhysics` などを購読できる。
- [transform_component](transform_component/README.md)（class） — entity の位置を持つ component（Global / Local / Origin）。
- [camera_body](camera_body/README.md)（class） — 物理カメラのボディ（センサーの大きさとずれ mm・ISO・シャッター速度）。@experimental。
- [camera_component](camera_component/README.md)（class、関数 2） — カメラの物理的な本体・レンズや撮影上の特性を表す抽象コンポーネント。
- [camera_director_component](camera_director_component/README.md)（class、関数 1） — カメラの選択と、有効なカメラが変わるときのブレンドを担当するコンポーネント（`camera_component` を継承）。
- [camera_lens](camera_lens/README.md)（class） — 物理カメラのレンズ（焦点距離 mm・F 値・スクイーズ・絞り羽根の数）。@experimental。
- [camera_modifier_stack](camera_modifier_stack/README.md)（class、関数 1） — カメラ状態用のモディファイアスタック（`modifier_stack(camera_state)` を継承）。
- [camera_modifier](camera_modifier/README.md)（class、関数 1） — カメラの出力状態を変更できるオブジェクトの基底クラス（`modifier(camera_state)` を継承）。
- [camera_projection_mode](camera_projection_mode/README.md)（enum） — カメラの投影方法（Perspective / Orthographic）。
- [camera_state](camera_state/README.md)（class） — カメラの描画状態（位置・回転・投影・body・lens・クリップ距離など）。@experimental。
- [camera_transition_initial_orientation](camera_transition_initial_orientation/README.md)（enum） — `camera_transition` 開始時に、入ってくるカメラの初期向きをどうするかを決める列挙型（`enum<open>`）。
- [camera_transition](camera_transition/README.md)（class） — カメラ切り替えの遷移（Blend と Duration 秒）。
- [camera_mode_blend](camera_mode_blend/README.md)（class） — カメラ遷移の補間方法の基底（pop / linear / smoothstep / smootherstep / orbit）。
- `camera_mode_blend_pop`（class） — 対象のカメラモードへ即座に切り替える `camera_mode_blend`。補間は行わない。
- [camera_mode_blend_linear](camera_mode_blend_linear/README.md)（class） — 2つのカメラモードの間を線形に補間してブレンドする `camera_mode_blend`。
- `camera_mode_blend_smoothstep`（class） — smoothstep 関数で2つのカメラモード間をブレンドする `camera_mode_blend`。
- `camera_mode_blend_smootherstep`（class） — smootherstep 関数で2つのカメラモード間をブレンドする `camera_mode_blend`。
- [camera_mode_blend_orbit](camera_mode_blend_orbit/README.md)（class） — 回り込み（orbit）の遷移。DrivingBlend で進み方の補間を決める。
- [orthographic_camera_component](orthographic_camera_component/README.md)（class） — 平行投影のカメラ（OrthographicProjectionWidth）。
- [perspective_camera_component](perspective_camera_component/README.md)（class） — 透視投影のカメラ（FieldOfView、ラジアン）。
- [physical_camera_component](physical_camera_component/README.md)（class） — 物理カメラ（Body と Lens を持つ）。
- [skeletal_animation](skeletal_animation/README.md)（class、関数 1） — スケルトンを変更してメッシュをアニメーションさせるスケルタルアニメーション（`modifier(skeleton)` を継承）。
- [play_skeletal_animation_result](play_skeletal_animation_result/README.md)（struct） — スケルタルアニメーション再生の結果を表す構造体。`Animation` と `Easeable` を持つ。
- [skeleton](skeleton/README.md)（class） — ボーンやセット・チェーンの集まりであるスケルトン。
- [basic_interactable_component](basic_interactable_component/README.md)（class、関数 4） — 機能を組み合わせて使えるインタラクタブルコンポーネント（`interactable_component` を継承）。操作中のエージェント `InteractingAgents` を持つ。
- [interactable_component](interactable_component/README.md)（class、関数 10） — 一般的なインタラクションを扱うコンポーネント（`enableable` を実装）。開始・成功・キャンセルのイベントを持つ。
- [interactable_cooldown](interactable_cooldown/README.md)（class） — インタラクト後の全体クールダウン（Duration 秒、RemainingDuration、終わると ExpiredEvent）。
- [interactable_cooldown_per_agent](interactable_cooldown_per_agent/README.md)（class、関数 2） — agent ごとのクールダウン（Duration 秒）。
- [interactable_duration](interactable_duration/README.md)（class、関数 2） — 長押しの秒数（InteractDuration）と同時にインタラクトできる人数の上限（MaxSimultaneousInteractors）。
- [interactable_success_limit](interactable_success_limit/README.md)（class、関数 1） — 成功できる回数の上限（MaxSuccessfulInteractions）と今までの成功回数。
- [capsule_light_component](capsule_light_component/README.md)（class） — カプセル形状から全方向に光を放つライトコンポーネント（`light_component` を継承）。強度・減衰半径・光源半径などを持つ。
- [collision_interaction](collision_interaction/README.md)（enum） — 2 つの体積の反応（Ignore・Overlap・Block）。
- [collision_channel](collision_channel/README.md)（class） — 体積の種類（CollisionChannels の stationary / dynamic / avatar / visibility / camera / physics）。
- [collision_channel_to_interaction](collision_channel_to_interaction/README.md)（type） — collision_channel を受け取って collision_interaction を返す関数の型。
- [collision_profile](collision_profile/README.md)（class） — 自分のチャンネル（Channel）と、相手のチャンネルごとの反応を返す関数（GetChannelInteraction）。
- [overlap_hit](overlap_hit/README.md)（struct） — 重なりの結果 1 件（Source / Target の component・体積・transform）。
- [sweep_hit](sweep_hit/README.md)（struct） — スイープの結果 1 件（当たった距離・接点・法線・相手の component と体積）。
- [contact_point](contact_point/README.md)（struct）
- [collision_hit](collision_hit/README.md)（struct） — 物理エンジンでの衝突の結果。has_collision::GetCollisionEvent() を参照。
- [collision_volume](collision_volume/README.md)（class、関数 2） — 衝突形状の基底（Collidable・Queryable の切り替えとローカル transform）。
- [collision_element](collision_element/README.md)（class） — 1 つの体積と 1 つの collision_profile を持つ体積の基底（CollisionProfile を変えられる）。
- [collision_capsule](collision_capsule/README.md)（class） — Up 軸に沿ったカプセルの体積（Radius と Length）。
- [collision_sphere](collision_sphere/README.md)（class） — 球の体積（Radius）。
- [collision_point](collision_point/README.md)（class） — 点の体積。
- [collision_box](collision_box/README.md)（class） — 軸に沿った箱の体積（Extents は中心からの半分の大きさ）。
- [component_handle](component_handle/README.md)（class、関数 2） — 型`t`のcomponentを指す参照。中身は`GetComponent[]`で取り出す。
- [directional_light_component](directional_light_component/README.md)（class） — 無限遠の光源から来る光を再現するライトコンポーネント。照度 `Illuminance` と光源の角度 `SourceAngleDegrees` を持つ。
- [light_component](light_component/README.md)（class、関数 3） — SceneGraph のライトコンポーネントの基底クラス（`enableable` を実装）。影の有無・色フィルターなどを持つ。
- [mesh_component](mesh_component/README.md)（class、関数 3） — エンティティの位置に `mesh` を描画するコンポーネント（`enableable` を実装）。衝突・クエリ・可視などの設定を持つ。
- [mesh_part_handle](mesh_part_handle/README.md)（class） — sweep_hit、overlap_hit、collision_hit の片側にある mesh_component と、任意の mesh_part を指す。ただし、それらへのアクセスはできない。
- [occupancy_component](occupancy_component/README.md)（class、関数 6） — 自分の entity を、他の 1 つの entity に占有させ、その占有者の agent に操作（possess）させられるようにする component。
- [particle_system_component](particle_system_component/README.md)（class、関数 5） — エンティティの位置に `particle_system` をスポーンするコンポーネント（`enableable` を実装）。
- [possessable_component](possessable_component/README.md)（class、関数 1） — エージェントが憑依できるエンティティを示すコンポーネント。`Agent` を持つ。
- [rect_light_component](rect_light_component/README.md)（class） — 長方形の面から指向性のある光を放つライトコンポーネント（`light_component` を継承）。強度・減衰半径・幅・高さ・バーンドアなどを持つ。
- [sound_component](sound_component/README.md)（class、関数 5） — サウンドコンポーネントの抽象基底クラス（`enableable` を実装）。
- [sphere_light_component](sphere_light_component/README.md)（class） — 四方八方を照らす明かりです。電球、たいまつ、光るアイテムのように、1か所から周りへ広がる光に使います。
- [spot_light_component](spot_light_component/README.md)（class） — 一点から円錐状に光を放つスポットライトコンポーネント（`light_component` を継承）。強度・減衰半径・光源半径・内外の円錐角を持つ。
- [float_range](float_range/README.md)（struct） — 最小値と最大値の組（@experimental）。

### `/Verse.org/SceneGraph/CollisionChannels`
- [CollisionChannels](CollisionChannels/README.md)（class 6 個） — 当たり判定で「相手は何の仲間か」を分ける6種類の型。`collision_profile`を自分で作るときに使う。

### `/Verse.org/SceneGraph/CollisionProfiles`
- [モジュール直下](CollisionProfiles/README.md)（関数 0、値 8）

### `/Verse.org/SceneGraph/KeyframedMovement`
- [easing_function](easing_function/README.md)（class、関数 1） — イージング関数の基底クラス（Evaluate で入力 0〜1 → 出力）。
- [cubic_bezier_easing_function](cubic_bezier_easing_function/README.md)（class、関数 1） — 3次ベジェのイージング関数（`easing_function` を継承）。基本的な値は `CubicBezierEasingFunctions` を参照。
- [linear_easing_function](linear_easing_function/README.md)（class） — 一定速度のイージング（制御点の既定値）。
- [ease_cubic_bezier_easing_function](ease_cubic_bezier_easing_function/README.md)（class） — ゆっくり始まり、速くなり、ゆっくり終わるイージング（制御点の既定値）。
- [ease_in_cubic_bezier_easing_function](ease_in_cubic_bezier_easing_function/README.md)（class） — ゆっくり始まって速くなるイージング（制御点の既定値）。
- [ease_out_cubic_bezier_easing_function](ease_out_cubic_bezier_easing_function/README.md)（class） — 速く始まってゆっくり終わるイージング（制御点の既定値）。
- [ease_in_out_cubic_bezier_easing_function](ease_in_out_cubic_bezier_easing_function/README.md)（class） — 始まりと終わりが対称にゆっくりなイージング（制御点の既定値）。
- [keyframed_movement_playback_mode](keyframed_movement_playback_mode/README.md)（class） — アニメーションの再生方法を制御する抽象クラス。
- [oneshot_keyframed_movement_playback_mode](oneshot_keyframed_movement_playback_mode/README.md)（class） — 1 回再生して止まる再生モード。
- [loop_keyframed_movement_playback_mode](loop_keyframed_movement_playback_mode/README.md)（class） — 最後まで行ったら最初から繰り返す再生モード。
- [pingpong_keyframed_movement_playback_mode](pingpong_keyframed_movement_playback_mode/README.md)（class） — 最後まで行ったら逆向きに戻るのを繰り返す再生モード。
- [keyframed_movement_delta](keyframed_movement_delta/README.md)（class） — keyframed movement の 1 区間（相対 transform・Duration 秒・Easing）。
- [keyframed_movement_component](keyframed_movement_component/README.md)（class、関数 7） — エンティティのテレポートと、単純なキーフレームアニメーションを提供するコンポーネント。再生・停止・一時停止などのイベントを持つ。

### `/Verse.org/Assets`
- [input_action](input_action/README.md)（class、関数 1） — 入力アクションを表すパラメトリッククラス `input_action`。
- [has_icon](has_icon/README.md)（interface） — アイコンを提供するインターフェース。

### `/Verse.org/Simulation`
- [モジュール直下](Simulation/README.md)（関数 4、値 0）
- [session](session/README.md)（class、関数 1） — ラウンドごとに1つだけ存在するインスタンスの型。現在のものを `GetSession` で取得する。
- [session_environment](session_environment/README.md)（enum） — セッションの環境を表す enum（Edit / Private / Live）。
- [agent](agent/README.md)（class、関数 2） — ゲームに参加する者（player や NPC）。entity の子クラス。
- [player](player/README.md)（class、関数 3） — 人が操作する agent。IsActive は参加中で、まだ抜けていないときに成功する。
- [editable](editable/README.md)（class） — エディターでの編集可能フィールドを示すアトリビュート。ツールチップ `ToolTip` とカテゴリ `Categories` を持つ。
- [editable_text_box](editable_text_box/README.md)（class） — テキストボックスで編集するフィールド用の `editable`。複数行か `MultiLine` と最大長 `MaxLength` を持つ。
- [editable_slider](editable_slider/README.md)（class、関数 1） — スライダーで編集する数値フィールド用の `editable`。最小値・最大値・刻み・指数・マウス感度などを持つ。
- [editable_number](editable_number/README.md)（class、関数 1） — 数値フィールド用の `editable`。最小値・最大値・スピンボックスの刻みを持つ。
- [editable_vector_slider](editable_vector_slider/README.md)（class、関数 1） — スライダーで編集するベクトルフィールド用の `editable`。比率維持・正規化の表示、成分の範囲などを持つ。
- [editable_vector_number](editable_vector_number/README.md)（class、関数 1） — ベクトル数値フィールド用の `editable`。比率維持・正規化の表示、成分の最小・最大値などを持つ。
- [editable_container](editable_container/README.md)（class） — コンテナ型フィールド用の `editable`。要素の並べ替えを許可するか `AllowReordering` を持つ。

### `/Verse.org/Simulation/Tags`
- [has_tags](has_tags/README.md)（interface、関数 7） — tag を足し・外し・調べる interface。entity、creative_device などの creative object が実装する。
- [tag](tag/README.md)（class） — tag の基底クラス（castable）。継承で階層を作り、親の型で検索すると子の tag も見つかる。
- [tag_key](tag_key/README.md)（struct） — AddTag が返す、足した 1 個を指す値（= で比べられる）。
- [tag_search_sort_type](tag_search_sort_type/README.md)（enum） — タグ検索の並び順を表す列挙型。
- [tag_search_criteria](tag_search_criteria/README.md)（class） — 古い tag API の詳しい検索条件（Required / Preferred / Exclusion と SortType）。
- [tag_view](tag_view/README.md)（interface、関数 3） — 旧タグ API のタグを問い合わせられるコレクションを表すインターフェース。代わりに `has_tags` インターフェースを使う。

### `/Verse.org/Predicts`
- [モジュール直下](Predicts/README.md)（関数 2、値 0）

### `/Verse.org/Native`
- [モジュール直下](Native/README.md)（関数 1、値 0）

### `/Verse.org/Concurrency`
- [モジュール直下](Concurrency/README.md)（関数 1、値 0）
- [awaitable](awaitable/README.md)（interface、関数 2） — 待機できる `payload` を持つイベントが実装するパラメトリックなインターフェース。
- [task](task/README.md)（class、関数 3） — `awaitable(t)` を実装する抽象タスク型 `task`。

### `/Verse.org/Diagnostics`
- [export_metadata](export_metadata/README.md)（class） — カテゴリ・キー・値を持つエクスポート用メタデータのアトリビュート。

### `/Verse.org/Verse`
- [モジュール直下](Verse/README.md)（関数 48、値 2）
- [cancelable](cancelable/README.md)（interface、関数 1） — Cancel で以後の処理を止める interface（Subscribe の戻り値など）。
- [classifiable_subset](classifiable_subset/README.md)（class、関数 6） — 型で問い合わせられる要素の集まり（@experimental）。MakeClassifiableSubset で作り、+ で合わせられる。
- [clock](clock/README.md)（interface、関数 1） — 時刻を返す interface。timer は ReferenceClock の進みに合わせて進む（timer 自身も clock）。
- [diagnostic](diagnostic/README.md)（class） — ログにだけ出る不透明な診断メッセージ（diagnostic 同士・string と + でつなげる）。
- [disposable](disposable/README.md)（interface、関数 1） — 寿命が限られた物の interface（Dispose で後始末）。invalidatable はこれに IsValid を足したもの。
- [enableable](enableable/README.md)（interface、関数 3） — 有効化・無効化できるインスタンスを持つクラスが実装するインターフェース。
- [event](event/README.md)（class、関数 5） — 繰り返し Signal できる event。Signal は記憶されないので、Signal の後から Await しても再開しない。
- [invalidatable](invalidatable/README.md)（interface、関数 1） — 実行時に無効になりうるインスタンスを持つクラスが実装するインターフェース（`disposable` を継承）。
- [listenable](listenable/README.md)（interface、関数 1） — Await と Subscribe ができる interface（awaitable と subscribable の組み合わせ）。
- [locale](locale/README.md)（struct） — メッセージのローカライズに使う `locale` 構造体。
- [message](message/README.md)（class） — ローカライズ可能なテキストメッセージを表す `message` クラス。
- [result](result/README.md)（interface、関数 3） — 成功か失敗の結果を表す interface。MakeSuccess / MakeError で作る。
- [showable](showable/README.md)（interface） — 表示・非表示を切り替えられるインスタンスを持つクラスが実装するインターフェース。`Show` を持つ。
- [signalable](signalable/README.md)（interface、関数 2） — Signal できるものの interface（event が実装する）。
- [subscribable](subscribable/README.md)（interface、関数 2） — Subscribe で関数を登録できる interface。
- [playable_stop_reason](playable_stop_reason/README.md)（enum） — playable が止まった理由（Explicit = Stop を呼んだ、Finished = 終わりまで進んだ）。
- [playable](playable/README.md)（interface、関数 4） — 再生・一時停止・再開などを持つ抽象的な再生可能オブジェクトを表すインターフェース。`IsPlaying`・`IsPaused` などを持つ。
- [proxy_listenable](proxy_listenable/README.md)（class、関数 4） — listenable を包み、元の型へキャストできないようにするクラス。
- [timer_event_anchor](timer_event_anchor/README.md)（enum） — `timer.MakeSecondsEvent` や `timer.MakeIntervalEvent` に渡す時間の値が、どの位置を指すかの意味を定義する。タイマーの開始または終了を基準に定義した正の値は、Start/End の大小関係にかかわらず常にその範囲内にあり、タイマーの再生中に `StartSeconds` や `EndSeconds` が変わると、それに合わせて位置が移る。
- [timer_event](timer_event/README.md)（class、関数 1） — `timer`の[MakeSecondsEvent](timer/MakeSecondsEvent.md)と[MakeIntervalEvent](timer/MakeIntervalEvent.md)が返すイベントです。自分で作ることはできません。
- [timer](timer/README.md)（class、関数 9） — ReferenceClock を基準に進む秒数計（clock かつ playable）。PlayRate・StartSeconds・EndSeconds を持つ。
- [modifier](modifier/README.md)（interface、関数 2） — 変更の評価方法を提供するためにクラスが実装するパラメトリックなインターフェース `modifier`。
- [modifier_stack](modifier_stack/README.md)（class、関数 4） — モディファイアを順番に適用するモディファイアスタック（`modifier(t)` を継承）。
- [array](array/README.md)（builtin、関数 12） — 要素の並び。範囲外の添字は失敗し、+ でつなげられる。
- [float](float/README.md)（builtin、関数 2） — 64 ビットの浮動小数点数。0 での割り算や Inf・NaN の扱い。

### `/Verse.org/Verse/Easing`
- [モジュール直下](Easing/README.md)（関数 6、値 0）

### `/Verse.org/Random`
- [モジュール直下](Random/README.md)（関数 3、値 0）

### `/Verse.org/Timeline`
- [timeline_finish_reason](timeline_finish_reason/README.md)（class） — timeline.End に渡すすべての終了理由の基底クラス。
- [timeline_update_interrupt](timeline_update_interrupt/README.md)（class） — timeline の更新が中断された理由を示すクラス。
- [timeline_reentrant_update_interrupt](timeline_reentrant_update_interrupt/README.md)（class） — 再入した update の呼び出しによって timeline の更新が中断されたことを示す。
- [timeline_end_in_progress_update_interrupt](timeline_end_in_progress_update_interrupt/README.md)（class） — timeline が終了処理中のため、timeline の更新が実行されなかったことを示す。
- [timeline_update_range](timeline_update_range/README.md)（struct） — timeline 内の再生範囲を表す構造体。範囲と向きの両方を 2 つの float で表す。逆再生では PreviousTime >= CurrentTime になる点に注意。+/- Inf は有効な値。NaN が 1 つでもあれば無効とみなす。そうした範囲では新しい更新は行われず、Begin 済みの span はすべて `End` される。
- [timeline_element](timeline_element/README.md)（class） — タイムラインに追加できる要素の抽象クラス（`cancelable` を継承）。
- [timeline_element_point](timeline_element_point/README.md)（class、関数 2） — 時間軸上の 1 点を表す要素（Time）。
- [timeline_element_span](timeline_element_span/README.md)（class、関数 4） — 一定の時間範囲にわたるタイムライン要素の抽象クラス。Begin・Update・End がこの順に呼ばれる。
- [timeline](timeline/README.md)（class、関数 4） — timeline は、特定の時刻や時間範囲に対応する要素を 1 次元に並べたもので、要素は与えられた更新範囲や経過時間に応じた更新の挙動を定義する。`timeline` は範囲を明示しないと更新できず、「現在」時刻などの状態を持たないため、組み合わせて使える。再生に対応した timeline の実装は `playable_timeline` を参照。

### `/Verse.org/Colors`
- [モジュール直下](Colors/README.md)（関数 13、値 0）
- [color](color/README.md)（struct） — ACES 2065-1 の線形な RGB（R・G・B）。
- [color_alpha](color_alpha/README.md)（struct） — color とアルファ A の組。

### `/Verse.org/Colors/NamedColors`
- [モジュール直下](NamedColors/README.md)（関数 0、値 147）

### `/Verse.org/SpatialMath`
- [モジュール直下](SpatialMath/README.md)（関数 29、値 0）
- [rotation](rotation/README.md)（struct、関数 12） — 向きや「どれだけ回すか」を表す値。中の数字は直接見えないので、作る関数で組み立て、読む関数で角度や軸に戻します。
- [transform](transform/README.md)（struct） — 拡大（`Scale`）・回転（`Rotation`）・移動（`Translation`）の組。点に当てると拡大 → 回転 → 移動の順。既定値は移動 0・回転なし・拡大 1。
- [vector3](vector3/README.md)（struct、関数 7） — `float` 成分 3 つ（`Forward`・`Left`・`Up`、既定値 0.0）の struct。UE のワールドの X・−Y・Z にあたる（LUF）。`<persistable>` で、`=` で比べられる。演算子は `+ - * /` と前置 `-`。

### `/Verse.org/Presentation`
- [description_component](description_component/README.md)（class、関数 2） — エンティティの名前や説明などの詳細を保持するコンポーネント。`Name`・`Description`・`ShortDescription` を持つ。
- [has_description](has_description/README.md)（interface） — 説明的な名前やテキストを提供するインターフェース。

### `/Verse.org/Navigation`
- [navigation_path](navigation_path/README.md)（class、関数 1） — `FindPath` の 1 回の呼び出しで見つかった経路。segment は変化せず、呼び出すたびに新しいインスタンスが返る。
- [navigation_path_error](navigation_path_error/README.md)（class） — `FindPath` が経路を返さなかった理由。サブクラス 1 つが理由 1 つに対応する。
- [navigation_path_invalid_instigator_error](navigation_path_invalid_instigator_error/README.md)（class） — `Instigator` が存在しないか、シーンにいない。
- [navigation_path_start_non_navigable_error](navigation_path_start_non_navigable_error/README.md)（class） — 始点に、現在は移動可能な点がない。
- [navigation_path_destination_non_navigable_error](navigation_path_destination_non_navigable_error/README.md)（class） — 目的地に、現在は移動可能な点がない。
- [navigation_point](navigation_point/README.md)（class） — 経路の segment が始まる、または終わる場所。
- [navigation_path_segment](navigation_path_segment/README.md)（class） — 経路の 1 区間。`Start` から `End` まで。

### `/Verse.org/AgentGroup`
- [member_info_interface](member_info_interface/README.md)（interface） — エージェントグループでメンバー情報として使えることを示すインターフェース。
- [agent_group_interface](agent_group_interface/README.md)（interface、関数 2） — クラスがエージェントグループを提供することを示すインターフェース。メンバーの追加・削除のイベントなどを持つ。
- [agent_group](agent_group/README.md)（class、関数 5） — 共通の所有元を持つエージェントの集合を表すクラス。`agent_group_interface` を継承し、メンバーとその情報を保持する。
- `add_member_error`（class） — `agent_group.AddMember` が返すエラーすべての基底クラス。
- [remove_member_error](remove_member_error/README.md)（class） — `agent_group.RemoveMember` が返すエラーすべての基底クラス。

### `/Verse.org/Input`
- [モジュール直下](Input/README.md)（関数 1、値 0）
- [input_method](input_method/README.md)（enum） — プレイヤーが現在好んでいる入力方法を表す列挙型（`enum<open>`）。
- [available_input_devices](available_input_devices/README.md)（struct） — プレイヤーが現在使える入力デバイス（ゲームパッド、キーボード、マウス、タッチ）のフラグ構造体。実行中に更新される。
- [input_events](input_events/README.md)（class、関数 1） — 購読できるユーザー入力イベントのコンテナ。起動・キャンセルなどのイベントを持つ。
- [input_evaluation_phase](input_evaluation_phase/README.md)（enum） — input_action の評価ライフサイクルの段階。各入力アクションは BeginDetect から EndDetect までこれらの段階を進む。名前は input_events のイベントと一致する。
- [input_event](input_event/README.md)（class、関数 1） — input_action の状態が変わったときに Scene Graph を通して送られる scene event。Value の型は、イベントを発生させた input_action と同じ（logic、float、vector3 のいずれか）。イベントは logic_input_event、float_input_event、vector_input_event にマッチさせて扱う。汎用の input_event(t) には直接マッチできない。これらのイベントを扱うには component の OnReceive 関数を override する。true を返すとイベントを消費し、優先度の低い購読者には伝わらなくなる。
- `logic_input_event`（class） — ボタンを押すなど、logic 値の input_action が生成する input_event。
- `float_input_event`（class） — アナログトリガーなど、float 値の input_action が生成する input_event。
- `vector_input_event`（class） — 移動軸など、vector3 値の input_action が生成する input_event。
- [player_input](player_input/README.md)（class、関数 5） — プレイヤーごとの入力マネージャー。`GetPlayerInput` で取得し、好みの入力方法 `PreferredInputMethod` や使える入力デバイス `AvailableInputDevices` を扱える。
- [deproject_results](deproject_results/README.md)（struct） — ビューポート座標を逆投影して得たワールド空間のレイ。原点 `Origin` と方向 `Direction` を持つ。

### `/Verse.org/Input/Gameplay`
- [モジュール直下](Gameplay/README.md)（関数 0、値 1）

### `/Verse.org/Input/InputPriorities`
- [モジュール直下](InputPriorities/README.md)（関数 0、値 4）

### `/Verse.org/Input/UI`
- [モジュール直下](UI/README.md)（関数 0、値 26）

### `/Verse.org/Chat`
- [chat_channel](chat_channel/README.md)（class、関数 4） — チャットチャンネルの抽象基底クラス（`enableable` を継承）。名前 `Name` とグループ `Group` を持つ。
- [has_voice_member_info](has_voice_member_info/README.md)（interface） — `voice_channel` の権限などを指定するインターフェース（`member_info_interface` を継承）。配信可否 `CanBroadcast` を持つ。
- [has_text_member_info](has_text_member_info/README.md)（interface） — `text_channel` の権限などを指定するインターフェース（`member_info_interface` を継承）。送信可否 `CanSend` とメッセージスタイル `MessageStyle` を持つ。
- [text_message_style](text_message_style/README.md)（class） — テキストチャットの見た目（TextColor と ContextMessage）。
- [voice_channel](voice_channel/README.md)（class、関数 9） — 音声チャットで会話できるエージェントのグループを定義するチャンネル（`chat_channel` を継承）。
- [text_channel](text_channel/README.md)（class、関数 5） — テキストチャットで会話できるエージェントのグループを定義するチャンネル（`chat_channel` を継承）。システムメッセージの色とメッセージスタイルを持つ。
- [add_channel_error](add_channel_error/README.md)（class） — `AddChatChannel` でチャンネルを追加できなかったときに返されるエラー。
- [remove_channel_error](remove_channel_error/README.md)（class） — `RemoveChatChannel` でチャンネルを削除できなかったときに返されるエラー。

### `/Verse.org/Perception`
- [sense_detection_event](sense_detection_event/README.md)（class） — すべての感覚検出イベントに共通するフィールドを持つ `scene_event`。検出対象 `DetectedEntity` と検出状態 `DetectionState` を持つ。
- [sense_detection_state](sense_detection_state/README.md)（enum） — 知覚イベントが持つ、検出ライフサイクルの段階を表す列挙型（`enum<open>`）。
- [hearing_data](hearing_data/README.md)（class） — 聴覚の知覚データ。音の大きさ `Loudness`、位置 `Position`、サウンドタグ `SoundTags` を持つ。
- [hearing_filter](hearing_filter/README.md)（type） — 各 `hearing_detection_event` に対して呼ばれる述語型。`<decides><reads>` で、失敗するとイベントは購読者に届かない。
- [hearing_emitter_component](hearing_emitter_component/README.md)（class、関数 5） — entityを「聞かれる側」にするcomponent。鳴り続ける音と、1回だけの音の両方を出せる。
- [hearing_detector_component](hearing_detector_component/README.md)（class、関数 5） — entityに「音を聞く」役を持たせるcomponent。聞こえた相手を、フィルターを通してイベントで知らせる。
- [hearing_detector_handle](hearing_detector_handle/README.md)（class、関数 1） — `hearing_detector_component`を指すhandle。聞こえている間に、いまの`hearing_data`を聞くために使う。
- [hearing_detection_event](hearing_detection_event/README.md)（class） — 聴覚の知覚イベント（`sense_detection_event` を継承）。発生源・検出者・検出状態・聴覚データを持つ。
- [sight_data](sight_data/README.md)（class） — 視覚の知覚データ。明瞭さ `Clarity`、位置 `Position`、検出者の位置 `DetectorPosition` を持つ。
- [sight_filter](sight_filter/README.md)（type） — 各 `sight_detection_event` に対して呼ばれる述語型。`<decides><reads>` で、失敗するとイベントは購読者に届かない。
- [sight_emitter_component](sight_emitter_component/README.md)（class、関数 4） — entityを「見られる側」にするcomponent。どの点が見えれば見つかったことにするかも決められる。
- [sight_detector_component](sight_detector_component/README.md)（class、関数 4） — entityに「見る」役を持たせるcomponent。円すい形の視界に入った相手を、フィルターを通してイベントで知らせる。
- [sight_detector_handle](sight_detector_handle/README.md)（class、関数 1） — `sight_detector_component`を指すhandle。見えている間に、いまの`sight_data`を聞くために使う。
- [sight_detection_event](sight_detection_event/README.md)（class） — 視覚の知覚イベント（`sense_detection_event` を継承）。発生源・検出者・検出対象・検出状態・視覚データを持つ。
- [spatial_sense_emitter](spatial_sense_emitter/README.md)（interface、関数 1） — `spatial_sense_detector` と対で、コンポーネントに実装して空間的な感覚の発信源であることを示すインターフェース。
- [spatial_sense_detector](spatial_sense_detector/README.md)（interface、関数 2） — `spatial_sense_emitter` と対で、コンポーネントに実装して空間的な感覚の検出者であることを示すインターフェース。`EmitterType` を持つ。
- [touch_data](touch_data/README.md)（class） — 接触の知覚データ。元の collision_hit をそのまま持つため、受け取る側は衝撃、接触位置、法線、相手の entity への参照、そのほかプラットフォームが公開する衝突の項目を取得できる。
- [touch_filter](touch_filter/README.md)（type） — touch_detection_event ごとに呼ばれる述語。成功すると、そのイベントが購読者に届く。
- [touch_emitter_component](touch_emitter_component/README.md)（class、関数 2） — entityを、触覚で「触られる側」にするcomponent。
- [touch_detector_component](touch_detector_component/README.md)（class、関数 6） — entityに「触れたことを感じる」役を持たせるcomponent。メッシュの衝突をもとに、触れた・離れたを知らせる。
- [touch_detector_handle](touch_detector_handle/README.md)（class、関数 1） — `touch_detector_component`を指すhandle。触れている間に、いまの`touch_data`を聞くために使う。
- [touch_detection_event](touch_detection_event/README.md)（class） — 触れた・離れたを知らせるイベント。`touch_detector_component`に購読した受け手の`OnReceive`に届く。
