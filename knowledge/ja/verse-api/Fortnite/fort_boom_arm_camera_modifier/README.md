# fort_boom_arm_camera_modifier

> 要約: プレイヤー入力に応じてカメラをヨーとピッチで回転させるカメラモディファイア。`camera_modifier` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/SceneGraphCameras`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that can rotate the camera in yaw and pitch based on player input.
fort_boom_arm_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BoomOffset` `@editable` | `var BoomOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The offset of the boom. Rotation occurs at the base (i.e. before the offset). |
| `MaxForwardInterpolationFactor` `@editable` | `var MaxForwardInterpolationFactor<native><public>:float = external {}` | The maximum amount of forward movement the interpolator can introduce, expressed as a factor of the default boom length. If the value is less than 0.0 then ther |
| `MaxBackwardInterpolationFactor` `@editable` | `var MaxBackwardInterpolationFactor<native><public>:float = external {}` | The maximum amount of backward movement the interpolator can introduce, expressed as a factor of the default boom length. If the value is less than 0.0 then the |
| `IsRotationAdditive` `@editable` | `IsRotationAdditive<native><public>:logic = external {}` | If true, the boom arm's rotation will add to the existing rotation instead of being absolute. |
| `AutoRotateSettings` `@editable` | `AutoRotateSettings<native><public>:fort_auto_rotate_camera_modifier_settings = external {}` | Auto rotation settings |
| `BoomLengthInterpolationSettings` `@editable` | `BoomLengthInterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}` | Interpolation settings to use for changing the boom length based on its pivot's movements. |
