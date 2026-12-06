# physics_tree_device

> Summary: Physics tree that can be chopped down, and damage players, vehicles, creatures, and structures.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Physics tree that can be chopped down, and damage players, vehicles, creatures, and structures.
physics_tree_device<public> := class<concrete><final>(physics_object_base_device):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `TreeSpawnedEvent` | `TreeSpawnedEvent<public>:listenable(tuple()) = external {}` | Signaled when a tree is spawned. |
| `LogDestroyedEvent` | `LogDestroyedEvent<public>:listenable(tuple()) = external {}` | Signaled when the log created by a tree is destroyed. |
| `StumpDestroyedEvent` | `StumpDestroyedEvent<public>:listenable(tuple()) = external {}` | Signaled when the stump created by a tree is destroyed. |
| `TreeKnockedDownEvent` | `TreeKnockedDownEvent<public>:listenable(tuple()) = external {}` | Signaled when a tree has taken enough damage to be knocked down. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [ReleaseLog](ReleaseLog.md) | Releases the log from the tree, if there is one. |
| [DestroyLog](DestroyLog.md) | Destroys the current log. |
| [DestroyStump](DestroyStump.md) | Destroys the current stump. |
