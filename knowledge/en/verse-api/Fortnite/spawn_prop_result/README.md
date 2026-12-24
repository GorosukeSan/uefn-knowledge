# spawn_prop_result

> Summary: Whether [SpawnProp](../Devices/SpawnProp.md) worked, and why if it did not.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## How to use it
It is the second value in what `SpawnProp` returns. This removes the oldest prop and tries again only when the limit is reached.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/SpatialMath }

prop_pool := class:
    Asset:creative_prop_asset
    var Props:[]creative_prop = array{}

    Spawn(Position:vector3, Rotation:rotation):void =
        Result := SpawnProp(Asset, Position, Rotation)
        if (Prop := Result(0)?):
            set Props += array{Prop}
        else if:
            Result(1) = spawn_prop_result.TooManyProps
            Oldest := Props[0]
            Rest := Props.RemoveElement[0]
        then:
            Oldest.Dispose()
            set Props = Rest
            Spawn(Position, Rotation)
```

The limits are 100 props from one device and 200 on the whole island. `Dispose()` the ones you have finished with to make room.

## Behavior and notes
A position far away from the island still returned `Ok` (v44.00). To be sure the prop is visible, check the position you pass.

## Declaration
```verse
# Results for `SpawnProp`.
spawn_prop_result<native><public> := enum:
    # Success.
    Ok
    # An unknown error occurred. If this happens frequently, contact Epic support.
    UnknownError
    # The spawn point contains NaN or Inf.
    InvalidSpawnPoint
    # The spawn point is outside the island's boundaries.
    SpawnPointOutOfBounds
    # The asset is not a valid `creative_prop`.
    InvalidAsset
    # More props have been spawned than are permitted by the island's rules (currently 100 per script device and 200 total per island).
    TooManyProps
```

## Values
| Value | Meaning |
| --- | --- |
| `Ok` | It was spawned |
| `TooManyProps` | The limit has been reached |
| `SpawnPointOutOfBounds` | Outside the island |
| `InvalidSpawnPoint` | The position contains `NaN` or `Inf` |
| `InvalidAsset` | The asset is not a valid prop |
| `UnknownError` | An unknown error |

## Related
- [creative_prop](../creative_prop/README.md)
- [Devices.SpawnProp](../Devices/SpawnProp.md)
