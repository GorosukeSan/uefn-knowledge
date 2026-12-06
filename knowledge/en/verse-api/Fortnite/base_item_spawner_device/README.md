# base_item_spawner_device

> Summary: Base class for devices that spawn items.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Base class for devices that spawn items.
base_item_spawner_device<public> := class<abstract><epic_internal>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ItemPickedUpEvent` | `ItemPickedUpEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` picks up the spawned item. Sends the `agent` that picked up the item. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
