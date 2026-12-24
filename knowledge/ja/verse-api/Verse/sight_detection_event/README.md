# sight_detection_event

> 要約: 視覚の知覚イベント（`sense_detection_event` を継承）。発生源・検出者・検出対象・検出状態・視覚データを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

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
| `Emitter` | `Emitter<public>:component_handle(sight_emitter_component)` | この検知を発生させた `sight_emitter_component`。 |
| `Detector` | `Detector<public>:sight_detector_handle` | この検知を観測した `sight_detector_component`。 |
| `DetectedEntity` | `DetectedEntity<override>:entity_handle` | この知覚の対象となる entity。 |
| `DetectionState` | `DetectionState<override>:sense_detection_state` | イベント発生時点の検知状態。 |
| `SightData` | `SightData<public>:sight_data` | イベント発生時点の sight_data のスナップショット。 |

## 仕様
- 実機: 前方 500 の箱が視野に入ると `S:Active`、真後ろへ動かすと `S:Inactive`。

## 注意点
- 実験的（`@experimental`）な機能。
