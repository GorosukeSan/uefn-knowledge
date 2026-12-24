# vfx_spawner_device

> Summary: Places one of the prepared visual effects on the island and lets Verse play or stop it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for effects at a fixed place, such as goal fireworks, an explosion or a campfire that keeps burning. This device picks from prepared effects. To design the look yourself, use [vfx_creator_device](../vfx_creator_device/README.md). For effects that follow a player, see [character VFX](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md).

## How to use it
One-shot (Burst) effects and continuous effects use different functions.

- One-shot: call `Restart` each time you want it.
- Continuous: call `Enable` to show it and `Disable` to stop it. The device is enabled from the start by default, so to show the effect later, call `Disable` at the beginning.

This example plays one-shot effects one after another when someone reaches the goal. *Effect Type* is *Continuous* by default, so change it to *Burst* in the editor and pick an effect such as an explosion in *Burst Visual Effect*. Fireworks are continuous effects and cannot be chosen for *Burst*.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

goal_effect_device := class(creative_device):

    @editable
    Goal:trigger_device = trigger_device{}

    # In playing order
    @editable
    BurstEffects:[]vfx_spawner_device = array{}

    @editable
    IntervalSeconds:float = 0.4

    OnBegin<override>()<suspends>:void =
        loop:
            Goal.TriggeredEvent.Await()
            for (BurstEffect : BurstEffects):
                BurstEffect.Restart()
                Sleep(IntervalSeconds)
```

The `Sleep` inside the `for` staggers them in the order of the array. Remove it to play them all at once.

`EffectEnabledEvent` and `EffectDisabledEvent` arrive when the effect is enabled or disabled. Use them to match sound or light even when the change came from bindings between devices.

## Declaration
```verse
# Used to place visual effects around your island. You can use these effects to enhance the overall theme and experience of your game.
vfx_spawner_device<native><public> := class<concrete><final>(creative_device_base):
    # Signaled when the effect is enabled.
    EffectEnabledEvent<public>:listenable(tuple()) = external {}

    # Signaled when the effect is disabled.
    EffectDisabledEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Restarts the VFX. Triggers the VFX if it's Burst VFX.
    Restart<native><public>():void
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `EffectEnabledEvent` | `listenable(tuple())` | Arrives when the effect is enabled. |
| `EffectDisabledEvent` | `listenable(tuple())` | Arrives when the effect is disabled. |

## Functions
| Function | Description |
| --- | --- |
| `Restart` | Restarts the effect. This is how you play a Burst effect. |
| `Enable` | Enables the effect. |
| `Disable` | Disables the effect. |

## Related
- [Niagara and character VFX](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)
