# gameplay_camera_device

> 要約: 現在のカメラモードに基づいてカメラの視点と回転を更新するデバイスの基底クラス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to update the camera's current viewpoint and rotation based on current camera mode.
gameplay_camera_device<public> := class<abstract><epic_internal>(creative_device_base):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [AddTo](AddTo.md) | Adds the camera to the `Agent`'s camera stack and pushes it to be the active camera. |
| [AddToAll](AddToAll.md) | Adds the camera to all `Agent`s camera stacks and pushes it to be the active camera. |
| [RemoveFrom](RemoveFrom.md) | Removes the camera from the `Agent`'s camera stack and pops from being the active camera replacing it with the next one |
| [RemoveFromAll](RemoveFromAll.md) | Removes the camera from all `Agent`s camera stacks and pops from being the active camera replacing it with the next one |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
