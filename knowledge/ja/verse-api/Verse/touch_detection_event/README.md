# touch_detection_event

> 要約: 触れた・離れたを知らせるイベント。`touch_detector_component`にサブスクライブした受け手の`OnReceive`に届く。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使い方
`OnReceive`に届くのは`scene_event`なので、`touch_detection_event[SceneEvent]`でキャストして取り出します。受け取り側の全体は[touch_detector_component](../touch_detector_component/README.md)のサンプルを見てください。

最初の接触で`Active`、最後の接触が離れたときに`Inactive`が届きます。複数のメッシュが触れていても、届くのは1回ずつです。`Instant`は出ません。`sense_detection_state`はあとから値が増えるenumなので、`case`には`_`の節も書きます。

相手のentityは`DetectedEntity.GetEntity[]`、相手のemitterは`Emitter.GetComponent[]`で取り出します。

## 動きと注意点
`TouchData`は、状態が変わった瞬間の値で固定されます。触れている間の新しい値は、`Detector.GetCurrentTouchData[Emitter]`で聞きます。

v43.12までは、`Emitter`と`Detector`がcomponent、`DetectedEntity`が`entity`でした。v44.00からはどれもhandleなので、前のバージョンのコードには`GetComponent[]`や`GetEntity[]`を足します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Touch perception event. DetectionState is Active on the first mesh_part contact with an emitter, Inactive when the last separates. TouchData is a snapshot fixed at the transition; for values tracking the ongoing contact call Detector.GetCurrentTouchData during Active. Cast an incoming scene_event via touch_detection_event[E] for typed access.
touch_detection_event<public> := class(sense_detection_event):
    # The emitter that was touched.
    Emitter<public>:component_handle(touch_emitter_component)

    # The detector that felt the touch.
    Detector<public>:touch_detector_handle

    # Active or Inactive; touch is continuous and never emits Instant.
    DetectionState<override>:sense_detection_state

    # Snapshot of the contact for this transition.
    TouchData<public>:touch_data
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | 説明 |
| --- | --- | --- |
| `Emitter` | `Emitter<public>:component_handle(touch_emitter_component)` | 触れた相手のemitter |
| `Detector` | `Detector<public>:touch_detector_handle` | 触れたことを感じたdetector |
| `DetectionState` | `DetectionState<override>:sense_detection_state` | `Active`か`Inactive` |
| `TouchData` | `TouchData<public>:touch_data` | 状態が変わった瞬間の接触（[touch_data](../touch_data/README.md)） |

## 関連
- [touch_emitter_component](../touch_emitter_component/README.md)
- [touch_filter](../touch_filter/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
