# vending_machine_device

> Summary: Holds and spawns items, with an optional cost for each item. Can hold up to three items, and `agent`s can cycle between these by hitting the machine with their pickaxe.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Holds and spawns items, with an optional cost for each item. Can hold up to three items, and `agent`s can cycle between these by hitting the machine with their pickaxe.
vending_machine_device<public> := class<concrete><final>(creative_device_base):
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
