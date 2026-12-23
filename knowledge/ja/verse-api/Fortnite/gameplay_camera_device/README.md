# gameplay_camera_device

> 要約: 現在のカメラモードに基づいてカメラの視点と回転を更新するデバイスの基底クラス。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to update the camera's current viewpoint and rotation based on current camera mode.
gameplay_camera_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Adds the camera to the `Agent`'s camera stack and pushes it to be the active camera.
    AddTo<public>(Agent:agent):void = external {}

    # Adds the camera to all `Agent`s camera stacks and pushes it to be the active camera.
    AddToAll<public>():void = external {}

    # Removes the camera from the `Agent`'s camera stack and pops from being the active camera replacing it with the next one in the stack.
    RemoveFrom<public>(Agent:agent):void = external {}

    # Removes the camera from all `Agent`s camera stacks and pops from being the active camera replacing it with the next one in the stack.
    RemoveFromAll<public>():void = external {}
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

## 挙動のまとめ
- カメラはプレイヤーごとの「スタック」に積まれ、いちばん上が使われる。外すと次のものに戻る（digest。実機で確かめた）。
- 視点は `fort_character.GetGlobalViewTransform()` で確かめた（プレイヤーの子孫の camera_component の数は、どのデバイスを足しても 1 のまま。デバイスのカメラは Scene Graph の camera_component として見えない）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `/CRD_CameraModes の 4 つのデバイスの Verse の型（キャスト）` → `first=first_person fixedPoint=fixed_point orbit=orbit persp=fixed_angle`

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
