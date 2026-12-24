# hearing_detection_event
> 要約: 音が聞こえた、聞こえなくなった、を知らせるイベントです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
[hearing_detector_component](../hearing_detector_component/README.md)の`Subscribe`で受け手にしたentityの、`OnReceive`に届きます。`hearing_detection_event[SceneEvent]`でキャストして使います。

どこで鳴ったかは`HearingData.Position`でわかります。だれの音かが要るときは、`DetectedEntity.GetEntity[]`です。

## 使い方
最後に音がした場所を覚えて、NPCの行き先に使うための部品です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

noise_memory_component<public> := class<final_super>(component):
    var LastNoise<public>:?vector3 = false

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Heard := hearing_detection_event[SceneEvent]
            Heard.DetectionState <> sense_detection_state.Inactive
        then:
            set LastNoise = option{Heard.HearingData.Position}
        false
```

## 動きと注意点
`DetectionState`は音の出し方で変わります。`Emit`の1回だけの音では、`Instant`が1件だけ届きました（v44.00）。鳴り続ける音は、digestの説明では`Active`か`Inactive`です。

鳴り続ける音を使うときは、音を出す側の`PassiveEmissionEnabled`をVerseから`true`にします。初期値は`false`で、`false`のまま検出箱の中に置いてもイベントは届きませんでした（v44.00）。

この型はexperimentalなので、使った島は公開できません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Perception event for Hearing.
hearing_detection_event<public> := class(sense_detection_event):
    # The `hearing_emitter_component` that produced this detection.
    Emitter<public>:component_handle(hearing_emitter_component)

    # The `hearing_detector_component` that observed this detection.
    Detector<public>:hearing_detector_handle

    # Active or Inactive for passive audible sources.
    # Instant for one-shot pulses fired via Emit.
    DetectionState<override>:sense_detection_state

    # Snapshot of the hearing_data at event time.
    HearingData<public>:hearing_data
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Emitter` | `component_handle(hearing_emitter_component)` | 音を出した側のcomponentのhandle。 |
| `Detector` | `hearing_detector_handle` | 聞いた側のcomponentのhandle。 |
| `DetectionState` | `sense_detection_state` | 1回だけの音は`Instant`、鳴り続ける音は`Active`と`Inactive`。 |
| `HearingData` | `hearing_data` | その瞬間の音の情報。 |

## 関連
- [hearing_detector_component](../hearing_detector_component/README.md)
- [hearing_filter](../hearing_filter/README.md)
- [hearing_data](../hearing_data/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
