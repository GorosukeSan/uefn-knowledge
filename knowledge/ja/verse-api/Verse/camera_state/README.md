# camera_state

> 要約: カメラの描画状態（位置・回転・投影・body・lens・クリップ距離など）。@experimental。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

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
| `RenderLocation` | `RenderLocation<native><public>:(/Verse.org/SpatialMath:)vector3` | カメラの描画上の位置。この位置は、どのカメラ entity の実際の位置も変えずに、カメラの演出（カメラシェイクなど）で変更できる。 |
| `RenderRotation` | `RenderRotation<native><public>:(/Verse.org/SpatialMath:)rotation` | カメラの描画上の向き。この向きは、どのカメラ entity の実際の位置も変えずに、カメラの演出（カメラシェイクなど）で変更できる。 |
| `OrthographicProjectionWidth` | `OrthographicProjectionWidth<native><public>:float = external {}` | 正投影（orthographic）モードでカメラが映す幅（センチメートル）。投影モードが正投影の場合にだけ使われる。 |
| `Body` | `Body<native><public>:camera_body = external {}` | 物理カメラ本体の設定。 |
| `Lens` | `Lens<native><public>:camera_lens = external {}` | 物理カメラのレンズの設定。 |
| `ProjectionMode` | `ProjectionMode<native><public>:camera_projection_mode = external {}` | 投影モード。透視投影（perspective）か正投影（orthographic）。 |
| `PhysicalCameraWeight` | `PhysicalCameraWeight<native><public>:float = external {}` | 物理カメラの設定をどれくらい適用するか。`0.0`（適用しない）から `1.0`（完全に適用）まで。範囲外の値は丸められる。 |
| `NearClippingPlaneDistance` | `NearClippingPlaneDistance<native><public>:?float = external {}` | ニアクリッピング面の距離の上書き（センチメートル）。未設定ならデフォルト設定を使う。 |

## 挙動のまとめ
- `PhysicalCameraWeight` に 2.0 / -1.0 を入れると、そのまま 2.0 / -1.0 が読める（保持する値は clamp されない）（v44.00）。

## 実機での挙動
- v44.00: `RenderLocation と RenderRotation だけ指定した camera_state の既定値` → `loc=(L=1.000000,U=2.000000,F=3.000000) proj=Perspective orthoWidth=1000.000000 physWeight=0.000000 near=none lens=(focal=12.000000 fstop=2.800000 squeeze=1.000000 blades=0)`
- v44.00: `camera_state の PhysicalCameraWeight に範囲外（2.0 / -1.0）を入れて読む（digest は 0〜1 に clamp と説明）` → `weight2.0=2.000000 weightMinus1=-1.000000`
- v44.00: `Lens・Body・Near を指定した camera_state を CloneCameraState・既定の Body のセンサー幅` → `lens=50.000000 iso=400.000000 near=2.000000 bodyDefaultSensor=24.000000`
