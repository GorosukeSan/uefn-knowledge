# physics_boulder_device

> Summary: Physics boulder that can be dislodged and damage `agent`s, vehicles, creatures, and structures.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Physics boulder that can be dislodged and damage `agent`s, vehicles, creatures, and structures.
physics_boulder_device<public> := class<concrete><final>(physics_object_base_device):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BalancedBoulderSpawnedEvent` | `BalancedBoulderSpawnedEvent<public>:listenable(tuple()) = external {}` | Signaled when the balanced boulder is spawned on the base. |
| `BalancedBoulderDestroyedEvent` | `BalancedBoulderDestroyedEvent<public>:listenable(tuple()) = external {}` | Signaled when the balanced boulder is destroyed. |
| `BaseDestroyedEvent` | `BaseDestroyedEvent<public>:listenable(tuple()) = external {}` | Signaled when the base of the boulder is destroyed. |
| `RollingBoulderDestroyedEvent` | `RollingBoulderDestroyedEvent<public>:listenable(tuple()) = external {}` | Signaled when the rolling boulder is destroyed. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [DestroyBase](DestroyBase.md) | Destroys the boulder's base. |
| [ReleaseRollingBoulder](ReleaseRollingBoulder.md) | Releases the boulder sitting on the base, if there is one. |
| [DestroyRollingBoulder](DestroyRollingBoulder.md) | Destroys the current rolling boulder. |
