# particle_system_component

> Summary: Used to spawn a `particle_system` at the location of this entity. The `particle_system` will simulate while the `particle_system_component` is in the scene.  Dependencies: * `transform_component` on the entity positions the `particle_system`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Used to spawn a `particle_system` at the location of this entity. The `particle_system` will simulate while the `particle_system_component` is in the scene.
# 
# Dependencies:
# * `transform_component` on the entity positions the `particle_system`.
particle_system_component<native><public> := class<final_super><epic_internal>(component, enableable):
    # Enables the simulation and rendering of this `particle_system`.
    Enable<override><native>():void

    # Disables the simulation and rendering of this `particle_system`.
    Disable<override><native>():void

    # Succeeds if the component is enabled, fails if it’s disabled.
    IsEnabled<override><native>()<transacts><decides>:void

    @editable
    # Controls if the `particle_system_component` should start enabled.
    var<private> Enabled<native><public>:logic = external {}

    Play<native><public>()<predicts>:void

    Stop<native><public>()<predicts>:void

    @editable
    # Controls if the `particle_system_component` should play the simulation automatically when added to the scene, or when enabled from a disabled state.
    var<private> AutoPlay<native><public>:logic = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Enabled` `@editable` | `var<private> Enabled<native><public>:logic = external {}` | Controls if the `particle_system_component` should start enabled. |
| `AutoPlay` `@editable` | `var<private> AutoPlay<native><public>:logic = external {}` | Controls if the `particle_system_component` should play the simulation automatically when added to the scene, or when enabled from a disabled state. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables the simulation and rendering of this `particle_system`. |
| [Disable](Disable.md) | Disables the simulation and rendering of this `particle_system`. |
| [IsEnabled](IsEnabled.md) | Succeeds if the component is enabled, fails if it’s disabled. |
| [Play](Play.md) |  |
| [Stop](Stop.md) |  |

## Specification
- UEFN editor record: there is no API that returns whether it is playing, and only `IsEnabled` and `AutoPlay` can be read after `Stop → Play` (not verified with a particle placed in the level).

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.

## Example
```verse
using { /Verse.org/SceneGraph }

Describe(P:particle_system_component):string =
    if (P.Enabled?, P.AutoPlay?) then "enabled + autoplay" else "other"
```
