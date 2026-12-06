# button_device

> 要約: `agent` が操作すると他のデバイスを作動させられるボタンを作るデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to create a button which can trigger other devices when an agent interacts with it.
button_device<public> := class<concrete><final>(creative_device_base):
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
