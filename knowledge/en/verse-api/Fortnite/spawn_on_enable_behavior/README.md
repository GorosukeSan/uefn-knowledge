# spawn_on_enable_behavior

> Summary: Whether a spawner should spawn as soon as it is enabled. [roly_poly_spawner_device](../roly_poly_spawner_device/README.md) uses it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## How to use it
Set it on `SpawnOnEnabled`. Here, enabling the spawner does not bring out a new Roly Poly while the last one is still around.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }

OpenRanch(Spawner:roly_poly_spawner_device):void =
    set Spawner.SpawnOnEnabled = spawn_on_enable_behavior.IfNone
    Spawner.Enable()
```

## Declaration
```verse
# Enum for determining if a spawner should spawn when it becomes enabled
spawn_on_enable_behavior<public> := enum<open>:
    Always
    Never
    IfNone
```

## Values
| Value | Meaning |
| --- | --- |
| `Always` | Spawn every time it is enabled |
| `Never` | Do not spawn just because it is enabled |
| `IfNone` | Spawn only when none is active |

## Related
- [roly_poly_spawner_device](../roly_poly_spawner_device/README.md)
