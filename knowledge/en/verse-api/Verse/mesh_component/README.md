# mesh_component

> Summary: Used to render a `mesh` at the location of this entity. A mesh is a set of polygons that can be used to represent shapes in the world such as: * foliage and terrain decorations * movers (for example, doors and lifts) * procedurally created buildings  Dependencies: * `transform_component` on the entity positions the mesh.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Used to render a `mesh` at the location of this entity. A mesh is a set of polygons that can be used to represent shapes in the world such as:
# * foliage and terrain decorations
# * movers (for example, doors and lifts)
# * procedurally created buildings
# 
# Dependencies:
# * `transform_component` on the entity positions the mesh.
mesh_component<native><public> := class<final_super><epic_internal>(component, enableable):
    # Enables rendering of this mesh.
    Enable<native><override>():void

    # Disables rendering of this mesh.
    Disable<native><override>():void

    # Succeeds if the component is enabled, fails if it's disabled.
    IsEnabled<native><override>()<transacts><decides>:void

    # Enable/disable collision on this mesh. If enabled, meshes may collide in the physics simulation.
    var Collidable<public>:logic = external {}

    # Enable/disable spatial queries against this mesh. Disabling this field will also disable EntityEnteredEvent/EntityExitedEvent.
    var Queryable<public>:logic = external {}

    # Enable/disable visibility of this mesh.
    var Visible<public>:logic = external {}

    # When enabled, this mesh's collision can contribute to AI navigation. Still requires collision that blocks pawns. Use with care: NPCs will not route around meshes that do not affect navigation. Server-authoritative: this value is not replicated.
    var CanAffectNavigation<public>:logic = external {}

    # Triggered at the beginning of each tick when another entity first overlaps this entity.
    EntityEnteredEvent<native><public>:listenable(entity) = external {}

    # Triggered at the beginning of each tick when another entity is no longer overlapping this entity
    EntityExitedEvent<native><public>:listenable(entity) = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Collidable` | `var Collidable<public>:logic = external {}` | Enable/disable collision on this mesh. If enabled, meshes may collide in the physics simulation. |
| `Queryable` | `var Queryable<public>:logic = external {}` | Enable/disable spatial queries against this mesh. Disabling this field will also disable EntityEnteredEvent/EntityExitedEvent. |
| `Visible` | `var Visible<public>:logic = external {}` | Enable/disable visibility of this mesh. |
| `CanAffectNavigation` | `var CanAffectNavigation<public>:logic = external {}` | When enabled, this mesh's collision can contribute to AI navigation. Still requires collision that blocks pawns. Use with care: NPCs will not route around meshe |
| `EntityEnteredEvent` | `EntityEnteredEvent<native><public>:listenable(entity) = external {}` | Triggered at the beginning of each tick when another entity first overlaps this entity. |
| `EntityExitedEvent` | `EntityExitedEvent<native><public>:listenable(entity) = external {}` | Triggered at the beginning of each tick when another entity is no longer overlapping this entity |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables rendering of this mesh. |
| [Disable](Disable.md) | Disables rendering of this mesh. |
| [IsEnabled](IsEnabled.md) | Succeeds if the component is enabled, fails if it's disabled. |

## Behavior in the editor
- Verified (v44.10, in the editor): `Queryable` decides whether people stand on or collide with it. With only `Collidable = false`, people are stopped (→ MeshCollision)

## Specification
- Separate from `Enabled` (the state toggled by `Enable` / `Disable`). UEFN editor record: the values of `Visible` / `Collidable` / `Queryable` are kept after Disable → Enable, and setting `Visible = false` and doing `Enable` does not restore `Visible`.

## Notes
- Because of `<epic_internal>`, it cannot be inherited directly from user code.

## Example
```verse
using { /Verse.org/SceneGraph }

HideAndSolidify(M:mesh_component):void =
    set M.Visible = false
    set M.Collidable = false
```
