# wilds_plant_device

> Summary: Used to create plants with explosive pods that players can detonate and launch.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to create plants with explosive pods that players can detonate and launch.
wilds_plant_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `GrowEvent` | `GrowEvent<public>:listenable(tuple()) = external {}` | Triggers whenever the plant grows. |
| `ExplodeEvent` | `ExplodeEvent<public>:listenable(?agent) = external {}` | Triggers whenever the plant or launched projectile explodes. * Sends the `agent` that initially launched the projectile or triggered an immediate explosion. * S |
| `LaunchEvent` | `LaunchEvent<public>:listenable(?agent) = external {}` | Triggers whenever the plant launches a projectile. * Sends the `agent` that triggered this event. * Sends `false` if no `agent` is found. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables the device to allow interaction and let it grow. |
| [Disable](Disable.md) | Disables the device to prevent interaction and growth. |
| [Grow](Grow.md) | Grows the plant if the device is enabled. If *Infinite Regrowths* is `false`, this is limited by *Maximum Regrowths*. |
| [Explode](Explode.md) | Detonates the plant if the device is enabled. |
| [SetInfiniteRegrowths](SetInfiniteRegrowths.md) | Sets whether the plant can always regrow after launching a projectile or being destroyed. |
| [SetMaximumRegrowths](SetMaximumRegrowths.md) | Sets how many times the plant can regrow after launching a projectile or being destroyed. * This applies across the devi |
