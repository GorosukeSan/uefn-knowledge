# fort_acceleration_deceleration_camera_value_interpolation_settings

> 要約: 加速しながら動き出し、最高速を保ったあと、減速して止まる補間設定です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
クレーンに載せたカメラのように、動き出しと止まるところをゆっくり見せたい場合に使います。素早く追いかけさせたいなら、[fort_critical_damper_camera_value_interpolation_settings](../fort_critical_damper_camera_value_interpolation_settings/README.md)のほうが調整は簡単です。

## 使い方
距離を補間する場合、速さの単位はcm/秒、加速と減速はcm/秒²で考えます。

```verse
BoomLengthInterpolationSettings := fort_acceleration_deceleration_camera_value_interpolation_settings:
    Acceleration := 500.0
    Deceleration := 500.0
    MaxSpeed := 400.0
```

v44.00でブームアームの対象を500 cm先へ動かすと、この設定では約2秒で追いつきました。

## 動きと注意点
- 三つとも必ず書きます。デフォルトは加速1、減速1、最高速10なので（v44.00）、書き忘れると、500 cm追いつくのに50秒以上かかります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A value interpolator that first accelerates up to a maximum speed, and then decelerates before reaching the target value.
fort_acceleration_deceleration_camera_value_interpolation_settings<native><public> := class<concrete>(fort_camera_value_interpolation_settings):
    # The acceleration rate at the start of interpolation.
    Acceleration<native><public>:float = external {}

    # The deceleration rate at the end of interpolation.
    Deceleration<native><public>:float = external {}

    # The maximum speed reachable during interpolation.
    MaxSpeed<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Acceleration` | `float` | 動き出しの加速。 |
| `Deceleration` | `float` | 止まる前の減速。 |
| `MaxSpeed` | `float` | 途中の最高速。 |

## 関連
- [6種類の比較の表](../fort_boom_arm_camera_modifier/README.md)
