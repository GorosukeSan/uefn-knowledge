# SceneGraph.CloneCameraState

> 要約: camera_state の複製を作る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Constructor that clones an existing camera_state. Useful for writing camera modifiers as it makes it easier to create a camera_state that is a copy of another with some values modified.
CloneCameraState<constructor><public>(CameraState:camera_state)<computes>:camera_state = external {}
```

## 性質（宣言から）
- `<computes>`: 純粋な計算
- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `camera_state を CloneCameraState して位置・Yaw・投影・Lens の焦点距離` → `loc=(L=1.000000,U=2.000000,F=3.000000) yaw=45.000000 proj=Perspective lensFocal=12.000000`

## 仕様
- `Lens`・`Body`・`NearClippingPlaneDistance` を指定した `camera_state` を複製すると全部写る（UEFN 実機の記録: lens=50、iso=400、near=2）。

## 例
```verse
using { /Verse.org/SceneGraph }
MakeHeavy<constructor>(Src:camera_state) := camera_state:
    PhysicalCameraWeight := 1.0
    CloneCameraState<constructor>(Src)
```
