# Finding out who was hit through a handle

> Summary: How to get the other entity, its mesh and the player behind it from FindOverlapHits and FindSweepHits results.
> Applies to: UEFN v44.10 | Confidence: Checked once (observed in v43.12 and v44.00 play sessions with one player). The sample code is type-checked only; not run in UEFN

## Problem / Background
Hit results do not hand you the other object directly. They give you handles, and you read them with `GetEntity[]` or `GetComponent[]`.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Reports once when a person enters a sphere around this entity
proximity_sensor_component<public> := class<final_super>(component):
    @editable
    RadiusCentimeters:float = 200.0

    @editable
    CheckSeconds:float = 0.2

    var Inside:[agent]logic = map{}

    OnSimulate<override>()<suspends>:void =
        loop:
            Scan()
            Sleep(CheckSeconds)

    OnEndSimulation<override>():void =
        set Inside = map{}
        (super:)OnEndSimulation()

    Scan():void =
        Here := Entity.GetGlobalTransform()
        Area := collision_sphere{Radius := RadiusCentimeters}
        var Now:[agent]logic = map{}
        for:
            Hit : Entity.FindOverlapHits(Here, Area)
            # Get the entity from the handle and keep only those with an owner
            Body := Hit.TargetMeshHandle.GetEntity[]
            Agent := Body.GetComponent[possessable_component].Agent?
        do:
            if (set Now[Agent] = true):
        for (Agent -> IsThere : Now, not Inside[Agent]):
            Print("Someone came close")
        # People who are gone are not in Now, so just replace the map
        set Inside = Now
```

This component reports once when a person enters a 2 m sphere around it. It reads the other entity with `TargetMeshHandle.GetEntity[]`.

When a player is hit you get the character entity, not the player entity, so the code turns it into a person with `Agent?` on `possessable_component`. A held item comes back as a separate handle, which is why this filter is needed.

### How to place it
1. Place an entity where you want to check.
2. Attach `proximity_sensor_component`.
3. Set the size with RadiusCentimeters.

### The types
```
entity_handle                          ... GetEntity[]
 └ component_handle(t:subtype(component)) ... GetComponent[]
    └ component_handle(mesh_component)
       └ mesh_part_handle
```
You cannot create or subclass any of them; they only come from hit results. They cannot be compared with `=` or used as map keys, so compare the entities or components you read from them.

`overlap_hit` and `sweep_hit` have `SourceMeshHandle` (your side) and `TargetMeshHandle` (the other side).

### What you get
| Situation | SourceMeshHandle | TargetMeshHandle |
|---|---|---|
| Entity against entity (`FindOverlapHits()` / `FindSweepHits(D)`) | Your mesh and you | The other mesh and entity |
| A shape such as a sphere was passed | `GetComponent[]` fails | Depends on the target |
| The target is a character | — | `GetComponent[]` fails; `GetEntity[]` gives the character entity |
| After the target left the scene | — | Still succeeds and returns the removed object |

With a shape-based overlap, `SourceMeshHandle.GetEntity[]` returned the simulation entity, not the entity you called it on.

### When a player is hit
There is one handle per player. It is not split into body parts or outfit pieces. The hit shape can be treated as one capsule with a radius of about 32 cm, reaching about 75 cm above and below the center.

A held item becomes a separate handle with the item's entity and `mesh_component`.

### Compile note
`GetEntity[]` is `<reads>`, so a `<computes>` function cannot call it (V3512). A `<transacts>` function can.

### Variations

#### Also find which of your meshes hit
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Attach to an entity with a mesh. Checks what it would hit if moved forward
forward_probe_component<public> := class<final_super>(component):
    @editable
    DistanceCentimeters:float = 300.0

    OnSimulate<override>()<suspends>:void =
        # The displacement is in world space, so take forward from the entity rotation
        Ahead := Entity.GetGlobalTransform().Rotation.GetForwardAxis() * DistanceCentimeters
        for:
            Hit : Entity.FindSweepHits(Ahead)
            Mine := Hit.SourceMeshHandle.GetComponent[]
            Other := Hit.TargetMeshHandle.GetEntity[]
            Mine.Entity = Entity
            Other <> Entity
        do:
            Print("Something is ahead")
```

Use the forms without a shape, `FindOverlapHits()` or `FindSweepHits(D)`, because passing a shape makes `SourceMeshHandle.GetComponent[]` fail. A sweep with a cube stopped at the nearest target, while a point-shaped sweep also returned the one behind.

#### Keep a handle and read it later
You can store it in a `?mesh_part_handle` variable. It stays readable after the target is removed, so check with `IsInScene[]` before using it.

### What was confirmed
- Checked once (v43.12, one player): the table above, the types and limits, the conditions for no hit, touch events not arriving.
- Checked once (v44.00, one player): the number and contents of handles for a player, the capsule size (calculated from hit positions).
- Type-checked (v44.10): the sample code.
- Unverified: the samples as assembled here, two or more players, the hit shape while crouching or emoting.

## Anti-patterns
- Expecting a hit from a target with `Queryable` false or under `Disable()`. A target with `Collidable` false is still hit.
- Expecting a child entity's mesh to act as your side in a query from the parent. A parent without a mesh got no hits.
- Relying on `touch_detector_component` (`@experimental`) for characters. It gives handles through `collision_hit`, but no event arrived when a character stood on or next to it (v43.12); the reason is unknown.

## Related
- [MeshCollision](MeshCollision.md)
- [PlayerEntity](PlayerEntity.md)
- [SceneGraphApiConstraints](SceneGraphApiConstraints.md)
- [mesh_part_handle](../../verse-api/Verse/mesh_part_handle/README.md)
- [overlap_hit](../../verse-api/Verse/overlap_hit/README.md)
- [sweep_hit](../../verse-api/Verse/sweep_hit/README.md)
