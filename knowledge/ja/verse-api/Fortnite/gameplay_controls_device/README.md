# gameplay_controls_device

> 要約: 現在の操作モードに基づいて操作方式を更新するデバイスの基底クラス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to update the gameplay controls scheme based on current control mode.
gameplay_controls_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Adds the gameplay control to the `Player`'s gameplay controls stack and pushes it to be the active control.
    AddTo<public>(Agent:agent):void = external {}

    # Adds the gameplay control to all `Agent`s gameplay controls stack and pushes it to be the active control.
    AddToAll<public>():void = external {}

    # Removes the gameplay control from the `Agent`'s gameplay controls stack and pops from being the active control replacing it with the next one in the stack.
    RemoveFrom<public>(Agent:agent):void = external {}

    # Removes the gameplay control from all `Agent`s gameplay controls stack and pops from being the active control replacing it with the next one in the stack.
    RemoveFromAll<public>():void = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [AddTo](AddTo.md) | Adds the gameplay control to the `Player`'s gameplay controls stack and pushes it to be the active control. |
| [AddToAll](AddToAll.md) | Adds the gameplay control to all `Agent`s gameplay controls stack and pushes it to be the active control. |
| [RemoveFrom](RemoveFrom.md) | Removes the gameplay control from the `Agent`'s gameplay controls stack and pops from being the active control replacing |
| [RemoveFromAll](RemoveFromAll.md) | Removes the gameplay control from all `Agent`s gameplay controls stack and pops from being the active control replacing |

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
