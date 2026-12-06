# capture_item_spawner_device

> Summary: Spawns and tracks a single item as a game objective (e.g. flag).
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Spawns and tracks a single item as a game objective (e.g. flag).
capture_item_spawner_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ItemCapturedEvent` | `ItemCapturedEvent<public>:listenable(agent) = external {}` | Signaled when spawned item is captured. Sends the `agent` that captured the item. |
| `ItemPickedUpEvent` | `ItemPickedUpEvent<public>:listenable(agent) = external {}` | Signaled when spawned item is picked up. Sends the `agent` that picked up the item. |
| `ItemDroppedEvent` | `ItemDroppedEvent<public>:listenable(agent) = external {}` | Signaled when spawned item is dropped. Sends the `agent` that dropped the item. |
| `ItemReturnedEvent` | `ItemReturnedEvent<public>:listenable(agent) = external {}` | Signaled when spawned item is returned. Sends the `agent` that returned the item. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
