# ai_patrol_path_device

> Summary: Used to create patrolling behavior for guards spawned with the `guard_spawner_device`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to create patrolling behavior for guards spawned with the `guard_spawner_device`.
ai_patrol_path_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `NodeReachedEvent` | `NodeReachedEvent<public>:listenable(agent) = external {}` | Signaled when a guard reaches this device. |
| `NextNodeUnreachableEvent` | `NextNodeUnreachableEvent<public>:listenable(agent) = external {}` | Signaled when a guard cannot reach the next `ai_patrol_path_device`. |
| `PatrolPathStartedEvent` | `PatrolPathStartedEvent<public>:listenable(agent) = external {}` | Signaled when a guard starts moving on the patrol path. |
| `PatrolPathStoppedEvent` | `PatrolPathStoppedEvent<public>:listenable(agent) = external {}` | Signaled when a guard stops moving on the patrol path. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Assign](Assign.md) | Assign an AI to this patrol path. |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [GoToNextPatrolGroup](GoToNextPatrolGroup.md) | Commands patroller to follow the *Next Patrol Path Group* instead of the default *Patrol Path Group*. |
