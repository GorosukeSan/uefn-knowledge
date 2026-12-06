# particle_system_component

> Summary: Used to spawn a `particle_system` at the location of this entity. The `particle_system` will simulate while the `particle_system_component` is in the scene.  Dependencies: * `transform_component` on the entity positions the `particle_system`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Used to spawn a `particle_system` at the location of this entity. The `particle_system` will simulate while the `particle_system_component` is in the scene.
# 
# Dependencies:
# * `transform_component` on the entity positions the `particle_system`.
particle_system_component<native><public> := class<final_super><epic_internal>(component, enableable):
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

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
