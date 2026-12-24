# movement_modulator_device

> Summary: Speeds up the player or vehicle that steps on it for a while, or launches them forward and up.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to change movement for a short time, such as a dash floor, a jump pad or a speed potion. From Verse you can also apply the effect to a player who has not stepped on it.

The speed effect ends after a set number of seconds (3 by default). To keep players fast for as long as they are inside an area, change the run speed itself as in the [speed zone](../../../uefn/06_Samples/SpeedZone.md) sample. To change jump height or stamina as well, use the [movement components](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md).

## How to use it
There are two ways to apply an effect.

- `Activate(Agent)` applies the device's `Speed` and `Impulse` as they are. Use it for the same effect as stepping on the device.
- `ApplyMovementSpeed(Agent, …)` applies only the speed you pass in. Use it to decide the strength and duration on the spot.

In this example a potion speeds a player up for five seconds, and stepping on a trap ends it at once.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

speed_potion_device := class(creative_device):

    @editable
    PotionButton:button_device = button_device{}

    @editable
    Trap:trigger_device = trigger_device{}

    @editable
    Modulator:movement_modulator_device = movement_modulator_device{}

    # Multiplies the default speed
    @editable
    Multiplier:float = 1.5

    @editable
    EffectSeconds:float = 5.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            PotionButton.InteractedWithEvent.Subscribe(OnDrink)
            Trap.TriggeredEvent.Subscribe(OnTrapped)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnDrink(Agent:agent):void =
        Boost := movement_modulator_speed{SpeedMultiplier := Multiplier, Duration := EffectSeconds}
        Modulator.ApplyMovementSpeed(Agent, Boost)

    OnTrapped(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Modulator.ClearMovementSpeed(Agent)
```

`ClearMovementSpeed` removes only the speed effect. It does not stop a player who is already being launched. `DeactivateForAll` removes the effect from everyone.

### Launch direction and strength
Set `Impulse` to a [movement_modulator_impulse](../movement_modulator_impulse/README.md) and `Activate` launches the player. Only the forward and up components apply, so you cannot launch sideways. `ShouldUseInstigatorForward` chooses whether forward means the device's or the player's. The [jump pad](../../../uefn/06_Samples/JumpPad.md) sample reuses one device with different strengths.

## Behavior and notes
- `ResetDelay` is the number of seconds before the device can be activated again. A negative value makes it work only once. The default is `0.0`, so many players can use it in a row.
- In v44.00, `Activate` while disabled did not send `ActivationEvent`. After enabling the device, each call sent it once.
- `Speed` set to `false` applies no speed effect, and an empty `Impulse` applies no launch. Leave the one you do not need empty.
- Changing `SpeedMultiplier` does not affect a player who is already under the effect. Apply it again.
- `DoesBaseCollide` only matters while the base is visible.

## Declaration
```verse
# Used to temporarily modify the speed of `agent`s and vehicles.
movement_modulator_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is activated by an `agent`.
    # Sends the `agent` that activated this device.
    ActivationEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates this device's movement effect on `Agent`.
    Activate<public>(Agent:agent):void = external {}

    # Removes the movement effect from `Agent`.
    Deactivate<public>(Agent:agent)<transacts>:void = external {}

    # Removes the movement effect from all Agents.
    DeactivateForAll<public>()<transacts>:void = external {}

    # The speed multiplier and duration effect that is applied to the agent or piloted vehicle when the device is stepped on.
    # If false, no speed effect is applied.
    var Speed<public>:?movement_modulator_speed = external {}

    # The impulse effect that is applied to an agent who steps on the device.
    # If a value is not specified, no impulse is applied.
    var Impulse<public>:?movement_modulator_impulse = external {}

    # The time, in seconds, after the device is activated before it can be activated again.
    # A negative value means that the device never resets.
    var ResetDelay<public>:float = external {}

    # Determines if players who step on the device`s base can activate the device.
    var ShouldAffectPlayers<public>:logic = external {}

    # Determines if non-player agents who step on the device`s base can activate the device.
    var ShouldAffectNPCs<public>:logic = external {}

    # Determines if the base is visible.
    var ShouldShowBase<public>:logic = external {}

    # Determines if the VFX are visible.
    var ShouldPlayBaseVisualEffects<public>:logic = external {}

    # Determines if the device`s base has collision. Only affects collision if visible.
    var DoesBaseCollide<public>:logic = external {}

    # Determines if audio and visual effects are applied to agents when the device is activated.
    var ShouldPlayActivateEffects<public>:logic = external {}

    # Changes the color of the device`s base. A color with a `NaN`, `Inf` or `-Inf` channel is ignored.
    var BaseColor<public>:color = external {}

    # Clears movement speed effects from the provided `Agent` applied by this device.
    # This does not affect velocity or impulses.
    ClearMovementSpeed<public>(Agent:agent):void = external {}

    # Applies the provided `SpeedEffect` to the `Agent`.
    ApplyMovementSpeed<public>(Agent:agent, MovementSpeed:movement_modulator_speed):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ActivationEvent` | `listenable(agent)` | Arrives when the device is activated. Sends the player who activated it. |
| `Speed` | `?movement_modulator_speed` | The speed effect applied on activation. `false` applies none. |
| `Impulse` | `?movement_modulator_impulse` | The impulse applied on activation. Empty applies none. |
| `ResetDelay` | `float` | Seconds before the next activation. Negative means it never resets. |
| `ShouldAffectPlayers` | `logic` | Whether players activate it by stepping on it. |
| `ShouldAffectNPCs` | `logic` | Whether NPCs activate it by stepping on it. |
| `ShouldShowBase` | `logic` | Whether the base is visible. |
| `DoesBaseCollide` | `logic` | Whether the base has collision (only while visible). |
| `BaseColor` | `color` | The color of the base. Colors containing `NaN` or `Inf` are ignored. |
| `ShouldPlayBaseVisualEffects` | `logic` | Whether the base VFX are visible. |
| `ShouldPlayActivateEffects` | `logic` | Whether audio and visual effects are applied on activation. |

## Functions
| Function | Description |
| --- | --- |
| `Activate` | Applies the device's effect to a player. |
| `Deactivate` | Removes the effect from a player. |
| `DeactivateForAll` | Removes the effect from everyone. |
| `ApplyMovementSpeed` | Applies the given speed effect to a player. |
| `ClearMovementSpeed` | Removes only the speed effect from a player. |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |

## Related
- [Jump pad](../../../uefn/06_Samples/JumpPad.md)
- [Speed zone](../../../uefn/06_Samples/SpeedZone.md)
