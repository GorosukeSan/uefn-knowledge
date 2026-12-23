# vfx_spawner_device

> Summary: Used to place visual effects around your island. You can use these effects to enhance the overall theme and experience of your game.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `EffectEnabledEvent` | `EffectEnabledEvent<public>:listenable(tuple()) = external {}` | Signaled when the effect is enabled. |
| `EffectDisabledEvent` | `EffectDisabledEvent<public>:listenable(tuple()) = external {}` | Signaled when the effect is disabled. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Restart](Restart.md) | Restarts the VFX. Triggers the VFX if it's Burst VFX. |

## Behavior in the editor
<!-- CHK:BEGIN -->
