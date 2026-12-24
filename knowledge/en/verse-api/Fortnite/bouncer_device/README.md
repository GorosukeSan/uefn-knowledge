# bouncer_device

> Summary: Launches players and vehicles that touch it into the air, and tells your code who bounced.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for trampolines and jump pads. Several devices move people and vehicles, so choose by how you want them to move.

| Movement | Device |
| --- | --- |
| Launch on touch, and know who bounced | `bouncer_device` |
| Push upward when your code activates it | [air_vent_device](../air_vent_device/README.md) |
| Accelerate through a hoop and apply nitro | [nitro_hoop_device](../nitro_hoop_device/README.md) |
| Slide along a line | [grind_rail_device](../grind_rail_device/README.md) |
| Move to a distant place | [teleporter_device](../teleporter_device/README.md) |

## How to use it
Bouncing alone needs only placement and settings. You need Verse to turn a bounce into score or a reward. This example rewards anyone who bounces 10 times.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

bounce_challenge_device := class(creative_device):

    @editable
    Bouncer:bouncer_device = bouncer_device{}

    @editable
    RewardGranter:item_granter_device = item_granter_device{}

    @editable
    GoalCount:int = 10

    var BounceCounts:[agent]int = map{}

    OnBegin<override>()<suspends>:void =
        loop:
            MaybeAgent := Bouncer.BouncedEvent.Await()
            # Things without a person, such as an empty vehicle, are not counted
            if (Agent := MaybeAgent?):
                CountBounce(Agent)

    CountBounce(Agent:agent):void =
        Count := (BounceCounts[Agent] or 0) + 1
        if (set BounceCounts[Agent] = Count) {}
        # Only the 10th bounce grants, so later bounces do not repeat it
        if (Count = GoalCount):
            RewardGranter.GrantItem(Agent)
```

`BouncedEvent` sends `?agent`. It holds the driver for a vehicle and the shooter for a projectile, and it is empty for things like a vehicle with no driver. Unwrap it with `MaybeAgent?` before giving anything to a person.

The count is kept per person because the event only says that someone bounced. A single `int` would count everyone together.

### When the bouncer also heals
On a bouncer whose *Heals Player* setting adds a heal effect, `HealStartEvent` arrives when the effect starts and `HealStopEvent` when it ends. Use the pair to show and hide a "healing" message.

## Behavior and notes
- `BouncedEvent` arrives only when the *On Bounced Trigger* condition is met. The default is *Players Only*. Choose *All Bounced* to receive vehicles and objects as well.
- `Disable` stops the visual and audio effects as well as the bouncing.

## Declaration
```verse
# Used to create a bouncer that can launch players, vehicles, and more into the air with optional effects.
bouncer_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the condition in the *On Bounced Trigger* option is met and someone or something is launched.
    #  * Sends the `agent` that bounced. If a vehicle bounced, sends the driver. If a projectile bounced, sends its instigator.
    #  * Sends `false` if something else bounced, including a vehicle with no driver
    BouncedEvent<public>:listenable(?agent) = external {}

    # Signaled when the heal effect starts for an `agent`.
    HealStartEvent<public>:listenable(agent) = external {}

    # Signaled when the heal effect stops for an `agent`.
    HealStopEvent<public>:listenable(agent) = external {}

    # Enables bouncing on this device, as well as any visual and audio effects.
    Enable<public>():void = external {}

    # Disables bouncing on this device, as well as any visual and audio effects.
    Disable<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `BouncedEvent` | `listenable(?agent)` | Arrives when something is launched under the configured condition. Sends the person, or `false` when there is none. |
| `HealStartEvent` | `listenable(agent)` | Sends the `agent` whose heal effect started. |
| `HealStopEvent` | `listenable(agent)` | Sends the `agent` whose heal effect stopped. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables bouncing and its visual and audio effects. |
| `Disable` | Disables bouncing and its visual and audio effects. |
