# mesh_component

> Summary: Shows a mesh at the entity's position and gives it collision. You use it for visible things such as floors and walls, and also for areas that detect whether someone is inside.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
You do not create this type itself. You add a derived component such as `cube`, or one generated for each mesh in your project. In code, `GetComponent[mesh_component]` finds it whatever the mesh is.

Looks and collision are switched separately. These are the combinations by purpose.

| What you want | `Visible` | `Queryable` |
| --- | --- | --- |
| A normal floor or wall | `true` | `true` |
| An invisible wall | `false` | `true` |
| A visible decoration you can walk through | `true` | `false` |
| Something temporarily gone | `false` | `false` |

## How to use it
This target counts only touches by people and disappears for a while.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Goes on the same entity as a mesh with overlap collision
touch_target_component<public> := class<final_super>(component):
    @editable
    GoneSeconds:float = 5.0

    var HitCount:int = 0

    OnSimulate<override>()<suspends>:void =
        if (Mesh := Entity.GetComponent[mesh_component]):
            loop:
                Other := Mesh.EntityEnteredEvent.Await()
                if (Agent := Other.GetComponent[possessable_component].Agent?):
                    set HitCount += 1
                    Print("hit {HitCount}")
                    HideForAWhile(Mesh)

    HideForAWhile(Mesh:mesh_component)<suspends>:void =
        set Mesh.Visible = false
        set Mesh.Queryable = false
        defer:
            set Mesh.Visible = true
            set Mesh.Queryable = true
        Sleep(GoneSeconds)
```

`Other` is the entity that overlapped. To see whether it is a person, follow `Agent?` from the `possessable_component` on the character's entity. If it was just an object, the condition fails there.

## Behavior and notes
**`Queryable` decides whether people collide.** The name suggests turning off `Collidable`, but with only `Collidable` set to `false`, people still stand on the mesh and bump into it (v44.10). Turning off `Queryable` lets them through, and also stops `EntityEnteredEvent`.

**For an area, use a mesh whose collision is set to overlap.** With the standard `cube`, people who try to enter are pushed out. An imported mesh without simple collision does not send `EntityEnteredEvent` (v43.00). It may also not arrive for people who were inside from the start, so check positions once at the beginning ([designing area detection](../../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)).

**`Disable()` stops both rendering and collision at once** but does not change `Visible` or `Queryable`. While disabled, `Visible` still reads `true`, and something with `Visible` set to `false` stays invisible after `Enable()` (v44.00). Pick one of the two ways and stick to it.

`CanAffectNavigation` controls whether NPCs walk around the mesh. According to the digest it works only with collision that blocks people, and NPCs do not route around a mesh with it turned off.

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
| Field | Description |
| --- | --- |
| `Collidable` | Whether it collides with other meshes in the physics simulation |
| `Queryable` | Whether people collide with it, and whether queries such as `FindOverlapHits` and the enter and exit events work |
| `Visible` | Whether it is visible |
| `CanAffectNavigation` | Whether it counts for NPC pathfinding. The value is not replicated to clients |
| `EntityEnteredEvent` | Sends the other `entity` when it starts overlapping |
| `EntityExitedEvent` | Sends the other `entity` when it stops overlapping |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Restores rendering and collision stopped by `Disable()` |
| `Disable` | Stops rendering and collision together |
| `IsEnabled` | Succeeds unless it is disabled. Does not look at `Visible` |

## Related
- [Collision rules](../../../uefn/02_SceneGraphDesign/MeshCollision.md)
- [Designing area detection](../../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)
