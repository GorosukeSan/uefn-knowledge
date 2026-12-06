# fort_panning_framing_camera_modifier

> 要約: 対象を、その場で回転してフレーミングするカメラモディファイア。`fort_base_framing_camera_modifier` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/SceneGraphCameras`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that frames a target by rotating in place.
fort_panning_framing_camera_modifier<native><public> := class<concrete>(fort_base_framing_camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CanYaw` `@editable` | `CanYaw<native><public>:logic = external {}` | Whether the camera can rotate laterally (yaw). |
| `CanPitch` `@editable` | `CanPitch<native><public>:logic = external {}` | Whether the camera can rotate vertically (pitch). |
