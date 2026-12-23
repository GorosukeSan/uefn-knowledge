# sight_detection_event

> 要約: 視覚の知覚イベント（`sense_detection_event` を継承）。発生源・検出者・検出対象・検出状態・視覚データを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Emitter` | `Emitter<public>:component_handle(sight_emitter_component)` | The `sight_emitter_component` that produced this detection. |
| `Detector` | `Detector<public>:sight_detector_handle` | The `sight_detector_component` that observed this detection. |
| `DetectedEntity` | `DetectedEntity<override>:entity_handle` | The entity this perception attributes to. |
| `DetectionState` | `DetectionState<override>:sense_detection_state` | The detection state at event time. |
| `SightData` | `SightData<public>:sight_data` | Snapshot of the sight_data at event time. |

## 仕様
- 実機: 前方 500 の箱が視野に入ると `S:Active`、真後ろへ動かすと `S:Inactive`。

## 注意点
- 実験的（`@experimental`）な機能。
