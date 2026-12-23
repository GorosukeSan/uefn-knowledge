# fort_acceleration_deceleration_camera_value_interpolation_settings

> 要約: 最大速度まで加速し、目標値の手前で減速する値の補間設定。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Acceleration` | `Acceleration<native><public>:float = external {}` | The acceleration rate at the start of interpolation. |
| `Deceleration` | `Deceleration<native><public>:float = external {}` | The deceleration rate at the end of interpolation. |
| `MaxSpeed` | `MaxSpeed<native><public>:float = external {}` | The maximum speed reachable during interpolation. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `accel/decel を値つきで作り boom arm の BoomLengthInterpolationSettings に渡して読む` → `set=accel(a=100.000000,d=50.000000,max=400.000000) viaBoom=accel(a=100.000000,d=50.000000,max=400.000000) isBase=t`
- 片側だけ確認（v44.00 実機）: `同じ動きで acceleration_deceleration（500 / 500 / 400）` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 | settled=(500,0,-300)y0p0`
- 片側だけ確認（v44.00 実機）: `attach + boom arm（Forward -300）の目標を前へ 500 飛ばし、0.1 秒ごとに 20 回読む: acceleration_deceleration（500 / 500 / 400）` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,-299)y0p0 (0,0,-292)y0p0 (0,0,-285)y0p0 (0,0,-263)y0p0 (0,0,-249)y0p0 (0,0,-215)y0p0 (0,0,-195)y0p0 (0,0,-146)y0p0 (0,0,-120)y0p0 (0,0,-66)y0p0 (0,0,-40)y0p0 (0,0,13)y0p0 (0,0,40)y0p0 (0,0,90)y0p0 (0,0,131)y0p0 (0,0,148)y0p0 (0,0,148)y0p0 (0,0,185)y0p0 (0,0,185)y0p0 | settled=(0,0,200)y0p0`
