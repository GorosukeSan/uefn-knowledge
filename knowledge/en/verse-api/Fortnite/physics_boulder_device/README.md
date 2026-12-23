# physics_boulder_device

> Summary: Physics boulder that can be dislodged and damage `agent`s, vehicles, creatures, and structures.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Physics boulder that can be dislodged and damage `agent`s, vehicles, creatures, and structures.
physics_boulder_device<public> := class<concrete><final>(physics_object_base_device):
    # Signaled when the balanced boulder is spawned on the base.
    BalancedBoulderSpawnedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the balanced boulder is destroyed.
    BalancedBoulderDestroyedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the base of the boulder is destroyed.
    BaseDestroyedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the rolling boulder is destroyed.
    RollingBoulderDestroyedEvent<public>:listenable(tuple()) = external {}

    # Destroys the boulder's base.
    DestroyBase<public>():void = external {}

    # Releases the boulder sitting on the base, if there is one.
    ReleaseRollingBoulder<public>():void = external {}

    # Destroys the current rolling boulder.
    DestroyRollingBoulder<public>():void = external {}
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

## Behavior in the editor
<!-- CHK:BEGIN -->
