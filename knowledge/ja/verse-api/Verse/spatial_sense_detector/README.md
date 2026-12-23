# spatial_sense_detector

> 要約: `spatial_sense_emitter` と対で、コンポーネントに実装して空間的な感覚の検出者であることを示すインターフェース。`EmitterType` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Paired with a `spatial_sense_emitter`, implement this interface on a `component` to mark it as a sense detector. Detects from a point at the entity's transform.
# A `mesh_component` can be added to the entity to define a detection volume.
# A detector detects a sense when either an emitter is inside a detector's volume or a detector is inside an emitter's volume.
# On detection, `OnSpatialChange` is invoked.
spatial_sense_detector<native><public> := interface:
    # The emitter type this detector pairs with.
    EmitterType<public>:castable_subtype(spatial_sense_emitter)

    # Enrolls this detector in the perception system so it can perceive emitters. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
    RegisterDetector<final><public>()<transacts><decides>:cancelable = external {}

    # Fires on overlap changes between this detector and a paired emitter.
    OnSpatialChange<native_callable><protected>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `EmitterType` | `EmitterType<public>:castable_subtype(spatial_sense_emitter)` | The emitter type this detector pairs with. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [RegisterDetector](RegisterDetector.md) | Enrolls this detector in the perception system so it can perceive emitters. Fails if the implementer is not a `component |
| [OnSpatialChange](OnSpatialChange.md) | Fires on overlap changes between this detector and a paired emitter. |

## 注意点
- 実験的（`@experimental`）な機能。
