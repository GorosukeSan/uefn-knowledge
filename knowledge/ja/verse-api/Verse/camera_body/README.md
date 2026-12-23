# camera_body

> 要約: 物理カメラのボディ（センサーの大きさとずれ mm・ISO・シャッター速度）。@experimental。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera body settings, e.g. sensor/film settings, shutter speed, etc.
camera_body<native><public> := class<computes>:
    # Width of camera sensor in millimeters.
    SensorWidthMillimeters<native><public>:float = external {}

    # Height of camera sensor in millimeters.
    SensorHeightMillimeters<native><public>:float = external {}

    # Horizontal offset of camera sensor.
    SensorHorizontalOffsetMillimeters<native><public>:float = external {}

    # Vertical offset of camera sensor.
    SensorVerticalOffsetMillimeters<native><public>:float = external {}

    # The camera sensor sensitivity to light (ISO value, unitless). Only affects exposure while the camera state's `PhysicalCameraWeight` is above `0.5`.
    ISO<native><public>:float = external {}

    # Camera shutter speed, as the time in seconds the shutter stays open for each frame. Only affects exposure while the camera state's `PhysicalCameraWeight` is above `0.5`.
    ShutterSpeed<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SensorWidthMillimeters` | `SensorWidthMillimeters<native><public>:float = external {}` | Width of camera sensor in millimeters. |
| `SensorHeightMillimeters` | `SensorHeightMillimeters<native><public>:float = external {}` | Height of camera sensor in millimeters. |
| `SensorHorizontalOffsetMillimeters` | `SensorHorizontalOffsetMillimeters<native><public>:float = external {}` | Horizontal offset of camera sensor. |
| `SensorVerticalOffsetMillimeters` | `SensorVerticalOffsetMillimeters<native><public>:float = external {}` | Vertical offset of camera sensor. |
| `ISO` | `ISO<native><public>:float = external {}` | The camera sensor sensitivity to light (ISO value, unitless). Only affects exposure while the camera state's `PhysicalCameraWeight` is above `0.5`. |
| `ShutterSpeed` | `ShutterSpeed<native><public>:float = external {}` | Camera shutter speed, as the time in seconds the shutter stays open for each frame. Only affects exposure while the camera state's `PhysicalCameraWeight` is abo |

## 挙動のまとめ
- 既定値: センサー 24 × 13.5 mm・オフセット (0, 0)・ISO 100・シャッター 0.016667 秒（1/60）（片側だけ確認（v44.00 実機））。
- 全フィールドを指定して作り、`CloneCameraBody` した複製も同じ値（36 × 24、ISO 800、1/500 秒）（片側だけ確認（v44.00 実機））。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `camera_body{} の既定値` → `sensor=24.000000x13.500000 offset=(0.000000,0.000000) iso=100.000000 shutter=0.016667`
- 片側だけ確認（v44.00 実機）: `camera_body の全フィールドを指定して読む・CloneCameraBody` → `set=(36.000000x24.000000 off=1.500000,-2.000000 iso=800.000000 shutter=0.002000) clone=(36.000000x24.000000 iso=800.000000 shutter=0.002000)`
