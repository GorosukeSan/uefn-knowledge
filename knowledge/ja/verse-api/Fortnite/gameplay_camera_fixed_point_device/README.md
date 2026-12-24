# gameplay_camera_fixed_point_device

> 要約: 決めた場所から写すカメラデバイスです。防犯カメラや、部屋ごとの固定視点を作れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
見せたい構図が決まっている場所で使います。プレイヤーに付いてきてほしいなら[gameplay_camera_fixed_angle_device](../gameplay_camera_fixed_angle_device/README.md)、周りを見回せるようにしたいなら[gameplay_camera_orbit_device](../gameplay_camera_orbit_device/README.md)を選びます。

## 使い方
付け外しの関数と、ゾーンで切り替える例は[gameplay_camera_device](../gameplay_camera_device/README.md)にあります。部屋ごとに視点を変えるなら、部屋の数だけデバイスを置きます。

## 動きと注意点
- 付けると、キャラクターの体がカメラと同じ向きを向きます。正面から撮りたいのに後ろ姿になるときは、`gameplay_controls_third_person_device`も一緒に付けて向きを固定します（[カメラデバイスでの演出](../../../uefn/03_UI_Presentation/CameraDevices.md)の3）。

## 宣言
```verse
# Used to update the camera’s current viewpoint and rotation based on a fixed point.
gameplay_camera_fixed_point_device<public> := class<concrete><final>(gameplay_camera_device):
```

## 関連
- [gameplay_camera_device](../gameplay_camera_device/README.md)
