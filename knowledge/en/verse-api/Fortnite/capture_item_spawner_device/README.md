# capture_item_spawner_device

> Summary: Spawns and tracks a single item as a game objective (e.g. flag).
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawns and tracks a single item as a game objective (e.g. flag).
capture_item_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when spawned item is captured.
    # Sends the `agent` that captured the item.
    ItemCapturedEvent<public>:listenable(agent) = external {}

    # Signaled when spawned item is picked up.
    # Sends the `agent` that picked up the item.
    ItemPickedUpEvent<public>:listenable(agent) = external {}

    # Signaled when spawned item is dropped.
    # Sends the `agent` that dropped the item.
    ItemDroppedEvent<public>:listenable(agent) = external {}

    # Signaled when spawned item is returned.
    # Sends the `agent` that returned the item.
    ItemReturnedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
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

## Behavior in the editor
<!-- CHK:BEGIN -->
