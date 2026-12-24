# fort_camera_value_interpolation_settings

> 要約: カメラの値を、目標へどう追いつかせるかを決める補間設定の基底クラスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
[fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md)の`BoomLengthInterpolationSettings`や、[fort_collision_push_camera_modifier](../fort_collision_push_camera_modifier/README.md)の`PushInterpolationSettings`と`PullInterpolationSettings`に入れる型です。実際に渡すのは、これを継承した次のどれかです。

| 追いつき方 | 型 |
| --- | --- |
| すぐに切り替える | [fort_pop_value_camera_value_interpolation_settings](../fort_pop_value_camera_value_interpolation_settings/README.md) |
| 速く追いかけて、近づくとゆるむ | [fort_critical_damper_camera_value_interpolation_settings](../fort_critical_damper_camera_value_interpolation_settings/README.md) |
| 加速して、最高速を保ち、減速する | [fort_acceleration_deceleration_camera_value_interpolation_settings](../fort_acceleration_deceleration_camera_value_interpolation_settings/README.md) |
| フィルターでなめらかにする（調整なし） | [fort_infinite_impulse_response_camera_value_interpolation_settings](../fort_infinite_impulse_response_camera_value_interpolation_settings/README.md)、[fort_double_infinite_impulse_response_camera_value_interpolation_settings](../fort_double_infinite_impulse_response_camera_value_interpolation_settings/README.md) |

迷ったら、数値一つで調整できる`fort_critical_damper_camera_value_interpolation_settings`から試します。

## 使い方
```verse
fort_boom_arm_camera_modifier:
    BoomOffset := vector3{Forward := -500.0}
    BoomLengthInterpolationSettings := fort_critical_damper_camera_value_interpolation_settings{DampingFactor := 8.0}
```

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A camera value interpolator allows a camera modifier to control how a given value is interpolated to a given target.
fort_camera_value_interpolation_settings<native><public> := class<concrete>:
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [6種類の比較の表](../fort_boom_arm_camera_modifier/README.md)
