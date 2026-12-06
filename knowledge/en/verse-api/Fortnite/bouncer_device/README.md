# bouncer_device

> Summary: Used to create a bouncer that can launch players, vehicles, and more into the air with optional effects.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to create a bouncer that can launch players, vehicles, and more into the air with optional effects.
bouncer_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BouncedEvent` | `BouncedEvent<public>:listenable(?agent) = external {}` | Signaled when the condition in the *On Bounced Trigger* option is met and someone or something is launched. * Sends the `agent` that bounced. If a vehicle bounc |
| `HealStartEvent` | `HealStartEvent<public>:listenable(agent) = external {}` | Signaled when the heal effect starts for an `agent`. |
| `HealStopEvent` | `HealStopEvent<public>:listenable(agent) = external {}` | Signaled when the heal effect stops for an `agent`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables bouncing on this device, as well as any visual and audio effects. |
| [Disable](Disable.md) | Disables bouncing on this device, as well as any visual and audio effects. |
