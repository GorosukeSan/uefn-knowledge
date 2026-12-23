# sweep_hit

> Summary: The results of a sweep query. See entity.FindSweepHits(). We will get one sweep_hit for each intersection of any volume in SourceVolumes with any other volume.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# The results of a sweep query. See entity.FindSweepHits(). We will get one sweep_hit for each intersection of any volume in SourceVolumes with any other volume.
sweep_hit<native><public> := struct<epic_internal>:
    # The source component and volume (query input). For compound inputs (like an entity hierarchy) this will be a component/volume in that hierarchy. The SourceGlobalTransform is the transform of SourceVolume at the start of the sweep. For single volume inputs like a sphere, the volume and transform are just the inputs to the sweep, and the component is false.
    SourceComponent<native><public>:?component

    # The source volume (query input).
    SourceVolume<native><public>:collision_volume

    # The source volume transform at the start of the sweep.
    SourceStartGlobalTransform<native><public>:(/Verse.org/SpatialMath:)transform

    # The world-space translation (relative to SourceStartGlobalTransform) of SourceVolume when it touches TargetVolume.
    SourceHitTranslation<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # The component that was hit by SourceVolume.
    TargetComponent<native><public>:component

    # The volume that was hit by SourceVolume.
    TargetVolume<native><public>:collision_element

    @available {MinUploadedAtFNVersion := 4300}
    # Handle to the mesh part on the source end of the hit
    SourceMeshHandle<public>:mesh_part_handle

    @available {MinUploadedAtFNVersion := 4300}
    # Handle to the mesh part on the target end of the hit
    TargetMeshHandle<public>:mesh_part_handle

    # The Distance along the sweep at which SourceVolume touches TargetVolume.
    SourceHitDistance<native><public>:float = external {}

    # The point of contact between SourceVolume and TargetVolume.
    ContactPosition<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # The normal on TargetVolume at the HitPosition.
    ContactNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # If TargetVolume is a polygonal object (mesh, convex hull, etc.) and the contact point is on an edge or vertex, this is the most-opposing face normal of the faces that share that edge or vertex. Otherwise it is the same as HitNormal.
    ContactFaceNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SourceComponent` | `SourceComponent<native><public>:?component` | The source component and volume (query input). For compound inputs (like an entity hierarchy) this will be a component/volume in that hierarchy. The SourceGloba |
| `SourceVolume` | `SourceVolume<native><public>:collision_volume` | The source volume (query input). |
| `SourceStartGlobalTransform` | `SourceStartGlobalTransform<native><public>:(/Verse.org/SpatialMath:)transform` | The source volume transform at the start of the sweep. |
| `SourceHitTranslation` | `SourceHitTranslation<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The world-space translation (relative to SourceStartGlobalTransform) of SourceVolume when it touches TargetVolume. |
| `TargetComponent` | `TargetComponent<native><public>:component` | The component that was hit by SourceVolume. |
| `TargetVolume` | `TargetVolume<native><public>:collision_element` | The volume that was hit by SourceVolume. |
| `SourceMeshHandle` | `SourceMeshHandle<public>:mesh_part_handle` | Handle to the mesh part on the source end of the hit |
| `TargetMeshHandle` | `TargetMeshHandle<public>:mesh_part_handle` | Handle to the mesh part on the target end of the hit |
| `SourceHitDistance` | `SourceHitDistance<native><public>:float = external {}` | The Distance along the sweep at which SourceVolume touches TargetVolume. |
| `ContactPosition` | `ContactPosition<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The point of contact between SourceVolume and TargetVolume. |
| `ContactNormal` | `ContactNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The normal on TargetVolume at the HitPosition. |
| `ContactFaceNormal` | `ContactFaceNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | If TargetVolume is a polygonal object (mesh, convex hull, etc.) and the contact point is on an edge or vertex, this is the most-opposing face normal of the face |

## Declaration
```verse
# /Verse.org/SceneGraph
# The results of a sweep query. See entity.FindSweepHits(). We will get one sweep_hit for each intersection of any volume in SourceVolumes with any other volume.
sweep_hit<native><public> := struct<epic_internal>:
    SourceComponent<native><public>:?component
    SourceVolume<native><public>:collision_volume
    SourceStartGlobalTransform<native><public>:(/Verse.org/SpatialMath:)transform
    SourceHitTranslation<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
    TargetComponent<native><public>:component
    TargetVolume<native><public>:collision_element
    @available {MinUploadedAtFNVersion := 4300}
    SourceMeshHandle<public>:mesh_part_handle
    @available {MinUploadedAtFNVersion := 4300}
    TargetMeshHandle<public>:mesh_part_handle
    SourceHitDistance<native><public>:float = external {}
    ContactPosition<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
    ContactNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
    ContactFaceNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
```

## Fields
| Field | Description | In the editor (v43.10) |
|---|---|---|
| `SourceComponent` | The moving side's component (false for a standalone volume) | false for the point Sweep of ③ |
| `SourceStartGlobalTransform` | The transform at the start of the movement | Not checked in the editor |
| `SourceHitTranslation` | The movement from the start position at the time of the hit (world) | Not checked in the editor |
| `TargetComponent` / `TargetVolume` | The target that was hit | — |
| `SourceMeshHandle` / `TargetMeshHandle` | The [mesh_part_handle](../mesh_part_handle/README.md) at both ends | Same correspondence as Overlap |
| `SourceHitDistance` | Distance until the hit (cm) | Between 100cm cubes, 300 between centers → 200. 0 if they overlap from the start |
| `ContactPosition` | Contact point | A point from above onto a cube centered at Up=600 → Up=650 (top face) |
| `ContactNormal` | The normal on the target side | Not checked in the editor |
| `ContactFaceNormal` | The normal of the most facing face when an edge or vertex is hit | Not checked in the editor |

## Notes
- Sorted nearest first. For entity shapes (① and ②), the last item is the block (digest).

## Related
- [entity.FindSweepHits](../entity/FindSweepHits.md) / [overlap_hit](../overlap_hit/README.md)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Sweep a sphere of radius 10 from 300 in front of the cube, 600 along +Forward` → `distance=240.000000 contact=(L=0.000000,U=2000.000000,F=850.000000) normal=(L=0.000000,U=0.000000,F=-1.000000) hitTranslation=(L=0.000000,U=0.000000,F=240.000004) sourceComp=none`
- Partially verified (v44.00, in the editor): a point Sweep at the player hits at heights -60 to +70 from the root, and the front-back distance of ContactPosition is 17 to 32 cm (fits the shape of a capsule of radius 32 cm and height ±75 cm). Above +85 cm, and lines offset 40 cm left or right, do not hit.
