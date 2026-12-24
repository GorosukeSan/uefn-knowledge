# conditional_button_device

> Summary: A button that works only for players who carry enough of certain items. It also tells you who pressed without having enough.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for locked doors, deliveries and shops paid with items. The device checks what the player carries and how much is missing, so you do not write inventory code. If the price is a Verse variable such as coins, combine [button_device](../button_device/README.md) with your own check ([buy an item with coins](../../../uefn/06_Samples/ItemShop.md)).

## How to use it
Register the key items in the Details panel first. To use more than one kind, raise *Number of Key Item Slots* (up to 3). `KeyItemIndex` in code is their order, starting at 0.

The result of a press is split into two events: `ActivatedEvent` with enough items, `NotEnoughItemsEvent` without. In this example a gate opens for three items, and players who are short are told how many are missing.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

delivery_gate_device := class(creative_device):

    @editable
    DeliveryButton:conditional_button_device = conditional_button_device{}

    @editable
    Gate:barrier_device = barrier_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    @editable
    RequiredCount:int = 3

    ShortageText<localizes>(Count:int):message = "{Count} more needed"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # 0 is the first key item in the Details panel
        DeliveryButton.SetItemCountRequired(0, RequiredCount)
        set Subscriptions = array:
            DeliveryButton.ActivatedEvent.Subscribe(OnDelivered)
            DeliveryButton.NotEnoughItemsEvent.Subscribe(OnNotEnough)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnDelivered(Agent:agent):void =
        Gate.Disable()

    OnNotEnough(Agent:agent):void =
        Missing := DeliveryButton.GetItemCountRequired(0) - DeliveryButton.GetItemCount(Agent, 0)
        MessageDevice.Show(Agent, ShortageText(Missing))
```

The missing amount is the required count minus `GetItemCount(Agent, 0)`. With two or more kinds registered, check the other indexes the same way. `GetRemainingItemCountRequired` has a similar name but takes no `Agent`, so it cannot tell how many a given player still needs.

### Checking before the press
`HasAllItems[Agent]` succeeds when the player has the required amount. `IsHoldingItem[Agent]` looks at whether a registered item is in the player's hands right now. Use the first for "show a hint to players who have everything" and the second for "only while holding the torch".

## Behavior and notes
- The required count belongs to the button and applies to everyone. In a shop that raises the price after each purchase, it rises for other players too.
- `Reset()` did not restore a count changed with `SetItemCountRequired`, although the interaction time did go back (v44.00). To start each round with the original count, keep it in a variable and set it again.
- Setting 2 on the unregistered index 5 with `SetItemCountRequired` gave no error, and the count still read 0 (v44.00). If the count does not change, check the index.
- Pressing from code with `Activate(Agent)` checks the items in the same way. For a player with nothing, `NotEnoughItemsEvent` arrived (v44.00). The same call while the device was disabled sent neither event.
- To check the items without taking them, turn off *Consume Key Items* in the Details panel.

## Declaration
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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ActivatedEvent` | `listenable(agent)` | Signaled when this device is activated. Sends the `agent` that activated this device. |
| `NotEnoughItemsEvent` | `listenable(agent)` | Signaled when this device fails to activate because `agent` didn't have the required items. Sends the `agent` that attempted to activate the device. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Reset` | Resets this device to its original settings. |
| `Activate` | Activates this device. `Agent` is used as the instigator of the action. |
| `Toggle` | Toggles the conditional button state. `Agent` is used as the instigator of the action. |
| `SetInteractionText` | Sets the text that appears when `agent`s approach the device. `Text` is limited to `150` characters and will revert back to default if empty. |
| `SetInteractionTime` | Sets the time (in seconds) that an interaction with this device should take to complete. |
| `GetInteractionTime` | Returns the time (in seconds) that an interaction with this device will take to complete. |
| `SetItemCountRequired` | Sets the quantity of a specific key item type that needs to be collected in order to activate the switch. `KeyItemIndex` ranges from `0` to number of key item types - 1. |
| `GetItemCountRequired` | Returns the total quantity of a specific key item type that needs to be collected in order to activate the switch. |
| `GetRemainingItemCountRequired` | Returns the remaining quantity of a specific key item type that needs to be collected in order to activate the switch. |
| `SetItemScore` | Sets the score to be awarded for a key item. `KeyItemIndex` ranges from `0` to number of key item types - 1. |
| `GetItemScore` | Returns the score to be awarded for a key item. |
| `GetItemCount` | Returns how many items an `Agent` has of the item stored at `KeyItemIndex`. |
| `HasAllItems` | Returns if the `Agent` has all of the items required to interact with this Device. |
| `IsHoldingItem` | Succeeds if the `Agent` is holding any of the registered items. Pass a `KeyItemIndex` to check only that item. |

## Related
- [Notes on how classic devices behave](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)
