# camera_body

> 要約: 実物のカメラの本体にあたる設定です。センサーの大きさ、ISO感度、シャッタースピードをまとめて持ちます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
[physical_camera_component](../physical_camera_component/README.md)の`Body`に入れて使います。レンズの側の設定は[camera_lens](../camera_lens/README.md)です。画角だけを変えたい場合は、`Body`ではなくレンズの焦点距離を変えるほうが簡単です。

## 使い方
暗い場所で明るく写すために、ISOを上げてシャッターを長くする例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 元の設定をコピーして、ISOとシャッターだけ変える
MakeLowLightBody<constructor>(Source:camera_body)<computes> := camera_body:
    ISO := 1600.0
    ShutterSpeed := 1.0 / 30.0
    CloneCameraBody<constructor>(Source)

# physical_camera_componentと同じentityに付ける
low_light_body_component<public> := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Camera := Entity.GetComponent[physical_camera_component]):
            set Camera.Body = MakeLowLightBody(Camera.Body)
```

フィールドは後から書き換えられないので、新しい`camera_body`を作って丸ごと入れ替えます。`CloneCameraBody`を使うと、書かなかった項目は元の値のままになります。

## 動きと注意点
- `ISO`と`ShutterSpeed`が明るさに影響するのは、[camera_state](../camera_state/README.md)の`PhysicalCameraWeight`が`0.5`より大きい間だけです。
- デフォルトは、センサーが24×13.5 mm、ずれなし、ISO 100、シャッターが約0.0167秒（1/60秒）です（v44.00）。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `SensorWidthMillimeters` | `float` | センサーの幅（mm）。大きいほど広く写る。 |
| `SensorHeightMillimeters` | `float` | センサーの高さ（mm）。 |
| `SensorHorizontalOffsetMillimeters` | `float` | センサーの横のずれ（mm）。 |
| `SensorVerticalOffsetMillimeters` | `float` | センサーの縦のずれ（mm）。 |
| `ISO` | `float` | ISO感度。 |
| `ShutterSpeed` | `float` | シャッターが開いている時間（秒）。1/500秒なら`0.002`。 |

## 関連
- [physical_camera_component](../physical_camera_component/README.md)
- [camera_lens](../camera_lens/README.md)
