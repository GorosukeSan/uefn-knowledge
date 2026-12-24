# Assets (module)

> Summary: A module with the function that plays a particle effect anywhere you like.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Assets`

## How to use it
This plays a glow where a chest was opened and stops it after three seconds.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Assets }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

GlowFor(Effect:particle_system, Position:vector3, Seconds:float)<suspends>:void =
    Playing := SpawnParticleSystem(Effect, Position)
    defer:
        Playing.Cancel()
    Sleep(Seconds)
```

Stop it with `Cancel()` on the `cancelable` you get back. Effects that never end by themselves, such as fire or smoke, keep going until you do, so always keep the value. For a single flash you can ignore it.

## Behavior and notes
- `?Rotation` sets the direction and `?StartDelay` the seconds before it starts. Both are optional.
- The effect stays where you put it. To have it follow something, add it to an `entity` as a component.
- Use a component as well when you want to change its color or amount from Verse ([Niagara effects](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)).

## Functions
| Function | Description |
| --- | --- |
| `SpawnParticleSystem` | Plays an effect at a position. Returns a `cancelable` to stop it |

## Related
- [Niagara and Character-Following VFX](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)
