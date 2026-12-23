# touch_detection_event

> 要約: Touch perception event. DetectionState is Active on the first mesh_part contact with an emitter, Inactive when the last separates. TouchData is a snapshot fixed at the transition; for values tracking the ongoing contact call Detector.GetCurrentTouchData during Active. Cast an incoming scene_event via touch_detection_event[E] for typed access.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Perception`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Emitter` | `Emitter<public>:component_handle(touch_emitter_component)` | The emitter that was touched. |
| `Detector` | `Detector<public>:touch_detector_handle` | The detector that felt the touch. |
| `DetectionState` | `DetectionState<override>:sense_detection_state` | Active or Inactive; touch is continuous and never emits Instant. |
| `TouchData` | `TouchData<public>:touch_data` | Snapshot of the contact for this transition. |

## 宣言（v43.10）
```verse
# /Verse.org/Perception
@available {MinUploadedAtFNVersion := 4300}
@experimental
sense_detection_event<public> := class(scene_event):
    DetectedEntity<public>:entity                    # The entity this perception attributes to.
    DetectionState<public>:sense_detection_state     # Active / Inactive / Instant

@available {MinUploadedAtFNVersion := 4300}
@experimental
touch_detection_event<public> := class(sense_detection_event):
    Emitter<public>:touch_emitter_component          # The emitter that was touched.
    Detector<public>:touch_detector_component        # The detector that felt the touch.
    DetectionState<override>:sense_detection_state   # Active or Inactive; touch is continuous and never emits Instant.
    TouchData<public>:touch_data                     # Snapshot of the contact for this transition.
```
```verse
sense_detection_state<native><public> := enum<open>:
    Active      # Continuous detection begins.
    Inactive    # Continuous detection ends.
    Instant     # A single fire-and-done detection with no begin/end pairing.
```

## フィールド
| フィールド | 内容 |
|---|---|
| `DetectionState` | `Active` / `Inactive`（touch は `Instant` を出さない） |
| `Emitter` | 触れた emitter |
| `Detector` | 感じ取った detector |
| `TouchData` | 状態が変わった瞬間の接触（[touch_data](../touch_data/README.md)）。接触中の最新値は `Detector.GetCurrentTouchData[Emitter]` |

## 受け取り方（コンパイル確認済み（v43.12 実機））
```verse
OnReceive<override>(SceneEvent:scene_event):logic =
    if (Touch := touch_detection_event[SceneEvent]):
        StateText := case (Touch.DetectionState):
            sense_detection_state.Active => "Active"
            sense_detection_state.Inactive => "Inactive"
            _ => "Other"            # enum<open> なので _ が要る
        ...
    false
```
- `sense_detection_state` は `enum<open>` なので、`case` には `_` の分岐が必要（将来値が増える）。

## 関連
- [touch_detector_component](../touch_detector_component/README.md) / [touch_emitter_component](../touch_emitter_component/README.md) / [touch_filter](../touch_filter/README.md)
