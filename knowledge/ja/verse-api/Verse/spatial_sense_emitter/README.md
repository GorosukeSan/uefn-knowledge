# spatial_sense_emitter

> 要約: `spatial_sense_detector` と対で、コンポーネントに実装して空間的な感覚の発信源であることを示すインターフェース。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Paired with a `spatial_sense_detector`, implement this interface on a `component` to mark it as a sense emitter.
# Emits as a point at the entity's transform. A `mesh_component` can be added to the entity to define an emission volume.
# An emitter is detected when either an emitter is inside a detector's volume or a detector is inside an emitter's volume.
spatial_sense_emitter<native><public> := interface:
    # Enrolls this emitter in the spatial perception system so detectors can find it. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
    RegisterEmitter<final><public>()<transacts><decides>:cancelable = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [RegisterEmitter](RegisterEmitter.md) | Enrolls this emitter in the spatial perception system so detectors can find it. Fails if the implementer is not a `compo |

## 注意点
- 実験的（`@experimental`）な機能。
