# sense_detection_event

> 要約: すべての感覚検出イベントに共通するフィールドを持つ `scene_event`。検出対象 `DetectedEntity` と検出状態 `DetectionState` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Common fields on every sense detection event.
sense_detection_event<public> := class(scene_event):
    # The entity this perception attributes to.
    DetectedEntity<public>:entity_handle

    # Whether this event begins, ends, or is a single instant detection.
    DetectionState<public>:sense_detection_state
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DetectedEntity` | `DetectedEntity<public>:entity_handle` | この知覚の対象となる entity。 |
| `DetectionState` | `DetectionState<public>:sense_detection_state` | このイベントが検知の開始か、終了か、一瞬の単発の検知かを示す。 |

## 注意点
- 実験的（`@experimental`）な機能。
