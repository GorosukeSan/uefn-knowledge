# entity.FindSweepHits

> Summary: Answers "what would I hit if I moved from here to there" without moving anything. Use it to stop something you move yourself in front of a wall, or pass a point to get a ray cast.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

| Arguments | What is swept | What is returned |
| --- | --- | --- |
| Displacement | The entity's own mesh from its current position | Up to the first thing that blocks it |
| Displacement and `transform` | The entity's own mesh from the given place | Up to the first thing that blocks it |
| Displacement, `transform`, `collision_volume` | Only the shape you pass | Everything along the way |

The displacement is not a destination but a difference in world directions, in centimeters. Results are sorted nearest first.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Goes on a dropped item. Finds the floor below and puts the item on it
snap_to_floor_component<public> := class<final_super>(component):
    @editable
    MaxDropCentimeters:float = 1000.0

    OnSimulate<override>()<suspends>:void =
        if (FloorPosition := FindFloorBelow[]):
            var NewTransform:transform = Entity.GetGlobalTransform()
            set NewTransform.Translation = FloorPosition
            Entity.SetGlobalTransform(NewTransform)
        else:
            Print("snap_to_floor: no floor below")

    # Sorted nearest first, so the first hit that is not this entity is the floor
    FindFloorBelow()<transacts><decides>:vector3 =
        Start := Entity.GetGlobalTransform()
        Down := vector3{Up := -MaxDropCentimeters}
        Floors := for:
            Hit : Entity.FindSweepHits(Down, Start, collision_point{})
            Hit.TargetMeshHandle.GetEntity[] <> Entity
        do:
            Hit.ContactPosition
        Floors[0]
```

Passing `collision_point{}` tests a line with no thickness. Because the results are sorted, the first one that passes your filter is the nearest. `ContactPosition` gives the point that was hit, `ContactNormal` the direction of the surface, and `SourceHitDistance` how far away it is. See [Casting a ray](../../../uefn/02_SceneGraphDesign/Raycast.md) for the settings that work and how to filter targets.

## Behavior and notes
**To get things farther back, pass a shape.** Sweeping the entity's own mesh toward two objects in a row returned only the nearer one. Testing the same line with a point returned both (v43.12).

**Anything already overlapping at the start is returned with distance 0**, such as the floor under an object you move. Decide how to treat distance 0 before using the value as the distance to a wall.

**The forms that move the entity's own mesh do not move the meshes of its children.** An entity with no mesh of its own, only one on a child, found nothing (v43.12). Call it on the child that has the mesh, or pass a shape.

**It can hit yourself and your children.** Passing a shape can return the calling entity, and even the forms that move your own mesh can return your children (v43.12). Filter them out as the sample does.

**A mesh with `Queryable` set to false, or one that was `Disable()`d, is passed through.** A mesh with only `Collidable` set to false is still hit (v43.12).

With the forms based on its own mesh, a character's entity found nothing (v44.00). To test below or in front of a person, pass a point or a shape.

## Declaration
```verse
# /Verse.org/SceneGraph
# Find objects in the scene that would intersect this entity if it were swept from its location along the Displacement vector.
# Returns the first object interacting as collision_interaction.Block, and all objects interacting as collision_interaction.Overlap
# encountered before the first block. Hits are sorted by hit distance, so the blocking hit will be last.
(Entity:entity).FindSweepHits<public>(Displacement:(/Verse.org/SpatialMath:)vector3)<transacts>:generator(sweep_hit) = external {}

# Same as above, starting from StartGlobalTransform
(Entity:entity).FindSweepHits<public>(Displacement:(/Verse.org/SpatialMath:)vector3, StartGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:generator(sweep_hit) = external {}

# Find all objects in the scene that would intersect Volume if they were swept from GlobalTransform along the Displacement vector
# Hits are sorted by hit distance. NOTE: This entity defines the context(scene) for the query but does not otherwise take part in the sweep.
(Entity:entity).FindSweepHits<public>(Displacement:(/Verse.org/SpatialMath:)vector3, StartGlobalTransform:(/Verse.org/SpatialMath:)transform, Volume:collision_volume)<transacts>:generator(sweep_hit) = external {}
```

## Related
- [Casting a ray](../../../uefn/02_SceneGraphDesign/Raycast.md)
- [Getting the thing you hit](../../../uefn/02_SceneGraphDesign/MeshPartHandle.md)
- [Collision rules](../../../uefn/02_SceneGraphDesign/MeshCollision.md)
