# gameplay_camera_fixed_angle_device

> 要約: 決めた角度のままプレイヤーに付いていくカメラデバイスです。見下ろしや横スクロールの画面を作れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
画面の向きを変えずに、広い場所を歩かせたいときに使います。カメラの場所まで固定したいなら[gameplay_camera_fixed_point_device](../gameplay_camera_fixed_point_device/README.md)です。

## 使い方
付け外しは[gameplay_camera_device](../gameplay_camera_device/README.md)の関数で行います。横スクロールのゲームなら、動ける方向を絞るデバイスと組み合わせます。遠近のない画面にする設定も、デバイスの「投影モード」にあります（[カメラデバイスでの演出](../../../uefn/03_UI_Presentation/CameraDevices.md)の12）。

## 宣言
```verse
# Used to update the camera’s current viewpoint and rotation based on a fixed angle.
gameplay_camera_fixed_angle_device<public> := class<concrete><final>(gameplay_camera_device):
```

## 関連
- [gameplay_camera_device](../gameplay_camera_device/README.md)
