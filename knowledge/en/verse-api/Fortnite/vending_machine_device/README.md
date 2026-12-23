# vending_machine_device

> Summary: Holds and spawns items, with an optional cost for each item. Can hold up to three items, and `agent`s can cycle between these by hitting the machine with their pickaxe.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Holds and spawns items, with an optional cost for each item. Can hold up to three items, and `agent`s can cycle between these by hitting the machine with their pickaxe.
vending_machine_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an item is spawned from this device.
    # Sends the `agent` that used this device.
    ItemSpawnedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Cycles the screen to show the next item.
    CycleToNextItem<public>():void = external {}

    # Spawns an item.
    SpawnItem<public>():void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ItemSpawnedEvent` | `ItemSpawnedEvent<public>:listenable(agent) = external {}` | Signaled when an item is spawned from this device. Sends the `agent` that used this device. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [CycleToNextItem](CycleToNextItem.md) | Cycles the screen to show the next item. |
| [SpawnItem](SpawnItem.md) | Spawns an item. |

## Behavior in the editor
<!-- CHK:BEGIN -->
