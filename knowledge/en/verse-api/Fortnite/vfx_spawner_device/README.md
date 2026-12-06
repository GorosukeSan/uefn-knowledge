# vfx_spawner_device

> Summary: Used to place visual effects around your island. You can use these effects to enhance the overall theme and experience of your game.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to place visual effects around your island. You can use these effects to enhance the overall theme and experience of your game.
vfx_spawner_device<native><public> := class<concrete><final>(creative_device_base):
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
