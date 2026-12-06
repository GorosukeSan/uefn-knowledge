# fort_dampen_rotation_camera_modifier

> 要約: 臨界減衰ばねでカメラの回転を滑らかにするカメラモディファイア。各軸は独立して減衰する。`camera_modifier` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/SceneGraphCameras`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Camera modifier that smooths the camera's rotation using a critically damped spring. Each axis is damped independently, so a camera can ease into a new yaw while pitching immediately. A damping factor of zero leaves that axis undamped.
fort_dampen_rotation_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `YawDampingFactor` `@editable` | `var YawDampingFactor<native><public>:float = external {}` | Damping factor for the camera yaw. |
| `PitchDampingFactor` `@editable` | `var PitchDampingFactor<native><public>:float = external {}` | Damping factor for the camera pitch. |
| `RollDampingFactor` `@editable` | `var RollDampingFactor<native><public>:float = external {}` | Damping factor for the camera roll. |
