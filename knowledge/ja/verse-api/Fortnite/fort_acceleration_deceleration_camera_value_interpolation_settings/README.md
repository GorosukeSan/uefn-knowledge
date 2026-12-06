# fort_acceleration_deceleration_camera_value_interpolation_settings

> 要約: 最大速度まで加速し、目標値の手前で減速する値の補間設定。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/SceneGraphCameras`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A value interpolator that first accelerates up to a maximum speed, and then decelerates before reaching the target value.
fort_acceleration_deceleration_camera_value_interpolation_settings<native><public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Acceleration` | `Acceleration<native><public>:float = external {}` | The acceleration rate at the start of interpolation. |
| `Deceleration` | `Deceleration<native><public>:float = external {}` | The deceleration rate at the end of interpolation. |
| `MaxSpeed` | `MaxSpeed<native><public>:float = external {}` | The maximum speed reachable during interpolation. |
