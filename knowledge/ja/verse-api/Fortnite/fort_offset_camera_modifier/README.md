# fort_offset_camera_modifier

> 要約: 指定した空間でカメラをオフセットするカメラモディファイア。`camera_modifier` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/SceneGraphCameras`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that offsets the camera in the specified space.
fort_offset_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `TranslationOffset` `@editable` | `var TranslationOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The translation offset to apply to the camera. |
| `RotationOffset` `@editable` | `var RotationOffset<native><public>:(/Verse.org/SpatialMath:)rotation = external {}` | The rotation offset to apply to the camera. |
| `OffsetSpace` `@editable` | `OffsetSpace<native><public>:fort_camera_offset_space = external {}` | The space in which to apply the offset. |
