# gameplay_camera_first_person_device

> 要約: プレイヤーを一人称の視点にするカメラデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
ホラーの館や狙撃の場面のように、見える範囲を絞りたいときに使います。島全体を一人称にするなら、始まったときと、途中参加の人に付けます。

## 使い方
`AddTo`で一人称に、`RemoveFrom`で元に戻ります。関数の使い方は[gameplay_camera_device](../gameplay_camera_device/README.md)にあります。

## 動きと注意点
- リスポーンでカメラが外れることがあります。「今は一人称」と変数で覚えている場合は、リスポーンの通知で付け直すか、記録のほうを戻します（[カメラデバイスでの演出](../../../uefn/03_UI_Presentation/CameraDevices.md)の9）。

## 宣言
```verse
# Used to update the camera's viewpoint from the perspective of the player character.
gameplay_camera_first_person_device<public> := class<concrete><final>(gameplay_camera_device):
```

## 関連
- [gameplay_camera_device](../gameplay_camera_device/README.md)
