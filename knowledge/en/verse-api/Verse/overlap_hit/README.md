# overlap_hit

> Summary: The results of an overlap query. See entity.FindOverlapHits(). We will get one overlap_hit for each intersection of any volume in SourceVolumes with any other volume.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SourceComponent` | `SourceComponent<native><public>:?component` | The source component and volume (query input). For compound inputs (like an entity hierarchy) this will be a component/volume in that hierarchy. The SourceTrans |
| `SourceVolume` | `SourceVolume<native><public>:collision_volume` | The source volume (query input) |
| `SourceGlobalTransform` | `SourceGlobalTransform<native><public>:(/Verse.org/SpatialMath:)transform` | The source volume transform |
| `TargetComponent` | `TargetComponent<native><public>:component` | The component that was hit by SourceVolume |
| `TargetVolume` | `TargetVolume<native><public>:collision_element` | The volume that was hit by SourceVolume |
| `SourceMeshHandle` | `SourceMeshHandle<public>:mesh_part_handle` | Handle to the mesh part on the source end of the hit |
| `TargetMeshHandle` | `TargetMeshHandle<public>:mesh_part_handle` | Handle to the mesh part on the target end of the hit |

## Declaration
```verse
# /Verse.org/SceneGraph
# The results of an overlap query. See entity.FindOverlapHits(). We will get one overlap_hit for each intersection of any volume in SourceVolumes with any other volume.
overlap_hit<native><public> := struct<epic_internal>:
    SourceComponent<native><public>:?component
    SourceVolume<native><public>:collision_volume
    SourceGlobalTransform<native><public>:(/Verse.org/SpatialMath:)transform
    TargetComponent<native><public>:component
    TargetVolume<native><public>:collision_element
    @available {MinUploadedAtFNVersion := 4300}
    SourceMeshHandle<public>:mesh_part_handle
    @available {MinUploadedAtFNVersion := 4300}
    TargetMeshHandle<public>:mesh_part_handle
```
- `struct<epic_internal>`: cannot be created by yourself (you only receive it as a result).

## Fields
| Field | Description | In the editor (v43.10) |
|---|---|---|
| `SourceComponent` | The querying component. false when a standalone volume is passed | For the entity forms (① ②) it is its own mesh; for the volume form (③) it is false |
| `SourceVolume` | The querying side's volume | Not checked in the editor |
| `SourceGlobalTransform` | The transform when `SourceVolume` is used for the check | Not checked in the editor |
| `TargetComponent` | The component of the target that was hit | The target's mesh |
| `TargetVolume` | The volume of the other side that was hit | Not checked in the editor |
| `SourceMeshHandle` | The querying side's end ([mesh_part_handle](../mesh_part_handle/README.md)) | ①②: its own mesh and itself. ③: no component; the entity is a simulation entity |
| `TargetMeshHandle` | The other side's edge | The other side's mesh and entity (the same as `TargetComponent`) |

## Related
- [entity.FindOverlapHits](../entity/FindOverlapHits.md) / [sweep_hit](../sweep_hit/README.md) / `MeshPartHandle`

## Behavior in the editor
- Partially verified (v44.00, in the editor): with an Overlap of a sphere placed at the player root, there is only 1 player hit (TargetComponent = the transform_component of the character entity, and TargetVolume is an opaque object that cannot be cast to any of the 4 public shapes).
- Partially verified (v44.00, in the editor): `Contents of an overlap_hit found with a volume (the one that hit B)` → `sourceComp=none sourcePos=(L=0.000000,U=2000.000000,F=750.000000) targetIsMesh=true targetSphere=false`
