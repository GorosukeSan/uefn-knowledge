# chair_device

> Summary: Creates a chair where `Agent`s can sit.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Creates a chair where `Agent`s can sit.
chair_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SeatedEvent` | `SeatedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` sits on the Chair. Sends the sitting `agent`. |
| `ExitedEvent` | `ExitedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` stops sitting on the Chair. Sends the standing `Agent`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables the Chair. An enabled Chair can be interacted with and occupied by any `agent` that meets the requirements. |
| [Disable](Disable.md) | Disables the Chair. A disabled Chair cannot be interacted with and any `agent` currently occupying the Chair will be eje |
| [EnableExit](EnableExit.md) | Allows any seated `agent` to leave the chair manually. |
| [DisableExit](DisableExit.md) | Prevents any seated `agent` from leaving the Chair manually. While Exit is disabled, call Eject to force them out. |
| [Seat](Seat.md) | Makes `Agent` sit on this chair if they meet the requirements. |
| [Eject](Eject.md) | Ejects any `agent` currently in the chair. |
| [IsSeated](IsSeated.md) | Succeeds if `Agent` is currently in the chair . |
| [IsOccupied](IsOccupied.md) | Succeeds if the chair is currently occupied. |
| [GetSeatedAgent](GetSeatedAgent.md) | Returns the `agent` currently occupying the chair. |
