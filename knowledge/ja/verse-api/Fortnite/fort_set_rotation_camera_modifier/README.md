# fort_set_rotation_camera_modifier

> 要約: カメラが受け取った状態を上書きして、カメラの回転を設定するカメラモディファイア。`camera_modifier` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/SceneGraphCameras`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that sets the camera's rotation, replacing whatever the camera state arrived with rather than offsetting it. The rotation is always in global-space.
fort_set_rotation_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Rotation` `@editable` | `var Rotation<native><public>:(/Verse.org/SpatialMath:)rotation = external {}` | The global-space rotation to set on the camera. |
