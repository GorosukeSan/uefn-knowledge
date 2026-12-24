# movement_modulator_speed

> Summary: Sets how many times faster a player or vehicle moves, and for how many seconds. Used with `movement_modulator_device`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
There are two ways to give a speed to a [movement_modulator_device](../movement_modulator_device/README.md), and both use this type.

| What you want | How to pass it |
| --- | --- |
| Change the strength of a pad for everyone who steps on it | Set `Speed` on the device to `option{…}` |
| Apply a strength chosen on the spot to one player | Pass it to `ApplyMovementSpeed(Agent, …)` |

`SpeedMultiplier` multiplies the default speed. `1.0` changes nothing, larger is faster and smaller is slower, so you can make a swamp as well as a dash pad.

## How to use it
This dash pad is 1.5x for the first two minutes and 2x for the finale.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

dash_floor_device := class(creative_device):

    @editable
    Modulator:movement_modulator_device = movement_modulator_device{}

    # Seconds until the finale
    @editable
    SecondsUntilFinale:float = 120.0

    @editable
    NormalMultiplier:float = 1.5

    @editable
    FinaleMultiplier:float = 2.0

    @editable
    EffectSeconds:float = 3.0

    OnBegin<override>()<suspends>:void =
        SetFloorSpeed(NormalMultiplier)
        Sleep(SecondsUntilFinale)
        SetFloorSpeed(FinaleMultiplier)

    SetFloorSpeed(Multiplier:float):void =
        NewSpeed := movement_modulator_speed:
            SpeedMultiplier := Multiplier
            Duration := EffectSeconds
        set Modulator.Speed = option{NewSpeed}
```

Replacing the value does not change the speed of players who already have the effect. They get the new value the next time they step on the pad. In this example the effect lasts three seconds at most, so there is no need to apply it again.

For applying it to one player, see the potion sample on [movement_modulator_device](../movement_modulator_device/README.md).

## Behavior and notes
- In the Details panel, *Speed* is 1.5 and *Effect Duration* is 3 seconds by default.
- `Speed` on the device is a `?movement_modulator_speed`. Read the current value with `if (Current := Modulator.Speed?)`, and set it to `false` to remove the speed effect.
- To end the effect early, call `ClearMovementSpeed(Agent)` on the device.

## Declaration
```verse
# Used by `movement_modulator_device.Speed` to set the speed multiplier and duration of the speed effect.
movement_modulator_speed<public> := class:
    # The `SpeedMultiplier` value that is applied to the default speed of the affected agent on activation.
    # An agent under the effects of the device will not have the new value applied, if this changes.
    var SpeedMultiplier<public>:float = external {}

    # The time, in seconds, the speed effect lasts on the agent.
    var Duration<public>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `SpeedMultiplier` | `var float` | Multiplies the default speed. |
| `Duration` | `var float` | How many seconds the effect lasts. |

## Related
- [movement_modulator_device](../movement_modulator_device/README.md)
- [Speed zone](../../../uefn/06_Samples/SpeedZone.md)
