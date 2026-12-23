# conditional_button_device

> 要約: 決まったアイテムを持っているときだけ押せるボタン。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to create a specialized button which can only be activated when `agent`s are carrying specific items.
conditional_button_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is activated.
    # Sends the `agent` that activated this device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Signaled when this device fails to activate because `agent` didn't have the required items.
    # Sends the `agent` that attempted to activate the device.
    NotEnoughItemsEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets this device to its original settings.
    (/Fortnite.com/Devices/conditional_button_device:)Reset<public>():void = external {}

    # Activates this device. `Agent` is used as the instigator of the action.
    Activate<public>(Agent:agent):void = external {}

    # Toggles the conditional button state. `Agent` is used as the instigator of the action.
    Toggle<public>(Agent:agent):void = external {}

    # Sets the text that appears when `agent`s approach the device. `Text` is limited to `150` characters and will revert back to default if empty.
    SetInteractionText<public>(Text:message):void = external {}

    # Sets the time (in seconds) that an interaction with this device should take to complete.
    SetInteractionTime<public>(Time:float):void = external {}

    # Returns the time (in seconds) that an interaction with this device will take to complete.
    GetInteractionTime<public>()<transacts>:float = external {}

    # Sets the quantity of a specific key item type that needs to be collected in order to activate the switch.
    # `KeyItemIndex` ranges from `0` to number of key item types - 1.
    SetItemCountRequired<public>(KeyItemIndex:int, Count:int):void = external {}

    # Returns the total quantity of a specific key item type that needs to be collected in order to activate the switch.
    GetItemCountRequired<public>(KeyItemIndex:int)<transacts>:int = external {}

    # Returns the remaining quantity of a specific key item type that needs to be collected in order to activate the switch.
    GetRemainingItemCountRequired<public>(KeyItemIndex:int)<transacts>:int = external {}

    # Sets the score to be awarded for a key item. `KeyItemIndex` ranges from `0` to number of key item types - 1.
    SetItemScore<public>(KeyItemIndex:int, Score:int):void = external {}

    # Returns the score to be awarded for a key item.
    GetItemScore<public>(KeyItemIndex:int)<transacts>:int = external {}

    # Returns how many items an `Agent` has of the item stored at `KeyItemIndex`.
    GetItemCount<public>(Agent:agent, KeyItemIndex:int):int = external {}

    # Returns if the `Agent` has all of the items required to interact with this Device.
    HasAllItems<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns if the `Agent` is currently holding any of the items stored in the Device.
    IsHoldingItem<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns if the `Agent` is currently holding the item stored at `KeyItemIndex`.
    IsHoldingItem<public>(Agent:agent, KeyItemIndex:int)<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ActivatedEvent` | `ActivatedEvent<public>:listenable(agent) = external {}` | Signaled when this device is activated. Sends the `agent` that activated this device. |
| `NotEnoughItemsEvent` | `NotEnoughItemsEvent<public>:listenable(agent) = external {}` | Signaled when this device fails to activate because `agent` didn't have the required items. Sends the `agent` that attempted to activate the device. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Resets this device to its original settings. |
| [Activate](Activate.md) | Activates this device. `Agent` is used as the instigator of the action. |
| [Toggle](Toggle.md) | Toggles the conditional button state. `Agent` is used as the instigator of the action. |
| [SetInteractionText](SetInteractionText.md) | Sets the text that appears when `agent`s approach the device. `Text` is limited to `150` characters and will revert back |
| [SetInteractionTime](SetInteractionTime.md) | Sets the time (in seconds) that an interaction with this device should take to complete. |
| [GetInteractionTime](GetInteractionTime.md) | Returns the time (in seconds) that an interaction with this device will take to complete. |
| [SetItemCountRequired](SetItemCountRequired.md) | Sets the quantity of a specific key item type that needs to be collected in order to activate the switch. `KeyItemIndex` |
| [GetItemCountRequired](GetItemCountRequired.md) | Returns the total quantity of a specific key item type that needs to be collected in order to activate the switch. |
| [GetRemainingItemCountRequired](GetRemainingItemCountRequired.md) | Returns the remaining quantity of a specific key item type that needs to be collected in order to activate the switch. |
| [SetItemScore](SetItemScore.md) | Sets the score to be awarded for a key item. `KeyItemIndex` ranges from `0` to number of key item types - 1. |
| [GetItemScore](GetItemScore.md) | Returns the score to be awarded for a key item. |
| [GetItemCount](GetItemCount.md) | Returns how many items an `Agent` has of the item stored at `KeyItemIndex`. |
| [HasAllItems](HasAllItems.md) | Returns if the `Agent` has all of the items required to interact with this Device. |
| [IsHoldingItem](IsHoldingItem.md) | Returns if the `Agent` is currently holding any of the items stored in the Device. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `置いたままの押す時間・キーアイテム 0 番の必要数・残り・点` → `time=0.000000 required0=1 remaining0=1 score0=0`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: 130 cm 手前から照準を向けて E を 1 秒押しても（ApplyInput）、ActivatedEvent・NotEnoughItemsEvent は来なかった。人が押したときの動きは未確認。
