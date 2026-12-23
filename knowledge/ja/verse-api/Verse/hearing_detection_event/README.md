# hearing_detection_event

> 要約: 聴覚の知覚イベント（`sense_detection_event` を継承）。発生源・検出者・検出状態・聴覚データを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Emitter` | `Emitter<public>:component_handle(hearing_emitter_component)` | The `hearing_emitter_component` that produced this detection. |
| `Detector` | `Detector<public>:hearing_detector_handle` | The `hearing_detector_component` that observed this detection. |
| `DetectionState` | `DetectionState<override>:sense_detection_state` | Active or Inactive for passive audible sources. Instant for one-shot pulses fired via Emit. |
| `HearingData` | `HearingData<public>:hearing_data` | Snapshot of the hearing_data at event time. |

## 注意点
- 実験的（`@experimental`）な機能。
