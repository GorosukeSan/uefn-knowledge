# camera_state

> 要約: カメラの描画状態（位置・回転・投影・body・lens・クリップ距離など）。@experimental。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Represents the entire state of a camera. It is used by the camera modifier API to allow modification of the output state of a camera.
camera_state<native><public> := class<final><computes>:
    # Render location of the camera. This render location can be modified by camera directions (like camera shakes), without modifying the physical location of any camera entity.
    RenderLocation<native><public>:(/Verse.org/SpatialMath:)vector3

    # Render rotation of the camera. This render rotation can be modified by camera directions (like camera shakes), without modifying the physical location of any camera entity.
    RenderRotation<native><public>:(/Verse.org/SpatialMath:)rotation

    # Determines how wide the camera projects in orthographic mode, in centimeters - Used only if projection mode is orthographic.
    OrthographicProjectionWidth<native><public>:float = external {}

    # Physical camera body settings.
    Body<native><public>:camera_body = external {}

    # Physical camera lens settings.
    Lens<native><public>:camera_lens = external {}

    # Projection mode - perspective or orthographic.
    ProjectionMode<native><public>:camera_projection_mode = external {}

    # How much to apply physical camera settings, from `0.0` (not applied) to `1.0` (fully applied). Values outside this range are clamped.
    PhysicalCameraWeight<native><public>:float = external {}

    # Near clipping plane distance override, in centimeters. If not set then use the default settings.
    NearClippingPlaneDistance<native><public>:?float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `RenderLocation` | `RenderLocation<native><public>:(/Verse.org/SpatialMath:)vector3` | Render location of the camera. This render location can be modified by camera directions (like camera shakes), without modifying the physical location of any ca |
| `RenderRotation` | `RenderRotation<native><public>:(/Verse.org/SpatialMath:)rotation` | Render rotation of the camera. This render rotation can be modified by camera directions (like camera shakes), without modifying the physical location of any ca |
| `OrthographicProjectionWidth` | `OrthographicProjectionWidth<native><public>:float = external {}` | Determines how wide the camera projects in orthographic mode, in centimeters - Used only if projection mode is orthographic. |
| `Body` | `Body<native><public>:camera_body = external {}` | Physical camera body settings. |
| `Lens` | `Lens<native><public>:camera_lens = external {}` | Physical camera lens settings. |
| `ProjectionMode` | `ProjectionMode<native><public>:camera_projection_mode = external {}` | Projection mode - perspective or orthographic. |
| `PhysicalCameraWeight` | `PhysicalCameraWeight<native><public>:float = external {}` | How much to apply physical camera settings, from `0.0` (not applied) to `1.0` (fully applied). Values outside this range are clamped. |
| `NearClippingPlaneDistance` | `NearClippingPlaneDistance<native><public>:?float = external {}` | Near clipping plane distance override, in centimeters. If not set then use the default settings. |

## 挙動のまとめ
- `PhysicalCameraWeight` に 2.0 / -1.0 を入れると、そのまま 2.0 / -1.0 が読める（保持する値は clamp されない。digest の「範囲外は clamp」は使うときの話と考えられる。未検証）（片側だけ確認（v44.00 実機））。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `RenderLocation と RenderRotation だけ指定した camera_state の既定値` → `loc=(L=1.000000,U=2.000000,F=3.000000) proj=Perspective orthoWidth=1000.000000 physWeight=0.000000 near=none lens=(focal=12.000000 fstop=2.800000 squeeze=1.000000 blades=0)`
- 片側だけ確認（v44.00 実機）: `camera_state の PhysicalCameraWeight に範囲外（2.0 / -1.0）を入れて読む（digest は 0〜1 に clamp と説明）` → `weight2.0=2.000000 weightMinus1=-1.000000`
- 片側だけ確認（v44.00 実機）: `Lens・Body・Near を指定した camera_state を CloneCameraState・既定の Body のセンサー幅` → `lens=50.000000 iso=400.000000 near=2.000000 bodyDefaultSensor=24.000000`
