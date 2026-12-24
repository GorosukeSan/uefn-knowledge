# prop_spawner_base_device

> Summary: Base class for devices that spawn a prop object.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Base class for devices that spawn a prop object.
prop_spawner_base_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Spawns the prop associated with this device.
    SpawnObject<public>():void = external {}

    # Destroys all props spawned from this device.
    DestroyAllSpawnedObjects<public>():void = external {}
```

## Functions
| Function | Description (digest) |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `SpawnObject` | Spawns the prop associated with this device. |
| `DestroyAllSpawnedObjects` | Destroys all props spawned from this device. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
