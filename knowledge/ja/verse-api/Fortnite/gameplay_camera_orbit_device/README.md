# gameplay_camera_orbit_device

> 要約: 対象に付いていき、プレイヤーが手で周りを回せるカメラデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
標準の三人称に近い操作のまま、距離や高さだけ変えたいときに使います。引いた視点、乗り物、ボス戦などです。

## 使い方
付け外しは[gameplay_camera_device](../gameplay_camera_device/README.md)の関数です。寄りと引きを切り替えたいときは、距離の違うデバイスを2台置いて付け替えます。画角や距離は、Verseからは変えられません（v44.00時点）。

## 動きと注意点
- 普段はプレイヤーの周りを回ります。小道具などを追わせるには、エディタの設定でフォーカスターゲットを上書きします。対象は1台に一つなので、人ごとに違う物を追うなら人数分のデバイスを置きます。
- 追う物にScene Graphの`entity`は選べません（v43.10）。
- デバイスの細かな設定と、思った向きにならないときの直し方は、[カメラデバイスでの演出](../../../uefn/03_UI_Presentation/CameraDevices.md)の4、6、7にあります。

## 宣言
```verse
# Used to update the camera's viewpoint to follow the target and be rotated manually.
gameplay_camera_orbit_device<public> := class<concrete><final>(gameplay_camera_device):
```

## 関連
- [gameplay_camera_device](../gameplay_camera_device/README.md)
