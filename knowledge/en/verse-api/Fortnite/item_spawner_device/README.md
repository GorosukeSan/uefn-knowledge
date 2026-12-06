# item_spawner_device

> Summary: Used to configuration and spawn items that players can pick up and use.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to configuration and spawn items that players can pick up and use.
item_spawner_device<public> := class<concrete><final>(base_item_spawner_device):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [CycleToNextItem](CycleToNextItem.md) | Cycles device to next configured item. |
| [SpawnItem](SpawnItem.md) | Spawns the current item. |
| [SetEnableRespawnTimer](SetEnableRespawnTimer.md) | Sets device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`) |
| [GetEnableRespawnTimer](GetEnableRespawnTimer.md) | Returns device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`) |
| [SetTimeBetweenSpawns](SetTimeBetweenSpawns.md) | Sets the *Time Between Spawns* (in seconds) after an item is collected before the next is spawned, if this device has *R |
| [GetTimeBetweenSpawns](GetTimeBetweenSpawns.md) | Returns the *Time Between Spawns* (in seconds) after an item is collected before the next is spawned, if this device has |
