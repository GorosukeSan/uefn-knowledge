# prop_spawner_base_device

> Summary: Base class for devices that spawn a prop object.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Base class for devices that spawn a prop object.
prop_spawner_base_device<public> := class<abstract><epic_internal>(creative_device_base):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [SpawnObject](SpawnObject.md) | Spawns the prop associated with this device. |
| [DestroyAllSpawnedObjects](DestroyAllSpawnedObjects.md) | Destroys all props spawned from this device. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
