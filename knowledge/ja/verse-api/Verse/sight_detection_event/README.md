# sight_detection_event
> 要約: 視界に入った、見失った、を知らせるイベントです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
[sight_detector_component](../sight_detector_component/README.md)の`Subscribe`で受け手にしたentityの、`OnReceive`に届きます。届くのは`scene_event`なので、`sight_detection_event[SceneEvent]`でキャストします。

相手のentityは`DetectedEntity.GetEntity[]`で取り出します。handleなので、相手がもう消えていれば失敗します。

## 使い方
見えている相手の一覧を持つ見張りです。受け手のentityに付けます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }

watch_list_component<public> := class<final_super>(component):
    # 見え始めたときのイベント
    var Sights:[]sight_detection_event = array{}

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Sight := sight_detection_event[SceneEvent]):
            case (Sight.DetectionState):
                sense_detection_state.Active => set Sights += array{Sight}
                sense_detection_state.Inactive => ForgetLost()
                _ => {}
        false

    # もう見えていない分を外す
    ForgetLost()<transacts>:void =
        set Sights = for (Sight : Sights, Sight.Detector.GetCurrentSightData[Sight.Emitter]):
            Sight

    # 今見えている相手の一覧。同じ相手は1つにまとめる
    GetVisible<public>()<transacts>:[]entity =
        ForgetLost()
        var Targets:[]entity = array{}
        for (Sight : Sights):
            if:
                Target := Sight.DetectedEntity.GetEntity[]
                Target.IsInScene[]
                not Targets.Find[Target]
            then:
                set Targets += array{Target}
        Targets
```

1人の相手に見つかる部分（emitter）がいくつもあると、イベントは部分ごとに届きます。1つの`Inactive`で相手ごと外すと、ほかの部分がまだ見えていても一覧から消えます。そこで見え始めたときのイベントを残しておき、今も見えているかは`GetCurrentSightData`で調べます。一覧を使う側は、`GetVisible()`で読みます。

## 動きと注意点
視界に入ると`Active`、外れると`Inactive`が届きます。v44.00では、500 cm前方の箱で`Active`、箱を真後ろへ動かすと`Inactive`になりました。

`SightData`はその瞬間の値のままです。見えている間の値は、`Detector`に[GetCurrentSightData](../sight_detector_handle/GetCurrentSightData.md)で聞きます。

この型はexperimentalなので、使った島は公開できません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Perception event for Sight.
sight_detection_event<public> := class(sense_detection_event):
    # The `sight_emitter_component` that produced this detection.
    Emitter<public>:component_handle(sight_emitter_component)

    # The `sight_detector_component` that observed this detection.
    Detector<public>:sight_detector_handle

    # The entity this perception attributes to.
    DetectedEntity<override>:entity_handle

    # The detection state at event time.
    DetectionState<override>:sense_detection_state

    # Snapshot of the sight_data at event time.
    SightData<public>:sight_data
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Emitter` | `component_handle(sight_emitter_component)` | 見つかった側のcomponentのhandle。 |
| `Detector` | `sight_detector_handle` | 見つけた側のcomponentのhandle。 |
| `DetectedEntity` | `entity_handle` | 見つかった相手のentityのhandle。 |
| `DetectionState` | `sense_detection_state` | 入ったなら`Active`、外れたなら`Inactive`。 |
| `SightData` | `sight_data` | その瞬間の見え方。 |

## 関連
- [sight_detector_component](../sight_detector_component/README.md)
- [sight_filter](../sight_filter/README.md)
- [sight_data](../sight_data/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
