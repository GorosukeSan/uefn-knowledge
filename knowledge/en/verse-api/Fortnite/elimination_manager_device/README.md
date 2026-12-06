# elimination_manager_device

> Summary: Used to spawn items when an `agent` or specified target is eliminated.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to spawn items when an `agent` or specified target is eliminated.
elimination_manager_device<public> := class<concrete><final>(base_item_spawner_device):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `EliminatedEvent` | `EliminatedEvent<public>:listenable(agent) = external {}` | Signaled when a qualifying elimination occurs. Sends the eliminated `agent`. |
| `EliminationEvent` | `EliminationEvent<public>:listenable(?agent) = external {}` | Signaled when a qualifying elimination occurs. Sends the eliminator `agent`. If the eliminator is a non-agent then `false` is returned. |
