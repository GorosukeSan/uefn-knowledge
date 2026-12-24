# pinball_flipper_device

> Summary: A rotating paddle that launches people who touch it. It can also deal damage and award points.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
By default, anyone touching its front face activates it: the paddle rotates counterclockwise and knocks them away and slightly upward. For a round obstacle that just bounces people off, use [pinball_bumper_device](../pinball_bumper_device/README.md).

## How to use it
Here a button elsewhere moves the flipper and launches a teammate standing on it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

remote_flipper_device := class(creative_device):

    @editable
    LaunchButton:button_device = button_device{}

    @editable
    Flipper:pinball_flipper_device = pinball_flipper_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{LaunchButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        Flipper.Activate(Agent)
```

By default the paddle also moves on contact and on damage. For this button-only example, set *Trigger on Proximity* and *Trigger on Damage* to *No*. Otherwise the teammate standing on it sets it off.

Pass the person responsible to `Activate(Agent)`. `ActivatedEvent` also sends the person who activated it, so with this button it is the one who pressed, not the one who was launched. To find who was launched, overlap a [volume_device](../volume_device/README.md) on the paddle.

## Declaration
```verse
# Used to move, damage, and give scores to players that interact with it. By default, it is activated by any player touching its front face, which rotates it counterclockwise and knocks those players away from it and slightly upward.
pinball_flipper_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is activated by an `agent`.
    # Sends the `agent` that activated this device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Causes `Agent` to activate this device.
    Activate<public>(Agent:agent):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ActivatedEvent` | `listenable(agent)` | Sends the `agent` who activated it. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Activate` | Makes the person activate the flipper. |
