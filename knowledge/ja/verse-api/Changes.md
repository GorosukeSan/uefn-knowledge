# Verse APIの変更履歴

> 要約: UEFN v43.00からv44.10までに、digest（Epicが公開しているAPIの宣言）で増えた物・消えた物・変わった物をバージョンごとにまとめる。
> 対象: UEFN v43.00〜v44.10

## 使いどころ
バージョンを上げてビルドが通らなくなったら、新しいバージョンの「消えた宣言」と「変わった宣言」を見ます。名前が消えたのか、引数や型が変わったのかが分かります。

新しいバージョンで作れるようになった物を探すときは、「増えた宣言」を見てください。「実験的」と書いた物は`@experimental`が付いていて、公開する島では使えません。

コードの直し方は、[Verse APIの移行](../uefn/01_VerseLanguage/VersionMigration.md)と[ゲームプレイAPIの移行](../uefn/04_Gameplay_Platform/ApiVersionMigration.md)で説明しています。ここには載せていない言語側の変更も、そちらにあります。

| バージョン | 大きな変更 | 消えた宣言 |
| --- | --- | --- |
| [v44.10](#v4410) | `timer`の残り時間とイベント、`timeline`、`<predicts>`の追加 | なし |
| [v44.00](#v4400) | カメラとHealthPipelineが正式版、移動のcomponentとコスメティック、ハンドル型 | あり |
| [v43.12](#v4312) | 宣言の変更なし | なし |
| [v43.10](#v4310) | Perception、LootPools、カメラモディファイア | あり |
| [v43.00](#v4300) | `event`のサブスクライブ、`timer`、クエストの作り直し | あり |

## v44.10
消えたAPIはありません。v44.00で通っていたコードは、宣言の面ではそのまま使えます。

### 増えた宣言
| 宣言 | できること |
| --- | --- |
| [`timer.GetRemainingSeconds`](Verse/timer/README.md) | 終わりまでの残り秒数を読む |
| [`timer.MakeSecondsEvent`](Verse/timer/MakeSecondsEvent.md)（実験的） | 決めた時刻を通ったときに知らせるイベントを作る |
| [`timer.MakeIntervalEvent`](Verse/timer/MakeIntervalEvent.md)（実験的） | 決めた間隔で繰り返し知らせるイベントを作る |
| [`timer_event`](Verse/timer_event/README.md)、[`timer_event_anchor`](Verse/timer_event_anchor/README.md)（どちらも実験的） | 上の2つが返すイベントと、時刻をどこから数えるかの指定 |
| [`timeline`](Verse/timeline/README.md)（実験的） | 時刻や区間を持つ要素を並べて、渡した範囲の分だけ動かす |
| [`timeline_element_point.Update`](Verse/timeline_element_point/README.md)、`CanUpdateForwards`、`CanUpdateBackwards` | 1つの時刻を通ったときの処理と、進む向き・戻る向きで動かすかどうか |
| [`timeline_element_span.Begin`](Verse/timeline_element_span/README.md)、[`timeline_element_span.Update`](Verse/timeline_element_span/README.md)、[`timeline_element_span.End`](Verse/timeline_element_span/README.md) | 区間に入ったとき、区間の中、区間を出たときの処理 |
| [`timeline_update_range`](Verse/timeline_update_range/README.md)、[`timeline_finish_reason`](Verse/timeline_finish_reason/README.md) | 更新する範囲と、終わった理由 |
| [`timeline_update_interrupt`](Verse/timeline_update_interrupt/README.md)、[`timeline_end_in_progress_update_interrupt`](Verse/timeline_end_in_progress_update_interrupt/README.md)（実験的）、[`timeline_reentrant_update_interrupt`](Verse/timeline_reentrant_update_interrupt/README.md)（実験的） | 更新が途中で打ち切られたことを表す型 |

残り時間を表示するだけなら、実験的でない`GetRemainingSeconds`で足ります。

### 変わった宣言
130を超える既存の関数やフィールドに、`<predicts>`が足されました。`<predicts>`は、サーバーの結果を待たずにクライアントで先に動かせることを表す指定子です。引数と戻り値は変わっていないので、今ある呼び出しを直す必要はありません。

付いたのは、主に次の物です。

- `/Verse.org/SpatialMath`と`/UnrealEngine.com/Temporary/SpatialMath`の計算
- `Print`、`ToString`、数の計算、色の変換
- [`entity`](Verse/entity/README.md)の`GetComponent`と`FindDescendantComponents`など、componentを探す関数
- `GetGlobalTransform`と`SetGlobalTransform`
- [`particle_system_component`](Verse/particle_system_component/README.md)と[`sound_component`](Verse/sound_component/README.md)の`Play`と`Stop`

[`creative_device`](Fortnite/creative_device/README.md)には`@predicts_compatible`が付きました。

## v44.00
カメラ、体力、移動まわりで名前が変わった物が多いバージョンです。上げる前に「消えた宣言」を見ておくと、直す量の見当がつきます。

### 消えた宣言
| 消えた宣言 | 代わり |
| --- | --- |
| [`fort_locomotion_component`](Fortnite/fort_locomotion_component/README.md)の`SprintSpeed`、`SetSprintSpeed` | [`fort_sprint_component`](Fortnite/fort_sprint_component/README.md) |
| [`fort_crouch_component`](Fortnite/fort_crouch_component/README.md)の`CrouchSpeed`、`SetCrouchSpeed` | `CrouchWalkSpeed`、`CrouchJogSpeed`、`CrouchRunSpeed`と、それぞれの`Set` |
| [`fort_skydive_component`](Fortnite/fort_skydive_component/README.md)の`TerminalVelocity`、`MaxLateralSpeed`、`LateralFriction`と、それぞれの`Set` | 頭に`FreeFall`か`Diving`の付いた2系統 |
| [`health_component`](UnrealEngine/health_component/README.md)の`HealthPools` | `AddHealthPool`などの関数 |
| [`health_adjustment_context`](UnrealEngine/health_adjustment_context/README.md)の`Contributors` | `Participants` |
| [`basic_lootable_component`](UnrealEngine/basic_lootable_component/README.md)の`SourceLootPools` | `AddLootPool`、`GetLootPools`、`RemoveLootPool` |
| [`weighted_loot_pool`](UnrealEngine/weighted_loot_pool/README.md)の`Options` | `AddOption`、`GetOptions`、`RemoveOption` |
| [`camera_component`](Verse/camera_component/README.md)と[`camera_state`](Verse/camera_state/README.md)の`FarClippingPlaneDistance` | なし |
| [`fort_dampen_rotation_camera_modifier`](Fortnite/fort_dampen_rotation_camera_modifier/README.md)、[`fort_dampen_translation_camera_modifier`](Fortnite/fort_dampen_translation_camera_modifier/README.md) | なし |
| [`hearing_detector_component`](Verse/hearing_detector_component/README.md)の`GetCurrentHearingData` | [`hearing_detector_handle`](Verse/hearing_detector_handle/README.md)の同じ名前の関数 |
| [`sight_detector_component`](Verse/sight_detector_component/README.md)の`GetCurrentSightData` | [`sight_detector_handle`](Verse/sight_detector_handle/README.md)の同じ名前の関数 |
| [`touch_detector_component`](Verse/touch_detector_component/README.md)の`GetCurrentTouchData` | [`touch_detector_handle`](Verse/touch_detector_handle/README.md)の同じ名前の関数 |
| [`hearing_emitter_component`](Verse/hearing_emitter_component/README.md)の`ParticipatesInBroadphase` | なし |

### 変わった宣言
| 宣言 | 変わった所 |
| --- | --- |
| `vector2`、`vector2i`と、その計算 | `/UnrealEngine.com/Temporary/SpatialMath`から`/UnrealEngine.com/Temporary/UI`へ移動。元の場所には別名が残る |
| `NearClippingPlaneDistance` | 型が`float`から`?float`になる |
| [`hearing_emitter_component`](Verse/hearing_emitter_component/README.md)、[`sight_emitter_component`](Verse/sight_emitter_component/README.md)、[`touch_emitter_component`](Verse/touch_emitter_component/README.md)の`GetRepresentedEntity` | 戻り値が`entity`から[`entity_handle`](Verse/entity_handle/README.md)になる |
| [`hearing_detection_event`](Verse/hearing_detection_event/README.md)、[`sight_detection_event`](Verse/sight_detection_event/README.md)、[`touch_detection_event`](Verse/touch_detection_event/README.md)の`Detector`、`Emitter` | ハンドル型になる |
| [`entity`](Verse/entity/README.md) | `origin`を実装し、`GetTransform`が増える |

次の物は`@experimental`が外れて、公開する島でも使えるようになりました。

- Scene Graphのカメラ: [`camera_component`](Verse/camera_component/README.md)、[`camera_director_component`](Verse/camera_director_component/README.md)と、`fort_`で始まるカメラモディファイア
- 体力: [`health_component`](UnrealEngine/health_component/README.md)をはじめとする`HealthPipeline`と`FortHealthPipeline`
- 移動: [`fort_locomotion_component`](Fortnite/fort_locomotion_component/README.md)、[`fort_crouch_component`](Fortnite/fort_crouch_component/README.md)、[`fort_jump_component`](Fortnite/fort_jump_component/README.md)、[`fort_glide_component`](Fortnite/fort_glide_component/README.md)、[`fort_skydive_component`](Fortnite/fort_skydive_component/README.md)、[`fort_swim_component`](Fortnite/fort_swim_component/README.md)、[`fort_down_but_not_out_component`](Fortnite/fort_down_but_not_out_component/README.md)
- [`modifier`](Verse/modifier/README.md)と[`modifier_stack`](Verse/modifier_stack/README.md)

### 増えた宣言
| 宣言 | できること |
| --- | --- |
| [`fort_sprint_component`](Fortnite/fort_sprint_component/README.md)、[`fort_slide_component`](Fortnite/fort_slide_component/README.md)、[`fort_mantle_component`](Fortnite/fort_mantle_component/README.md)、[`fort_hurdle_component`](Fortnite/fort_hurdle_component/README.md)、[`fort_boosted_jump_component`](Fortnite/fort_boosted_jump_component/README.md)、[`fort_strafe_component`](Fortnite/fort_strafe_component/README.md) | スプリントやスライディングなど、動きごとの設定 |
| [`fort_player_character`](Fortnite/fort_player_character/README.md) | 自作のプレイヤーキャラクターの元になるentity |
| `fort_outfit_cosmetic_component`、`fort_cosmetic_loadout_component` | 見た目（アウトフィット）の扱い |
| [`movement_modulator_device`](Fortnite/movement_modulator_device/README.md)の`ApplyMovementSpeed`、`ClearMovementSpeed`など | 移動モジュレーターの効果と設定をコードから扱う |
| `/Fortnite.com/UI/Map`の[`map_layer`](Fortnite/map_layer/README.md) | マップに自分のレイヤーを重ねる |
| `TeleportTo`、`Respawn`、`SpawnProp`、`GetGlobalViewTransform`、`keyframe_delta.DeltaTransform` | `/Verse.org/SpatialMath`の型のまま渡せる形が加わる |
| [`occupancy_component`](Verse/occupancy_component/README.md) | 別のentityが1つ乗り込めるようにする |
| [`entity`](Verse/entity/README.md)の`IsInScene` | シーンに入っているかを確かめる |
| [`camera_lens`](Verse/camera_lens/README.md)の`FocusDistance` | ピントの合う距離 |
| [`fort_ability_point`](Fortnite/fort_ability_point/README.md)、[`fort_ability_span`](Fortnite/fort_ability_span/README.md) | アビリティのタイムラインに置く点と区間 |
| `MakeEntityHandle`（実験的） | entityからハンドルを作る |
| [`input_event`](Verse/input_event/README.md)、[`InputPriorities`](Verse/InputPriorities/README.md)、[`player_input`](Verse/player_input/README.md)の`Subscribe`、`AddMapping`（実験的） | Scene Graphの入力 |
| `/Verse.org/Navigation`（実験的） | 経路を探す |
| `guard_template`、[`fort_field_of_view_camera_modifier`](Fortnite/fort_field_of_view_camera_modifier/README.md)（実験的） | ガードのテンプレート、視野角を変えるカメラモディファイア |

[`/Fortnite.com/Weapons`](Fortnite/Weapons/README.md)には、`BonerattlerSMG`と`FrenzyAutoShotgun`の系統、合わせて11のclassが加わりました。

## v43.12
v43.10と比べて、宣言の変更はありません。

## v43.10
カメラの組み立て方が変わったバージョンです。1つで完結するモディファイアが消えて、小さなモディファイアを重ねる形になりました。

### 消えた宣言
| 消えた宣言 | 代わり |
| --- | --- |
| `fort_orbit_camera_modifier`、`fort_fixed_angle_camera_modifier`、`fort_fixed_point_camera_modifier` | [`fort_boom_arm_camera_modifier`](Fortnite/fort_boom_arm_camera_modifier/README.md)などを組み合わせる |
| [`modifier_stack`](Verse/modifier_stack/README.md)の`FirstPosition`、`LastPosition` | なし |
| `wildlife_template`、`wildlife_cosmetic_template`と、野生動物のテンプレートでオーバーライドしていたフィールド | なし |

### 変わった宣言
| 宣言 | 変わった所 |
| --- | --- |
| [`modifier_stack.AddModifier`](Verse/modifier_stack/README.md) | 順番を渡す`Position`が消えて、引数は`Modifier`だけになる |
| `self_ability_target_query` | 非推奨になり、`fort_self_ability_target_query`の別名として残る |
| [`camera_transition_initial_orientation`](Verse/camera_transition_initial_orientation/README.md) | 値が後から増える`<open>`のenumになる |
| `/Fortnite.com/Input/Character`の`Move`、`Interact`、`InteractMapping` | `@experimental`が外れる |

### 増えた宣言
| 宣言 | できること |
| --- | --- |
| [`sight_detector_component`](Verse/sight_detector_component/README.md)、[`hearing_detector_component`](Verse/hearing_detector_component/README.md)、[`touch_detector_component`](Verse/touch_detector_component/README.md)など（実験的） | 見る・聞く・触るを検知する`Perception`モジュール |
| [`basic_lootable_component`](UnrealEngine/basic_lootable_component/README.md)、[`weighted_loot_pool`](UnrealEngine/weighted_loot_pool/README.md)など（実験的） | 重みを付けて報酬を選ぶ`LootPools`モジュール |
| [`fort_attach_to_entity_camera_modifier`](Fortnite/fort_attach_to_entity_camera_modifier/README.md)、[`fort_boom_arm_camera_modifier`](Fortnite/fort_boom_arm_camera_modifier/README.md)、[`fort_collision_push_camera_modifier`](Fortnite/fort_collision_push_camera_modifier/README.md)、[`fort_offset_camera_modifier`](Fortnite/fort_offset_camera_modifier/README.md) | 追いかける、離す、壁を避ける、ずらすためのカメラモディファイア |
| [`fort_dolly_framing_camera_modifier`](Fortnite/fort_dolly_framing_camera_modifier/README.md)、[`fort_panning_framing_camera_modifier`](Fortnite/fort_panning_framing_camera_modifier/README.md) | 対象を画面の決めた範囲に収めるカメラモディファイア |
| [`fort_set_translation_camera_modifier`](Fortnite/fort_set_translation_camera_modifier/README.md)、[`fort_set_rotation_camera_modifier`](Fortnite/fort_set_rotation_camera_modifier/README.md) | 位置と向きを決めるカメラモディファイア |
| [`fort_dampen_rotation_camera_modifier`](Fortnite/fort_dampen_rotation_camera_modifier/README.md)、[`fort_dampen_translation_camera_modifier`](Fortnite/fort_dampen_translation_camera_modifier/README.md) | 動きを滑らかにするカメラモディファイア。v44.00で消えた |
| [`day_sequence_device`](Fortnite/day_sequence_device/README.md) | 1日の流れを扱うデバイス |
| [`fort_crouch_component`](Fortnite/fort_crouch_component/README.md)、[`fort_jump_component`](Fortnite/fort_jump_component/README.md)、[`fort_glide_component`](Fortnite/fort_glide_component/README.md)、[`fort_skydive_component`](Fortnite/fort_skydive_component/README.md)、[`fort_swim_component`](Fortnite/fort_swim_component/README.md)、[`fort_down_but_not_out_component`](Fortnite/fort_down_but_not_out_component/README.md) | 動きごとの設定 |
| [`collision_hit`](Verse/collision_hit/README.md)、[`contact_point`](Verse/contact_point/README.md)、`/Verse.org/Input/UI`の`PointerRotate`（実験的） | 衝突の結果、当たった点、ポインターでの回転の入力 |

カメラモディファイアと移動のcomponentは、このバージョンでは実験的で、v44.00で正式版になりました。

## v43.00
イベントと時計の基本になるAPIが入ったバージョンです。クエストのAPIは作り直されて、古い名前の多くが消えました。

### 消えた宣言
| 消えた宣言 | 代わり |
| --- | --- |
| [`quest_collection`](Verse/quest_collection/README.md)の`JoinQuest`、`AbandonQuest` | [`quest`](Verse/quest/README.md)の`Join`、`Abandon` |
| [`quest`](Verse/quest/README.md)の`Complete`、`CompleteEvent`、`IsComplete` | `OnComplete`など、[`quest`](Verse/quest/README.md)の新しい関数 |
| `quest_objective`、`progress_quest_objective` | [`objective`](Verse/objective/README.md)、`progress_objective` |
| `join_quest_error`、`abandon_quest_error`、`grant_quest_reward_error` | [`quest_error`](Verse/quest_error/README.md)、`quest_reward_error` |
| [`quest_reward`](UnrealEngine/quest_reward/README.md)の`GetRecipients`、`GrantReward` | `Grant`、`CanGrant`、`OnGrant` |
| [`quest_participant_info`](Verse/quest_participant_info/README.md)の`Contributes`、`Observes`、`Receives` | `Contribute`、`Observe`、`Receive`と、それぞれの`Set` |
| [`perspective_camera_component`](Verse/perspective_camera_component/README.md)の`FieldOfViewDegrees` | `FieldOfView` |
| `GlobalModifierPosition`、`VisualModifierPosition`、`has_camera_modifier` | [`camera_component`](Verse/camera_component/README.md)の`CameraModifiers`と、[`camera_director_component`](Verse/camera_director_component/README.md)の3つのスタック |

### 変わった宣言
| 宣言 | 変わった所 |
| --- | --- |
| [`event`](Verse/event/README.md) | `listenable`になり、`Subscribe`でサブスクライブできる |
| [`agent_group`](Verse/agent_group/README.md)の`AddMember`、`RemoveMember` | 戻り値の`result`の、成功したときの値が`void`になる |
| [`timeline_element`](Verse/timeline_element/README.md) | `<abstract>`になり、`Order`が増える |
| `/Fortnite.com/Items`と`/Fortnite.com/Weapons`のclass、武器のテンプレート | `<final>`が外れて、継承できる |
| `navigatable`、`focus_interface`、`fort_leashable` | 非推奨になる |
| `tag_view`、`tag_search_criteria`、`GetTags` | 非推奨になる。`creative_device`と`creative_object`には`AddTag`や`ContainsTag`が付く |
| クエストのAPI | `@experimental`が外れる |

### 増えた宣言
| 宣言 | できること |
| --- | --- |
| [`clock`](Verse/clock/README.md)、`SecondsSinceEpochClock` | 時刻を読むための共通の形と、エポック秒の時計 |
| [`timer`](Verse/timer/README.md)、[`playable`](Verse/playable/README.md)（実験的） | 開始・停止・リセットができるタイマー |
| 配列の`Last` | 最後の要素を取り出す |
| `MakeProxyListenable`、[`proxy_listenable`](Verse/proxy_listenable/README.md) | 別の`listenable`を包んで、`Subscribe`と`Await`だけを外へ渡す |
| [`health_component`](UnrealEngine/health_component/README.md)など（実験的） | 体力とダメージを扱う`HealthPipeline`モジュール |
| [`entity_handle`](Verse/entity_handle/README.md)、[`component_handle`](Verse/component_handle/README.md)、[`mesh_part_handle`](Verse/mesh_part_handle/README.md) | entity、component、メッシュの一部を指す値 |
| [`overlap_hit`](Verse/overlap_hit/README.md)と[`sweep_hit`](Verse/sweep_hit/README.md)の`SourceMeshHandle`、`TargetMeshHandle` | 当たったメッシュを調べる |
| [`interactable_cooldown_per_agent`](Verse/interactable_cooldown_per_agent/README.md)の`GetRemainingDurationForAgent`、`SetRemainingDurationForAgent` | 人ごとの待ち時間を読み書きする |
| [`mesh_component`](Verse/mesh_component/README.md)の`CanAffectNavigation` | NPCの経路に影響させるかどうか |
| [`fort_locomotion_component`](Fortnite/fort_locomotion_component/README.md)（実験的） | 歩く、走る速さの設定 |
| [`teleporter_device`](Fortnite/teleporter_device/README.md)の`EnterPropEvent`、`TeleportPropEvent`と、小道具を渡す`Teleport`、`Activate` | 小道具をテレポートさせる |
| [`cinematic_sequence_device`](Fortnite/cinematic_sequence_device/README.md)の`GetSequenceLength` | シーケンスの長さを読む |
| [`fort_vehicle`](Fortnite/fort_vehicle/README.md)の`SetFuelRemaining`、`FuelUsageDriving`など | 乗り物の燃料の量と減り方 |
| [`fort_trace_weapon_component`](Fortnite/fort_trace_weapon_component/README.md)の`BeginFire`、`EndFire`、`IsFiring` | 武器の撃ち始めと撃ち終わり |

## 関連
- [Verse APIリファレンス](README.md)
- [Verse APIの移行](../uefn/01_VerseLanguage/VersionMigration.md)
- [ゲームプレイAPIの移行](../uefn/04_Gameplay_Platform/ApiVersionMigration.md)
