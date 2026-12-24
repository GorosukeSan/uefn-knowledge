# movement_modulator_impulse

> Summary: Sets how hard a player is launched forward and up. Put it in `Impulse` of a `movement_modulator_device`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
It decides in which direction and how hard a [movement_modulator_device](../movement_modulator_device/README.md) launches someone when it activates. `Impulse` on the device is a `?movement_modulator_impulse`, so wrap the value in `option{…}` to launch, or set `false` for no launch.

`ShouldUseInstigatorForward` chooses what forward means.

| Value | Forward is | Good for |
| --- | --- | --- |
| `true` | Where the launched player is facing | Dashes, springboards |
| `false` | Where the device is facing | Cannons, launchers to a fixed place, knockback |

## How to use it
This cannon launches everyone inside an area in the direction of the device, three seconds after a button is pressed.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

group_cannon_device := class(creative_device):

    @editable
    FireButton:button_device = button_device{}

    # Launches everyone inside this zone
    @editable
    LoadZone:mutator_zone_device = mutator_zone_device{}

    # Place it facing where players should go
    @editable
    Modulator:movement_modulator_device = movement_modulator_device{}

    @editable
    ForwardPower:float = 3000.0

    @editable
    UpPower:float = 1500.0

    @editable
    FuseSeconds:float = 3.0

    OnBegin<override>()<suspends>:void =
        # Allow launches in a row and turn the speed effect off
        set Modulator.ResetDelay = 0.0
        set Modulator.Speed = false
        Push := movement_modulator_impulse:
            Impulse := vector3{Forward := ForwardPower, Up := UpPower}
            ShouldUseInstigatorForward := false
            ShouldApplyUpwardImpulseToProps := false
        set Modulator.Impulse = option{Push}
        loop:
            FireButton.InteractedWithEvent.Await()
            Sleep(FuseSeconds)
            for (Agent : LoadZone.GetAgentsInVolume()):
                Modulator.Activate(Agent)
```

The players to launch are looked up at the moment of firing, not when the button is pressed. Anyone who left the area during the three seconds stays put, and anyone who entered it is launched. The `loop` takes one press at a time, so pressing again during the wait does not fire twice.

Turn the device toward where you want players to go, and place it where nobody steps on it. Stepping on it launches with the same force.

To launch players where they are facing, with a different strength per pad, see the [jump pad](../../../uefn/06_Samples/JumpPad.md) sample.

## Behavior and notes
- Only `Forward` and `Up` of `Impulse` apply. A value in `Left` does not launch sideways. To do that, set `ShouldUseInstigatorForward` to `false` and turn the device instead.
- As a guide to strength, an `Up` of 1500 reached about 4 m (v44.10). In the Details panel, *Forward Impulse* is 2000 and *Upward Impulse* is 600 by default.
- *Apply Impulse* in the Details panel is off by default. Until you set `Impulse` from Verse or turn this on, the device only applies its speed effect.
- The matching setting for `ShouldUseInstigatorForward` in the Details panel is *Apply Remote Impulse Relative to Player Direction*, which is on by default. Its description says it chooses the direction when the device is activated remotely, as with `Activate`, rather than by stepping on it.

## Declaration
```verse
# Used by `movement_modulator_device.Impulse` to set the impulse effect.
movement_modulator_impulse<public> := class:
    # An impulse applied relative to the forward of the device or agent, as defined by `ShouldUseInstigatorForward`. Only forward and up are applied.
    var Impulse<public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # Determines if the `Impulse.Up` applies to physical creative_props.
    var ShouldApplyUpwardImpulseToProps<public>:logic = external {}

    # If true, `Impulse` is applied relative to the instigator`s forward.
    # If false, `Impulse` is applied relative to the device`s forward.
    var ShouldUseInstigatorForward<public>:logic = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Impulse` | `var vector3` | The launch force. Only `Forward` and `Up` apply. This is the `vector3` from `/Verse.org/SpatialMath`. |
| `ShouldUseInstigatorForward` | `var logic` | `true` uses the direction of the launched player as forward, `false` that of the device. |
| `ShouldApplyUpwardImpulseToProps` | `var logic` | Whether the upward force also applies to `creative_prop` objects moved by physics. |

## Related
- [movement_modulator_device](../movement_modulator_device/README.md)
- [Jump pad](../../../uefn/06_Samples/JumpPad.md)
- [Movement components and knockback](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
