# overlap_hit

> Summary: One result from [FindOverlapHits](../entity/FindOverlapHits.md): something overlapping at this moment.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
It tells you what is overlapping and which component of it. It has no contact point or surface direction. If you need those, use `FindSweepHits`, which returns [sweep_hit](../sweep_hit/README.md).

## How to use it
Results come per entity, so you can act on where something was hit. Here a boss has its weak point as a child entity, and damage goes up when the weak point is among the hits.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# A marker for the child entity that holds the weak point's mesh
weak_point_component<public> := class<final_super>(component) {}

# Put this on the sword's entity
sword_component<public> := class<final_super>(component):

    @editable
    ReachCentimeters:float = 120.0

    @editable
    Damage:float = 20.0

    @editable
    WeakPointRate:float = 3.0

    # Call this at the moment of the swing. Fails when Boss is not hit
    DamageTo<public>(Boss:entity)<transacts><decides>:float =
        HitParts := for:
            Hit : Entity.FindOverlapHits(Entity.GetGlobalTransform(), collision_sphere{Radius := ReachCentimeters})
            Part := Hit.TargetMeshHandle.GetEntity[]
            BelongsTo[Part, Boss]
        do:
            Part
        HitParts.Length > 0
        WeakParts := for (Part : HitParts, Part.GetComponent[weak_point_component]):
            Part
        if (WeakParts.Length > 0) then Damage * WeakPointRate else Damage

    BelongsTo(Part:entity, Boss:entity)<transacts><decides>:void =
        Part = Boss or Part.GetParent[] = Boss
```

## Behavior and notes
- One target can produce several results. Do not count results as people. Group them by entity or agent first.
- Two meshes on one entity produced only one result (v43.00). To tell parts apart, give each its own entity as above.
- `TargetVolume` is a copy made for the result. Changing it does not change the target's collision. For players it could not be cast to a sphere, box or other shape (v44.00).
- You cannot create one yourself. To test with made-up results, move the logic into a function that takes an entity and test that.

## Declaration
```verse
# The results of an overlap query. See entity.FindOverlapHits(). We will get one overlap_hit for each intersection of any volume in SourceVolumes with any other volume.
overlap_hit<native><public> := struct<epic_internal>:
    # The source component and volume (query input). For compound inputs (like an entity hierarchy) this will be a component/volume in that hierarchy. The SourceTransform is the transform of SourceVolume used for the overlap test. For single volume inputs like a sphere, the Source volume and transform are just the inputs to the overlap test, and the component is false.
    SourceComponent<native><public>:?component

    # The source volume (query input)
    SourceVolume<native><public>:collision_volume

    # The source volume transform
    SourceGlobalTransform<native><public>:(/Verse.org/SpatialMath:)transform

    # The component that was hit by SourceVolume
    TargetComponent<native><public>:component

    # The volume that was hit by SourceVolume
    TargetVolume<native><public>:collision_element

    @available {MinUploadedAtFNVersion := 4300}
    # Handle to the mesh part on the source end of the hit
    SourceMeshHandle<public>:mesh_part_handle

    @available {MinUploadedAtFNVersion := 4300}
    # Handle to the mesh part on the target end of the hit
    TargetMeshHandle<public>:mesh_part_handle
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `TargetMeshHandle` | `mesh_part_handle` | The overlapping mesh. `GetEntity[]` gives the entity. |
| `TargetComponent` | `component` | The overlapping component. |
| `TargetVolume` | `collision_element` | The overlapping shape. |
| `SourceVolume` | `collision_volume` | The shape used for the test. |
| `SourceGlobalTransform` | `transform` | Where the test was made. |
| `SourceComponent` | `?component` | The component used for the test. `false` when you pass a shape. |
| `SourceMeshHandle` | `mesh_part_handle` | The mesh used for the test. |

## Related
- [Getting the entity that was hit](../../../uefn/02_SceneGraphDesign/MeshPartHandle.md)
- [Designing detection areas](../../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)
