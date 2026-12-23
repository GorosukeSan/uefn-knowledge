# fort_camera_offset_space

> 要約: カメラのオフセットを適用する空間を表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
fort_camera_offset_space<native><public> := enum<open>:
    CameraSpace
    PivotSpace
    GlobalSpace
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 挙動のまとめ
- `<native><public>`。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_camera_offset_space の 3 値を case で名前にする・= で比べる` → `camera=CameraSpace pivot=PivotSpace global=GlobalSpace eq=f`
- 片側だけ確認（v44.00 実機）: `yaw 90 のカメラに offset（Left 50・Up 25・Forward 100、yaw 30）を CameraSpace / PivotSpace / GlobalSpace で` → `camera=(-100,25,50)y120p0 pivot=(-100,25,50)y120p0 global=(50,25,100)y120p0`
- 片側だけ確認（v44.00 実機）: boom arm の後に積んだときの CameraSpace と PivotSpace の違いは、視点の読み取りが落ち着かず決められなかった（未確認のまま）。GlobalSpace は世界の Forward へずれた。
