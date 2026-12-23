# button_device

> 要約: `agent` が操作すると他のデバイスを作動させられるボタンを作るデバイス。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to create a button which can trigger other devices when an agent interacts with it.
button_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` successfully interacts with the button for `GetInteractionTime` seconds.
    # Sends the `agent` that interacted with the button.
    InteractedWithEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Sets the text that displays when an `agent` is close to this button and looks at it. `Text` is limited to `64` characters.
    SetInteractionText<public>(Text:message):void = external {}

    # Sets the duration of the interaction required to activate this device (in seconds).
    SetInteractionTime<public>(Time:float):void = external {}

    # Returns the duration of the interaction required to activate this device (in seconds).
    GetInteractionTime<public>()<transacts>:float = external {}

    # Sets the maximum amount of times this button can be interacted with before it will be disabled.
    #  * `MaxCount` must be between `0` and `10000`.
    #  * `0` indicates no limit on trigger count.
    SetMaxTriggerCount<public>(MaxCount:int):void = external {}

    # Returns the maximum amount of times this button can be interacted with before it will be disabled.
    #  * `GetTriggerMaxCount` will be between `0` and `10000`.
    #  * `0` indicates no limit on trigger count.
    GetMaxTriggerCount<public>()<transacts>:int = external {}

    # Returns the number of times that this button can still be interacted with before it will be disabled. Will return `0` if `GetMaxTriggerCount` is unlimited.
    GetTriggerCountRemaining<public>()<transacts>:int = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `InteractedWithEvent` | `InteractedWithEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` successfully interacts with the button for `GetInteractionTime` seconds. Sends the `agent` that interacted with the button. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [SetInteractionText](SetInteractionText.md) | Sets the text that displays when an `agent` is close to this button and looks at it. `Text` is limited to `64` character |
| [SetInteractionTime](SetInteractionTime.md) | Sets the duration of the interaction required to activate this device (in seconds). |
| [GetInteractionTime](GetInteractionTime.md) | Returns the duration of the interaction required to activate this device (in seconds). |
| [SetMaxTriggerCount](SetMaxTriggerCount.md) | Sets the maximum amount of times this button can be interacted with before it will be disabled. * `MaxCount` must be bet |
| [GetMaxTriggerCount](GetMaxTriggerCount.md) | Returns the maximum amount of times this button can be interacted with before it will be disabled. * `GetTriggerMaxCount |
| [GetTriggerCountRemaining](GetTriggerCountRemaining.md) | Returns the number of times that this button can still be interacted with before it will be disabled. Will return `0` if |

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: 130 cm 手前から照準を合わせ、E の入力を 1 秒押しても、InteractedWithEvent は来ず、画面に操作の案内も出なかった（照準を 12 通りに変えた）。人が押したときの動きは未確認。
