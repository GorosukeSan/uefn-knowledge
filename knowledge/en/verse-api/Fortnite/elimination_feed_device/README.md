# elimination_feed_device

> Summary: Sends your own message to the elimination feed.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to announce events such as "someone found the treasure" without interrupting play. For instructions that players must not miss, choose [hud_message_device](../hud_message_device/README.md), which appears on screen.

## How to use it
The message is set in the editor. Verse has no function to change it (v44.10), so place one device per message. This example announces that someone opened the treasure chest.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

treasure_news_device := class(creative_device):

    @editable
    ChestButton:button_device = button_device{}

    @editable
    TreasureFeed:elimination_feed_device = elimination_feed_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{ChestButton.InteractedWithEvent.Subscribe(OnOpened)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnOpened(Agent:agent):void =
        TreasureFeed.Activate(Agent)
```

When a player caused the event, pass them with `Activate(Agent)`. `Activate()` without an argument is for events that nobody caused, such as time running out, and requires *Activated by Team / Class* to be set to `All`.

## Declaration
```verse
# Used to send custom messages to the elimination feed.
elimination_feed_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates this device. `Agent` is used as the instigator of the action.
    Activate<public>(Agent:agent):void = external {}

    # Activates this device.
    # Requires *Activated by Team / Class* be set to `All`.
    Activate<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Activate` | Sends the message, with or without the player who caused it. |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |

## Related
- [hud_message_device, which shows a message on screen](../hud_message_device/README.md)
