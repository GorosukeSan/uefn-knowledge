# entity.FindOverlapHits

> Summary: Finds what overlaps a place, once, at the moment of the call. It answers "who is inside the blast right now" or "would this bump into something if I put it here".
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

If you want to be told when something enters or leaves, use `EntityEnteredEvent` on [mesh_component](../mesh_component/README.md). To know what would be hit on the way somewhere, use [FindSweepHits](FindSweepHits.md).

| Arguments | What is tested |
| --- | --- |
| None | The entity's own mesh at its current position |
| `transform` | The entity's own mesh as if it were placed there (it does not move) |
| `transform` and `collision_volume` | Only the shape you pass, such as `collision_sphere` or `collision_box` |

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Goes on a bomb entity. Collects the people in range when it goes off
blast_component<public> := class<final_super>(component):
    @editable
    RadiusCentimeters:float = 300.0

    @editable
    FuseSeconds:float = 3.0

    OnSimulate<override>()<suspends>:void =
        Sleep(FuseSeconds)
        Victims := FindVictims()
        Print("blast hit {Victims.Length} agents")
        Entity.RemoveFromParent()

    FindVictims()<transacts>:[]agent =
        Center := Entity.GetGlobalTransform()
        Area := collision_sphere{Radius := RadiusCentimeters}
        var Victims:[]agent = array{}
        for:
            Hit : Entity.FindOverlapHits(Center, Area)
            Body := Hit.TargetMeshHandle.GetEntity[]
            # The floor and the bomb itself are not a person's body, so they drop out here
            Victim := Body.GetComponent[possessable_component].Agent?
            not Victims.Find[Victim]
        do:
            set Victims += array{Victim}
        Victims
```

There is one result for each pair of overlapping shapes, so a single target can appear several times. The sample uses `Find[]` to avoid counting the same person twice.

Take the other entity with `TargetMeshHandle.GetEntity[]`; for a person, go from `possessable_component` to the `agent`. If nothing is there the result is simply empty, not a failure.

## Behavior and notes
**When you pass a shape, the calling entity is included.** In that form the entity only says which scene to search. The two forms that use your own mesh do not return you (v43.12).

**The forms that use your own mesh ignore the meshes of child entities.** They find nothing when the mesh sits on a child or when the entity has no mesh (v43.12). A character's entity with no arguments also found nothing (v44.00). To search around a person, pass a shape.

**Things in constant contact, such as the floor, count as hits.** Do not judge by the number of hits; filter by the other entity's components or tags.

**Meshes with `Queryable` set to false are not found.** To count those as well, compare positions instead.

**StaticMesh actors placed directly in the level are not found.** Only Scene Graph entities and `creative_prop` are returned ([Scene Graph constraints](../../../uefn/02_SceneGraphDesign/SceneGraphApiConstraints.md)).

## Declaration
```verse
# /Verse.org/SceneGraph
# Find all objects in the scene that currently overlap this entity.
(Entity:entity).FindOverlapHits<public>()<transacts>:generator(overlap_hit) = external {}

# Find all objects in the scene that would overlap this entity if it were placed at GlobalTransform.
(Entity:entity).FindOverlapHits<public>(GlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:generator(overlap_hit) = external {}

# Find all objects in the scene that would overlap Volume if they were placed at GlobalTransform.
# NOTE: This entity defines the context(scene) for the query but does not otherwise take part in the sweep.
(Entity:entity).FindOverlapHits<public>(GlobalTransform:(/Verse.org/SpatialMath:)transform, Volume:collision_volume)<transacts>:generator(overlap_hit) = external {}
```

## Related
- [Getting the thing you hit](../../../uefn/02_SceneGraphDesign/MeshPartHandle.md)
- [Designing area detection](../../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)
