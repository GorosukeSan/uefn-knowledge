# Verse（`/Verse.org`）の API 目次

> 要約: entityとcomponent、イベント、計算、当たり判定など、Verseの土台になる型と関数の一覧です。`/Verse.org`の中を、モジュールごとに並べています。
> 対象: UEFN v44.10

## `/Verse.org/Progression`
- [quest_participant_info](quest_participant_info/README.md)（class、関数 3） — 参加のしかたを表す3つのスイッチです。進める人か、見る人か、報酬を受け取る人かを、参加ごとに決めます。
- [quest_membership](quest_membership/README.md)（class） — 「だれが、どのクエストに、どんな立場で参加しているか」を表す1件の記録です。
- [quest_error](quest_error/README.md)（class） — クエストへの参加や放棄を断るときに返すエラーの基底クラスです。
- [quest](quest/README.md)（class、関数 8） — 人が参加したり抜けたりできる目標です。objectiveを継承していて、「だれが参加しているか」と「どの集まりに属するか」が加わります。
- [quest_complete_event_data](quest_complete_event_data/README.md)（struct） — quest_collectionの`CompleteEvent`で届く、終わったクエストとその理由の組です。
- [quest_collection](quest_collection/README.md)（class、関数 3） — クエストを入れておく集まりです。だれがどのクエストに参加しているかは、ここにまとまっています。
- [quest_membership_complete_event_data](quest_membership_complete_event_data/README.md)（struct） — quest_participantの`CompleteEvent`で届く、終わったクエストへの参加の記録と理由の組です。
- [quest_participant](quest_participant/README.md)（class、関数 3） — クエストに参加する「参加者」です。プレイヤー1人のこともあれば、チームを1つの参加者として扱うこともできます。
- [agent_quest_participant](agent_quest_participant/README.md)（class） — プレイヤーやNPCなど、`agent`1人をクエストの参加者として表すクラスです。
- [has_objective](has_objective/README.md)（interface、関数 1） — 「中に目標を1つ持っている」ことを表すinterfaceです。
- [objective_state](objective_state/README.md)（enum） — objectiveがいまどの段階にあるかを表す値です。
- [has_objective_contributors](has_objective_contributors/README.md)（interface、関数 2） — 目標の側に「だれが進めているか」を記録させるためのinterfaceです。
- [objective_error](objective_error/README.md)（class） — 目標を始める、止める、終えるのを断るときに返すエラーの基底クラスです。
- [complete_objective_reason](complete_objective_reason/README.md)（class） — 目標やクエストが終わった理由を表す基底クラスです。
- [succeed_objective_reason](succeed_objective_reason/README.md)（class） — 目標を達成して終わった、という理由です。
- [fail_objective_reason](fail_objective_reason/README.md)（class） — もう達成できなくなって終わった、という理由です。
- [objective_complete_event_data](objective_complete_event_data/README.md)（struct） — objectiveの`CompleteEvent`で届く、終わった目標とその理由の組です。
- [objective](objective/README.md)（class、関数 11） — 「5個集める」「地点を守る」のような、達成したかどうかを追える目標の基底クラスです。

## `/Verse.org/SceneGraph`
- [モジュール直下](SceneGraph/README.md)（関数 4、値 0） — `entity`と`component`を中心にした、Scene Graphの型と関数のモジュールです。
- [entity_streaming_policy](entity_streaming_policy/README.md)（enum） — `entity`をプレイヤーの画面へいつ読み込むかを表す列挙型です。
- [children_streaming_policy](children_streaming_policy/README.md)（enum） — 子の`entity`を、親と一緒に読み込むか、別々に読み込むかを表す列挙型です。
- [execution_listenable](execution_listenable/README.md)（class、関数 2） — 毎フレーム、物理の前か後に届くイベントの型です。
- [easing_window](easing_window/README.md)（struct） — アニメーションの始めと終わりを、何秒かけて、どんなイージングでブレンドするかを決める設定です。
- [easeable](easeable/README.md)（interface、関数 1） — 再生中のアニメーションを、急に切らずになめらかに終わらせるためのインターフェースです。
- [component](component/README.md)（class、関数 10） — `entity`に付ける部品の基底クラスです。
- [scene_event](scene_event/README.md)（interface） — entityの階層に沿って送る知らせの型です。
- [entity](entity/README.md)（class、関数 44） — シーンに置く物の土台です。`entity`そのものは入れ物で、見た目や動きは`component`を付けて足し、`entity`どうしを親子につないで大きな物を組み立てます。
- [entity_prefab](entity_prefab/README.md)（class） — エディタで作ったプレハブを指す型です。自動で作られるコードのための物で、自分のコードには書きません。
- [entity_handle](entity_handle/README.md)（class、関数 1） — 「どの`entity`か」を指す参照です。`GetEntity[]`で、指している`entity`を取り出します。
- [icon_component](icon_component/README.md)（class、関数 2） — entityに絵（アイコン）を付けるcomponentです。
- [origin](origin/README.md)（interface、関数 1） — `entity`の位置の「基準になれる物」を表す型です。
- [entity_origin](entity_origin/README.md)（class、関数 1） — `entity`を位置の基準として渡すための型です。
- [rarity](rarity/README.md)（class） — レアリティの値の元になる型です。5段階のレアリティは、すべてこの型の仲間です。
- [uncommon_rarity](uncommon_rarity/README.md)（class） — 下から2番目のレアリティ（アンコモン、緑）です。
- [rare_rarity](rare_rarity/README.md)（class） — 5段階の真ん中のレアリティ（レア、青）です。
- [epic_rarity](epic_rarity/README.md)（class） — 上から2番目のレアリティ（エピック、紫）です。
- [legendary_rarity](legendary_rarity/README.md)（class） — いちばん上のレアリティ（レジェンダリー、金）です。
- [rarity_component](rarity_component/README.md)（class、関数 2） — entityにレアリティを付けるcomponentです。
- [stackable_component](stackable_component/README.md)（class、関数 7） — 同じ種類のアイテムを1つにまとめて、「弾 30個」のように数で持てるようにするcomponentです。
- [change_stack_size_result](change_stack_size_result/README.md)（class） — スタックの数が、いくつからいくつに変わったかを伝える結果です。
- [change_max_stack_size_result](change_max_stack_size_result/README.md)（class） — スタックの上限が変わったことを伝える結果です。
- [has_merge_rules](has_merge_rules/README.md)（interface、関数 2） — アイテムどうしをまとめる条件を、自分で足すためのinterfaceです。
- [basic_stackable_component](basic_stackable_component/README.md)（class、関数 2） — アイテムをスタックして「ポーション 3個」のように持てるようにする、標準のcomponentです。
- [tick_events](tick_events/README.md)（class） — 毎フレームの処理を、物理の前と後のどちらで実行するかを選べます。
- [transform_component](transform_component/README.md)（class） — `entity`の位置・向き・大きさを持つ部品です。
- [camera_body](camera_body/README.md)（class） — 実物のカメラの本体にあたる設定です。センサーの大きさ、ISO感度、シャッタースピードをまとめて持ちます。
- [camera_component](camera_component/README.md)（class、関数 2） — Scene Graphのカメラすべての基底クラスです。
- [camera_director_component](camera_director_component/README.md)（class、関数 1） — どのカメラを画面に出すかを、優先度で決めるcomponentです。
- [camera_lens](camera_lens/README.md)（class） — 実物のカメラのレンズにあたる設定です。写る広さとぼけ方を決めます。
- [camera_modifier_stack](camera_modifier_stack/README.md)（class、関数 1） — カメラのモディファイアを順番に並べておく、スタックの型です。
- [camera_modifier](camera_modifier/README.md)（class、関数 1） — カメラの見え方を途中で書き換えるモディファイアの基底クラスです。
- [camera_projection_mode](camera_projection_mode/README.md)（enum） — カメラが遠近を付けて写すか、付けずに写すかを表す列挙型です。
- [camera_state](camera_state/README.md)（class） — ある瞬間のカメラの写り方を、位置、向き、レンズまでまとめた値です。
- [camera_transition_initial_orientation](camera_transition_initial_orientation/README.md)（enum） — 切り替わった先のカメラが、最初にどちらを向くかを表す列挙型です。
- [camera_transition](camera_transition/README.md)（class） — カメラが切り替わるときの、ブレンドのしかたと秒数の組です。
- [camera_mode_blend](camera_mode_blend/README.md)（class） — カメラが切り替わるときのブレンドのしかたを表す、基底クラスです。
- `camera_mode_blend_pop`（class） — 次のカメラモードへ一瞬で切り替える `camera_mode_blend`。間はつながない。
- [camera_mode_blend_linear](camera_mode_blend_linear/README.md)（class） — 二つのカメラの間を、始めから終わりまで同じ速さで動かすブレンドです。
- `camera_mode_blend_smoothstep`（class） — 2つのカメラモードの間を smoothstep でなめらかにつなぐ `camera_mode_blend`。
- `camera_mode_blend_smootherstep`（class） — 2つのカメラモードの間を smootherstep でなめらかにつなぐ `camera_mode_blend`。
- [camera_mode_blend_orbit](camera_mode_blend_orbit/README.md)（class） — カメラの中心となる点の周りを、回り込むように切り替えるブレンドです。
- [orthographic_camera_component](orthographic_camera_component/README.md)（class） — 遠近を付けずに写すカメラです。近くの物も遠くの物も、同じ大きさに見えます。
- [perspective_camera_component](perspective_camera_component/README.md)（class） — 遠くの物ほど小さく写る、普通のカメラです。`FieldOfView`で写る広さを変えられます。
- [physical_camera_component](physical_camera_component/README.md)（class） — 実物のカメラのように、センサーの大きさとレンズの焦点距離で写り方を決めるカメラです。
- [skeletal_animation](skeletal_animation/README.md)（class、関数 1） — キャラクターなどのスケルトンを動かす、アニメーションのアセットを表す型です。
- [play_skeletal_animation_result](play_skeletal_animation_result/README.md)（struct） — `PlaySkeletalAnimation[]`の戻り値です。
- [skeleton](skeleton/README.md)（class） — キャラクターなどのスケルトンを表す型です。
- [basic_interactable_component](basic_interactable_component/README.md)（class、関数 4） — interactable_componentに、長押し、クールダウン、回数制限の設定を足した物です。
- [interactable_component](interactable_component/README.md)（class、関数 10） — 近づいた人に操作の表示を出し、インタラクトを受け付けます。
- [interactable_cooldown](interactable_cooldown/README.md)（class） — basic_interactable_componentに付ける、全員共通のクールダウンです。
- [interactable_cooldown_per_agent](interactable_cooldown_per_agent/README.md)（class、関数 2） — basic_interactable_componentに付ける、1人ごとのクールダウンです。
- [interactable_duration](interactable_duration/README.md)（class、関数 2） — basic_interactable_componentを長押しにする設定です。
- [interactable_success_limit](interactable_success_limit/README.md)（class、関数 1） — basic_interactable_componentを、決めた回数だけ成功したら使えなくする設定です。
- [capsule_light_component](capsule_light_component/README.md)（class） — 細長い光源から、周り全体を照らす明かりです。
- [collision_interaction](collision_interaction/README.md)（enum） — 2つの物が出会ったときの当たり方です。無視する、重なりだけ検出する、ぶつかって止まる、の3つがあります。
- [collision_channel](collision_channel/README.md)（class） — 当たり判定で、その物がどの種類に入るかを表す型です。
- [collision_channel_to_interaction](collision_channel_to_interaction/README.md)（type） — 「相手のチャンネルを受け取り、当たり方を返す関数」の型に付いた名前です。
- [collision_profile](collision_profile/README.md)（class） — 当たり判定の設定です。「自分はどの種類か」と「相手の種類ごとにどう当たるか」を1つにまとめています。
- [overlap_hit](overlap_hit/README.md)（struct） — FindOverlapHitsが返す、「今ここで重なっている相手」の1件分です。
- [sweep_hit](sweep_hit/README.md)（struct） — FindSweepHitsが返す、「動かしたら何に、どこで当たるか」の1件分です。
- [contact_point](contact_point/README.md)（struct） — 物どうしがぶつかった場所の、1点分の情報です。
- [collision_hit](collision_hit/README.md)（struct） — 物理で物どうしがぶつかった結果です。だれとだれが、どの点で当たったかが入っています。
- [collision_volume](collision_volume/README.md)（class、関数 2） — 当たり判定の形すべての基底クラスです。
- [collision_element](collision_element/README.md)（class） — 球や箱など、一つの形をまとめて扱うための型です。
- [collision_capsule](collision_capsule/README.md)（class） — 当たり判定を調べるときに渡す、縦長で両端の丸い形です。
- [collision_sphere](collision_sphere/README.md)（class） — 当たり判定を調べるときに渡す、球の形です。向きを気にせず「半径いくつ以内」で調べられます。
- [collision_point](collision_point/README.md)（class） — 当たり判定を調べるときに渡す、大きさの無い点です。
- [collision_box](collision_box/README.md)（class） — 当たり判定を調べるときに渡す、箱の形です。部屋やマス目のように、縦横高さの違う範囲を調べられます。
- [component_handle](component_handle/README.md)（class、関数 2） — 「どの`component`か」を指す参照です。
- [directional_light_component](directional_light_component/README.md)（class） — 太陽や月のように、どこにいても同じ向きから届く明かりです。
- [light_component](light_component/README.md)（class、関数 3） — Scene Graphの明かりすべての基底クラスです。
- [mesh_component](mesh_component/README.md)（class、関数 3） — `entity`の位置にメッシュを表示し、当たり判定を持たせます。
- [mesh_part_handle](mesh_part_handle/README.md)（class） — 当たり判定の結果に入っている、「どのメッシュが当たったか」を指す参照です。
- [occupancy_component](occupancy_component/README.md)（class、関数 6） — 1つの物を、同時に1人だけが使えるようにする`component`です。
- [particle_system_component](particle_system_component/README.md)（class、関数 5） — `entity`の位置に、煙や火花などのパーティクルを出します。
- [possessable_component](possessable_component/README.md)（class、関数 1） — キャラクターのentityに最初から付いている部品です。
- [rect_light_component](rect_light_component/README.md)（class） — 四角い面から照らす明かりです。モニター、窓、天井の照明パネルのように、光る面に幅がある物に使います。
- [sound_component](sound_component/README.md)（class、関数 5） — `entity`の位置で音を鳴らす`component`です。
- [sphere_light_component](sphere_light_component/README.md)（class） — 四方八方を照らす明かりです。電球、たいまつ、光るアイテムのように、1か所から周りへ広がる光に使います。
- [spot_light_component](spot_light_component/README.md)（class） — 1点から円すい形に照らす明かりです。懐中電灯、舞台の照明、見張りのサーチライトに使います。
- [float_range](float_range/README.md)（struct） — 最小値と最大値を1組で持つ構造体です。

## `/Verse.org/SceneGraph/CollisionChannels`
- [CollisionChannels](CollisionChannels/README.md)（class 6 個） — 当たり判定のために、物を種類分けする6つの型。

## `/Verse.org/SceneGraph/CollisionProfiles`
- [モジュール直下](CollisionProfiles/README.md)（関数 0、値 8） — よく使う当たり判定の設定を、そのまま使える形で8つ用意したモジュールです。

## `/Verse.org/SceneGraph/KeyframedMovement`
- [easing_function](easing_function/README.md)（class、関数 1） — 動きの緩急を表す、イージングの基底クラスです。
- [cubic_bezier_easing_function](cubic_bezier_easing_function/README.md)（class、関数 1） — 四つの数値で緩急の形を決める、イージングの基底クラスです。
- [linear_easing_function](linear_easing_function/README.md)（class） — 始めから終わりまで同じ速さで動かすイージングです。
- [ease_cubic_bezier_easing_function](ease_cubic_bezier_easing_function/README.md)（class） — すばやく動き出し、長めに減速して止まるイージングです。
- [ease_in_cubic_bezier_easing_function](ease_in_cubic_bezier_easing_function/README.md)（class） — ゆっくり始まり、終わりに向かって速くなるイージングです。
- [ease_out_cubic_bezier_easing_function](ease_out_cubic_bezier_easing_function/README.md)（class） — 始めがいちばん速く、終わりに向かって遅くなるイージングです。
- [ease_in_out_cubic_bezier_easing_function](ease_in_out_cubic_bezier_easing_function/README.md)（class） — ゆっくり動き出し、ゆっくり止まる、始めと終わりが対称のイージングです。
- [keyframed_movement_playback_mode](keyframed_movement_playback_mode/README.md)（class） — keyframed_movement_componentの動きを、1回で終えるか、くり返すかを表す基底クラスです。
- [oneshot_keyframed_movement_playback_mode](oneshot_keyframed_movement_playback_mode/README.md)（class） — `keyframed_movement_component`に「1回だけ動いて止まる」と伝える値です。
- [loop_keyframed_movement_playback_mode](loop_keyframed_movement_playback_mode/README.md)（class） — `keyframed_movement_component`に「最後まで行ったら、最初の場所に戻ってくり返す」と伝える値です。
- [pingpong_keyframed_movement_playback_mode](pingpong_keyframed_movement_playback_mode/README.md)（class） — `keyframed_movement_component`の動きを、行きと帰りで往復させ続ける値です。
- [keyframed_movement_delta](keyframed_movement_delta/README.md)（class） — keyframed movement の 1 区間（相対 transform・Duration 秒・Easing）。
- [keyframed_movement_component](keyframed_movement_component/README.md)（class、関数 7） — `entity`を、決めておいた道のりどおりに動かします。

## `/Verse.org/Assets`
- [input_action](input_action/README.md)（class、関数 1） — 「ジャンプ」「次のタブ」のような、操作1つを表す型です。
- [has_icon](has_icon/README.md)（interface） — アイコンの画像を持っていることを表すインターフェースです。

## `/Verse.org/Simulation`
- [モジュール直下](Simulation/README.md)（関数 4、値 0） — 時間を待つ`Sleep`、始まってからの秒数、今のセッションの取得と、`@editable`に付ける設定がそろったモジュールです。
- [session](session/README.md)（class、関数 1） — 今のラウンドを表す値です。`GetSession()`で取り、`weak_map`のキーにして「島に1つだけの変数」を作るために使います。
- [session_environment](session_environment/README.md)（enum） — 今動いているのが、制作中のセッション・プレイテスト・公開版のどれかを表す値です。
- [agent](agent/README.md)（class、関数 2） — ゲームに参加している者を表します。人（player）もNPCも`agent`です。
- [player](player/README.md)（class、関数 3） — 人が操作している参加者です。agentの一種で、NPCは含みません。
- [editable](editable/README.md)（class） — フィールドの値を、エディタの詳細パネルから変えられるようにする属性です。
- [editable_text_box](editable_text_box/README.md)（class） — 文字列の項目を、複数行で書ける入力欄にする属性です。
- [editable_slider](editable_slider/README.md)（class、関数 1） — 数値の項目を、スライダーで動かせるようにする属性です。
- [editable_number](editable_number/README.md)（class、関数 1） — 数値の項目に、入力できる範囲と刻みを付ける属性です。
- [editable_vector_slider](editable_vector_slider/README.md)（class、関数 1） — `vector3`などの成分を、それぞれスライダーで動かせるようにする属性です。
- [editable_vector_number](editable_vector_number/README.md)（class、関数 1） — `vector3`などの項目に、成分ごとの範囲と刻みを付ける属性です。
- [editable_container](editable_container/README.md)（class） — 配列の項目で、エディタから要素を並べ替えられるかどうかを決める属性です。

## `/Verse.org/Simulation/Tags`
- [has_tags](has_tags/README.md)（interface、関数 7） — tagを付ける・外す・調べる関数をまとめたinterfaceです。
- [tag](tag/README.md)（class） — entity・デバイス・プレイヤーに付ける目印の基底クラスです。
- [tag_key](tag_key/README.md)（struct） — `AddTag`で付けたタグ1個を指すキーです。
- [tag_search_sort_type](tag_search_sort_type/README.md)（enum） — 古いタグ検索で、結果をタグの順に並べるかどうかを選ぶ列挙型です。
- [tag_search_criteria](tag_search_criteria/README.md)（class） — 「この目印が必要」「これは除く」と条件を組んで探すための、古い検索の設定です。
- [tag_view](tag_view/README.md)（interface、関数 3） — 古いタグAPIで、付いているタグを調べるためのinterfaceです。

## `/Verse.org/Predicts`
- [モジュール直下](Predicts/README.md)（関数 2、値 0） — `<predicts>`を支える、エンジン内部用のモジュールです。

## `/Verse.org/Native`
- [モジュール直下](Native/README.md)（関数 1、値 0） — digestの宣言に付く属性を集めたモジュールです。

## `/Verse.org/Concurrency`
- [モジュール直下](Concurrency/README.md)（関数 1、値 0） — 終わるのを待てる物（`awaitable`と`task`）のモジュールです。
- [awaitable](awaitable/README.md)（interface、関数 2） — `Await()`で待てる物の共通の型です。
- [task](task/README.md)（class、関数 3） — `spawn`で始めた処理を表します。`Await()`で終わるのを待ち、結果を受け取れます。

## `/Verse.org/Diagnostics`
- [export_metadata](export_metadata/README.md)（class） — digestの宣言に、エディタや公開の仕組みへ渡す情報を付けるための属性です。

## `/Verse.org/Verse`
- [モジュール直下](Verse/README.md)（関数 48、値 2） — 計算、文字列、時刻、イベントなど、Verseでいちばんよく使う関数のモジュールです。
- [cancelable](cancelable/README.md)（interface、関数 1） — 始めたことを、途中でやめるための値です。いちばんよく出会うのは`Subscribe`の戻り値で、`Cancel()`を呼ぶと、登録した関数が呼ばれなくなります。
- [classifiable_subset](classifiable_subset/README.md)（class、関数 6） — いろいろな型の物をまとめて入れておき、「この型の物は入っているか」と型で聞ける集合です。
- [clock](clock/README.md)（interface、関数 1） — 「いまの時刻」を秒で答える物のインターフェースです。
- [diagnostic](diagnostic/README.md)（class） — ログに出すためだけの文です。どんな値でもToDiagnosticで作れますが、中身をコードから読むことはできません。
- [disposable](disposable/README.md)（interface、関数 1） — 使い終わったら`Dispose()`で片付ける物のインターフェースです。
- [enableable](enableable/README.md)（interface、関数 3） — 「有効・無効を切り替えられる物」に共通のinterfaceです。
- [event](event/README.md)（class、関数 5） — 自分で作る合図です。`Signal`で送ると、`Await`で待っている処理と、`Subscribe`で登録した関数に届きます。
- [invalidatable](invalidatable/README.md)（interface、関数 1） — 途中で消えることがある物のインターフェースです。
- [listenable](listenable/README.md)（interface、関数 1） — 「待つ」と「登録する」ができる物の共通の型です。
- [locale](locale/README.md)（struct） — messageを文字列にするときの、言語の設定を表す型です。
- [message](message/README.md)（class） — 画面に出す文章の型です。遊ぶ人の言語に合わせて訳が選ばれます。
- [result](result/README.md)（interface、関数 3） — うまくいったときの値か、だめだったときの理由の、どちらか1つを持って返る型です。
- [showable](showable/README.md)（interface） — `Show`という変数1つで、見せたり隠したりできる物のインターフェースです。
- [signalable](signalable/README.md)（interface、関数 2） — `Signal`で合図を送れる物の共通の型です。
- [subscribable](subscribable/README.md)（interface、関数 2） — `Subscribe`で関数を登録できる物のインターフェースです。
- [playable_stop_reason](playable_stop_reason/README.md)（enum） — playableが止まった理由です。timerの`StopEvent`から届き、時間切れと途中停止を分けられます。
- [playable](playable/README.md)（interface、関数 4） — 再生、一時停止、再開、停止ができる物に共通のインターフェースです。
- [proxy_listenable](proxy_listenable/README.md)（class、関数 4） — イベントを包んで、`Subscribe`と`Await`だけを外へ渡すためのクラスです。
- [timer_event_anchor](timer_event_anchor/README.md)（enum） — `timer`のイベントを「開始から5秒」「終了の5秒前」のように決めるとき、時刻をどこから数えるかを選ぶ列挙型です。
- [timer_event](timer_event/README.md)（class、関数 1） — `timer`のMakeSecondsEventとMakeIntervalEventが返すイベントです。
- [timer](timer/README.md)（class、関数 9） — 一時停止、倍速、途中への移動ができるタイマーです。
- [modifier](modifier/README.md)（interface、関数 2） — 値を受け取り、変えた値を返す「補正」の決まった形です。
- [modifier_stack](modifier_stack/README.md)（class、関数 4） — 値の補正（modifier）を順番に積んでおき、まとめて計算する入れ物です。
- [array](array/README.md)（builtin、関数 12） — 同じ型の値を順番に並べた配列に、探す・取り出す・入れる・外す・置き換える関数をまとめたページです。
- [float](float/README.md)（builtin、関数 2） — 小数を表す組み込みの型です。0で割ってもエラーにならず、`Inf`や`NaN`になって計算が続きます。

## `/Verse.org/Verse/Easing`
- [モジュール直下](Easing/README.md)（関数 6、値 0） — 0から1へ進む時間を、加速や減速の付いた0から1へ変えるイージング関数の集まりです。

## `/Verse.org/Random`
- [モジュール直下](Random/README.md)（関数 3、値 0） — 乱数のモジュールです。整数か小数をランダムに選ぶ関数と、配列を混ぜる関数の3つがあります。

## `/Verse.org/Timeline`
- [timeline_finish_reason](timeline_finish_reason/README.md)（class） — timelineを途中で打ち切るときに、`End`へ渡す理由の基底クラスです。
- [timeline_update_interrupt](timeline_update_interrupt/README.md)（class） — timelineの進行を途中で止めるときに、要素が返す理由です。
- [timeline_reentrant_update_interrupt](timeline_reentrant_update_interrupt/README.md)（class） — 要素の処理の中で、同じtimelineの`Update`をもう一度呼んだときに、エンジンが返す理由です。
- [timeline_end_in_progress_update_interrupt](timeline_end_in_progress_update_interrupt/README.md)（class） — timelineの`End`が動いている途中に`Update`を呼んだときに、エンジンが返す理由です。
- [timeline_update_range](timeline_update_range/README.md)（struct） — timelineを「どこからどこまで進めるか」を表す組です。
- [timeline_element](timeline_element/README.md)（class） — timelineに載せる要素の基底クラスです。
- [timeline_element_point](timeline_element_point/README.md)（class、関数 2） — timelineの上の1点です。その時刻を通ったときに`Update`が1回呼ばれます。
- [timeline_element_span](timeline_element_span/README.md)（class、関数 4） — timelineの上の区間です。入ったときに`Begin`、間は`Update`、出たときに`End`が呼ばれます。
- [timeline](timeline/README.md)（class、関数 4） — 時間の上に「この時刻でこれをする」「この間はこれを続ける」を並べておき、まとめて動かすクラスです。

## `/Verse.org/Colors`
- [モジュール直下](Colors/README.md)（関数 13、値 0） — 色（`color`）を作る・変換する・計算する関数のモジュールです。
- [color](color/README.md)（struct） — 赤・緑・青の3つの数で色を表す値です。UI、光、マテリアルの色は、すべてこの型で渡します。
- [color_alpha](color_alpha/README.md)（struct） — colorに不透明度`A`を足した組です。`A`は`0.0`が透明、`1.0`が不透明です。

## `/Verse.org/Colors/NamedColors`
- [モジュール直下](NamedColors/README.md)（関数 0、値 147） — `Red`や`SkyBlue`のような、名前の付いた色の一覧です。

## `/Verse.org/SpatialMath`
- [モジュール直下](SpatialMath/README.md)（関数 29、値 0） — 位置・方向・回転の計算をまとめたモジュールです。
- [rotation](rotation/README.md)（struct、関数 12） — 向きや「どれだけ回すか」を表す値。中の数字は直接見えないので、作る関数で組み立て、読む関数で角度や軸に戻します。
- [transform](transform/README.md)（struct） — 位置（`Translation`）・向き（`Rotation`）・大きさ（`Scale`）を1つにまとめた値。
- [vector3](vector3/README.md)（struct、関数 7） — 前（`Forward`）・左（`Left`）・上（`Up`）の3つの数で、位置や「どちらへどれだけ」というずれを表す値です。

## `/Verse.org/Presentation`
- [description_component](description_component/README.md)（class、関数 2） — entityに名前と説明を付けるcomponentです。
- [has_description](has_description/README.md)（interface） — 名前と説明の文を持っていることを表すインターフェースです。

## `/Verse.org/Navigation`
- [navigation_path](navigation_path/README.md)（class、関数 1） — `FindPath`が見つけた経路です。通る順に並んだ線分と、目的地まで届くかどうかが入っています。
- [navigation_path_error](navigation_path_error/README.md)（class） — `FindPath`が経路を返せなかった理由です。
- [navigation_path_invalid_instigator_error](navigation_path_invalid_instigator_error/README.md)（class） — 経路を探す`entity`がもう無いか、シーンにいないことを表します。
- [navigation_path_start_non_navigable_error](navigation_path_start_non_navigable_error/README.md)（class） — 経路を探す出発点に、歩ける場所が無かったことを表します。
- [navigation_path_destination_non_navigable_error](navigation_path_destination_non_navigable_error/README.md)（class） — 経路の目的地に、歩ける場所が無かったことを表します。
- [navigation_point](navigation_point/README.md)（class） — 経路の線分の端にある点です。`Position`から、ワールドでの位置をセンチメートルで読めます。
- [navigation_path_segment](navigation_path_segment/README.md)（class） — 経路を作る線分の1本です。`Start`から`End`まで、まっすぐ進む区間を表します。

## `/Verse.org/AgentGroup`
- [member_info_interface](member_info_interface/README.md)（interface） — agent_groupで、メンバー1人ずつに持たせる情報の土台です。
- [agent_group_interface](agent_group_interface/README.md)（interface、関数 2） — agent_groupを「見るだけ」にした形です。
- [agent_group](agent_group/README.md)（class、関数 5） — 人の集まりと、1人ずつの情報をまとめて持つクラスです。
- `add_member_error`（class） — `agent_group.AddMember` が返すエラーすべての基底クラス。
- [remove_member_error](remove_member_error/README.md)（class） — `agent_group`からメンバーを外せなかったときに、`RemoveMember`が返すエラーです。

## `/Verse.org/Input`
- [モジュール直下](Input/README.md)（関数 1、値 0） — プレイヤーの操作を受け取るためのモジュールです。
- [input_method](input_method/README.md)（enum） — プレイヤーがいま使っている入力方法（キーボードとマウス、ゲームパッド、タッチ）です。
- [available_input_devices](available_input_devices/README.md)（struct） — プレイヤーの手元で、パッド・キーボード・マウス・タッチのどれが使えるかを`logic`でまとめた構造体です。
- [input_events](input_events/README.md)（class、関数 1） — 1つの操作の「押し始め」「押している途中」「離した」などのイベントをまとめた物です。
- [input_evaluation_phase](input_evaluation_phase/README.md)（enum） — 1回の入力が、押し始めてから離すまでのどの段階にあるかを表します。
- [input_event](input_event/README.md)（class、関数 1） — プレイヤーの入力を、`component`の`OnReceive`で受け取るためのイベントです。
- `logic_input_event`（class） — ボタンを押すなど、logic 値の `input_action` から届く `input_event`。
- `float_input_event`（class） — アナログトリガーなど、float 値の `input_action` から届く `input_event`。
- `vector_input_event`（class） — 移動軸など、vector3 値の `input_action` から届く `input_event`。
- [player_input](player_input/README.md)（class、関数 5） — プレイヤー1人分の操作を受け取る窓口です。ジャンプやしゃがみなどの操作のイベントを取り出し、メニュー用のキー操作の有効・無効を切り替えます。
- [deproject_results](deproject_results/README.md)（struct） — 画面の1点を、ワールドの中を奥へ伸びる線に直した結果です。

## `/Verse.org/Input/Gameplay`
- [モジュール直下](Gameplay/README.md)（関数 0、値 1） — ゲーム中に使える入力マッピングのモジュールです。

## `/Verse.org/Input/InputPriorities`
- [モジュール直下](InputPriorities/README.md)（関数 0、値 4） — player_inputの`Subscribe`に渡す、優先度の定数です。

## `/Verse.org/Input/UI`
- [モジュール直下](UI/README.md)（関数 0、値 26） — メニューを操作するための入力アクション（タブを送る、戻る、使う、捨てるなど）と、それをまとめたMappingが入ったモジュールです。

## `/Verse.org/Chat`
- [chat_channel](chat_channel/README.md)（class、関数 4） — テキストとボイスのチャンネルに共通する親のクラスです。
- [has_voice_member_info](has_voice_member_info/README.md)（interface） — voice_channelのメンバー1人ずつに、話せるかどうかを決めるためのインターフェースです。
- [has_text_member_info](has_text_member_info/README.md)（interface） — text_channelのメンバー1人ずつに、書き込めるかどうかと、文字の見た目を決めるためのインターフェースです。
- [text_message_style](text_message_style/README.md)（class） — text_channelに書かれた発言の、文字の色と、名前の後ろに付く見出しをまとめた設定です。
- [voice_channel](voice_channel/README.md)（class、関数 9） — 決めたメンバーだけで声が届く、ボイスチャットの部屋です。
- [text_channel](text_channel/README.md)（class、関数 5） — 決めたメンバーだけで話せる、テキストチャットの部屋です。
- [add_channel_error](add_channel_error/README.md)（class） — `AddChatChannel`がチャットのチャンネルを登録できなかったときに返すエラーです。
- [remove_channel_error](remove_channel_error/README.md)（class） — `RemoveChatChannel`がチャットのチャンネルの登録を外せなかったときに返すエラーです。

## `/Verse.org/Perception`
- [sense_detection_event](sense_detection_event/README.md)（class） — 「見えた」「聞こえた」「触れた」の知らせに共通する、親のイベントです。
- [sense_detection_state](sense_detection_state/README.md)（enum） — 見える・聞こえるなどの検出が、始まったのか、終わったのか、一瞬だけだったのかを表す列挙型です。
- [hearing_data](hearing_data/README.md)（class） — 音の大きさ、出た場所、種類をまとめた値です。
- [hearing_filter](hearing_filter/README.md)（type） — 音のイベントを受け取るかどうかを決める関数の型です。
- [hearing_emitter_component](hearing_emitter_component/README.md)（class、関数 5） — entityを「聞かれる側」にするcomponent。
- [hearing_detector_component](hearing_detector_component/README.md)（class、関数 5） — entityに「音を聞く」役を持たせるcomponent。
- [hearing_detector_handle](hearing_detector_handle/README.md)（class、関数 1） — `hearing_detector_component`を指すhandle。
- [hearing_detection_event](hearing_detection_event/README.md)（class） — 音が聞こえた、聞こえなくなった、を知らせるイベントです。
- [sight_data](sight_data/README.md)（class） — 視覚で何かを見つけたときの、はっきりさと位置です。
- [sight_filter](sight_filter/README.md)（type） — 視覚のイベントを受け取るかどうかを決める関数の型です。
- [sight_emitter_component](sight_emitter_component/README.md)（class、関数 4） — entityを「見られる側」にするcomponent。
- [sight_detector_component](sight_detector_component/README.md)（class、関数 4） — entityに「見る」役を持たせるcomponent。
- [sight_detector_handle](sight_detector_handle/README.md)（class、関数 1） — `sight_detector_component`を指すhandle。
- [sight_detection_event](sight_detection_event/README.md)（class） — 視界に入った、見失った、を知らせるイベントです。
- [spatial_sense_emitter](spatial_sense_emitter/README.md)（interface、関数 1） — 匂いや魔力など、範囲で気付く感覚を自作するときの「気付かれる側」のインターフェースです。
- [spatial_sense_detector](spatial_sense_detector/README.md)（interface、関数 2） — 匂いや魔力など、範囲で気付く感覚を自作するときの「気付く側」のインターフェースです。
- [touch_data](touch_data/README.md)（class） — 触れた瞬間のぶつかり方です。中身はcollision_hit1つです。
- [touch_filter](touch_filter/README.md)（type） — 触れたイベントを受け取るかどうかを決める関数の型です。
- [touch_emitter_component](touch_emitter_component/README.md)（class、関数 2） — entityを、触覚で「触られる側」にするcomponent。
- [touch_detector_component](touch_detector_component/README.md)（class、関数 6） — entityに「触れたことを感じる」役を持たせるcomponent。
- [touch_detector_handle](touch_detector_handle/README.md)（class、関数 1） — `touch_detector_component`を指すhandle。
- [touch_detection_event](touch_detection_event/README.md)（class） — 触れた・離れたを知らせるイベント。`touch_detector_component`にサブスクライブした受け手の`OnReceive`に届く。
