# physical_camera_component

> 要約: 物理カメラ（Body と Lens を持つ）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera that is physically based, determining its view properties in a manner more consistent with a physical camera
physical_camera_component<native><public> := class<final_super>(camera_component):
    # Camera’s body settings.
    #  This contains sensor settings, e.g. film or digital camera sensor, shutter speed, etc
    var Body<public>:camera_body = external {}

    # Lens of the camera
    var Lens<public>:camera_lens = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Body` | `var Body<public>:camera_body = external {}` | Camera’s body settings. This contains sensor settings, e.g. film or digital camera sensor, shutter speed, etc |
| `Lens` | `var Lens<public>:camera_lens = external {}` | Lens of the camera |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `physical_camera_component を entity に足したときの Lens・Body` → `lens=(focal=12.000000 fstop=2.800000 squeeze=1.000000 blades=0) sensorWidth=24.000000`
- 片側だけ確認（v44.00 実機）: `physical_camera_component の Lens・Body に set して読み返す（entity に足す前）` → `beforeAdd lens=85.000000 body=36.000000`
- 片側だけ確認（v44.00 実機）: `シーンにある physical の Lens を set して読み返す` → `inScene lens=85.000000/4.000000 body=24.000000 transitionFromPersp=linear/0.200000`
