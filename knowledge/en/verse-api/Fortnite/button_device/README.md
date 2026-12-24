# button_device

> Summary: A button that tells you who pressed it when a player walks up and interacts with it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for actions a player chooses to take, such as a chest, a shop or a start button. Choose between similar devices like this.

| What you want | Device |
| --- | --- |
| Do something to the player who pressed | `button_device` |
| React when someone just steps on it | [trigger_device](../trigger_device/README.md) |
| Remember an on/off state | [switch_device](../switch_device/README.md) |
| Let only players with a certain item press it | [conditional_button_device](../conditional_button_device/README.md) |

## How to use it
Subscribe to `InteractedWithEvent` to receive the `agent` who pressed the button. This supply box hands out an item after a 1.5-second hold and runs out after three presses.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

supply_box_device := class(creative_device):

    @editable
    BoxButton:button_device = button_device{}

    @editable
    Granter:item_granter_device = item_granter_device{}

    @editable
    HoldSeconds:float = 1.5

    @editable
    StockCount:int = 3

    PromptText<localizes>:message = "Take supplies"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        BoxButton.SetInteractionText(PromptText)
        BoxButton.SetInteractionTime(HoldSeconds)
        BoxButton.SetMaxTriggerCount(StockCount)
        set Subscriptions = array{BoxButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    # Agent is the player who finished the hold
    OnPressed(Agent:agent):void =
        Granter.GrantItem(Agent)
```

You do not need a counter variable. With a limit set by `SetMaxTriggerCount`, the button disables itself once the presses are used up. The limit is shared by everyone, though. For a per-player limit such as "once each", count in an `[agent]int` map.

The event arrives when the player has held the button for the full time. Letting go early sends nothing.

### Handling one press at a time
If a press starts something that takes time, wait in an `Await` loop instead of subscribing.

```verse
# Inside OnBegin
loop:
    Agent := BoxButton.InteractedWithEvent.Await()
    BoxButton.Disable()
    PlayOpening(Agent)   # A <suspends> function that takes time
    BoxButton.Enable()
```

`Await` waits for a single press, so a press during the work does not start the same work again. Such a press is lost, so `Disable` the button to make it clear that it cannot be used. With a subscription the function is called on every press, and you have to guard against overlapping work yourself.

### Telling which button was pressed
The event sends only the player, not the button. For a row of buttons, create one object per button that holds its number or price, and subscribe a function of that object ([voting sample](../../../uefn/06_Samples/VoteSelect.md)).

## Behavior and notes
- A limit of `0` means "unlimited", not "no presses left". `GetTriggerCountRemaining` also returns `0` when there is no limit, so only treat "0 left" as sold out on a button that has a limit.
- In v44.00, a negative limit became `0`, which means unlimited. If you calculate the limit, keep it at 1 or more.
- The prompt text is limited to 64 characters. It does not take a `string`, so prepare a `message` with `<localizes>`.
- A hold time of `0.0` reacts at once. Negative values also became `0.0` (v44.00).

## Declaration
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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `InteractedWithEvent` | `listenable(agent)` | Signaled when an `agent` successfully interacts with the button for `GetInteractionTime` seconds. Sends the `agent` that interacted with the button. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `SetInteractionText` | Sets the text that displays when an `agent` is close to this button and looks at it. `Text` is limited to `64` characters. |
| `SetInteractionTime` | Sets the duration of the interaction required to activate this device (in seconds). |
| `GetInteractionTime` | Returns the duration of the interaction required to activate this device (in seconds). |
| `SetMaxTriggerCount` | Sets the maximum amount of times this button can be interacted with before it will be disabled. `MaxCount` must be between `0` and `10000`. `0` indicates no limit on trigger count. |
| `GetMaxTriggerCount` | Returns the maximum amount of times this button can be interacted with before it will be disabled. `GetTriggerMaxCount` will be between `0` and `10000`. `0` indicates no limit on trigger count. |
| `GetTriggerCountRemaining` | Returns the number of times that this button can still be interacted with before it will be disabled. Will return `0` if `GetMaxTriggerCount` is unlimited. |

## Related
- [Buy an item with coins](../../../uefn/06_Samples/ItemShop.md)
- [Input and interaction devices and components](../../../uefn/04_Gameplay_Platform/InputAndInteractionDevices.md)
