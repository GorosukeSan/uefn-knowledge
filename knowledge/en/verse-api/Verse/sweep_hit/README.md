# sweep_hit

> Summary: One result from [FindSweepHits](../entity/FindSweepHits.md): what would be hit on the way, and where.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Unlike [overlap_hit](../overlap_hit/README.md), it includes the position and the direction of the surface as well as what was hit. Use it to place an impact mark, bounce off a wall, or set something down on the floor.

| What you want | What to read |
| --- | --- |
| The entity that was hit | `TargetMeshHandle.GetEntity[]` |
| The point of contact | `ContactPosition` |
| The direction of the surface | `ContactNormal` |
| How far it can move before the hit | `SourceHitDistance` |

## How to use it
This ball flies straight and bounces off every wall and floor it meets.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

bouncing_ball_component<public> := class<final_super>(component):

    @editable
    RadiusCentimeters:float = 25.0

    @editable
    StartVelocity:vector3 = vector3{Forward := 600.0, Left := 200.0}

    OnSimulate<override>()<suspends>:void =
        var Velocity:vector3 = StartVelocity
        var LastTime:float = GetSimulationElapsedTime()
        loop:
            Sleep(0.0)
            Now := GetSimulationElapsedTime()
            Move := Velocity * (Now - LastTime)
            set LastTime = Now
            if (Hit := FindWall[Move]):
                set Velocity = ReflectVector(Velocity, Hit.ContactNormal)
            else:
                Current := Entity.GetGlobalTransform()
                NewTransform := transform:
                    Translation := Current.Translation + Move
                    Rotation := Current.Rotation
                    Scale := Current.Scale
                Entity.SetGlobalTransform(NewTransform)

    # Results are sorted by distance, so the first one left is the nearest
    FindWall(Move:vector3)<transacts><decides>:sweep_hit =
        Start := transform{Translation := Entity.GetGlobalTransform().Translation}
        Ball := collision_sphere{Radius := RadiusCentimeters}
        Walls := for:
            Hit : Entity.FindSweepHits(Move, Start, Ball)
            Hit.TargetMeshHandle.GetEntity[] <> Entity
            # Ignore surfaces it is leaving, so it does not stick to the wall it just hit
            DotProduct(Move, Hit.ContactNormal) < 0.0
        do:
            Hit
        Walls[0]
```

## Behavior and notes
- `SourceHitDistance` is how far the shape itself travels, not its surface. In v44.00, sweeping a sphere of radius 10 cm toward a 100 cm box 300 cm away gave 240 cm: 300 minus half the box and the sphere's radius. Move the center of the sphere by that distance and it just touches. For something it already overlaps at the start, the distance is 0 (v43.10).
- `SourceComponent` tells you which component hit when you sweep the entity's own meshes. It is empty when you pass a shape.
- At the edge or corner of a box, `ContactNormal` may not be perpendicular to a face. Use `ContactFaceNormal` when you need the face that was hit.
- A character is hit as an upright capsule, not by its visible shape. In v44.00 it had a radius of about 32 cm and reached about 75 cm above and below the center of the capsule. The top of the head and outstretched arms are not hit.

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
| Field | Type | Description |
| --- | --- | --- |
| `TargetMeshHandle` | `mesh_part_handle` | The mesh that was hit. `GetEntity[]` gives the entity. |
| `TargetComponent` | `component` | The component that was hit. |
| `TargetVolume` | `collision_element` | The shape that was hit. |
| `ContactPosition` | `vector3` | The point of contact, in world space. |
| `ContactNormal` | `vector3` | The surface direction at that point. |
| `ContactFaceNormal` | `vector3` | At an edge or corner, the direction of the most opposing face. |
| `SourceHitDistance` | `float` | Distance traveled before the hit (cm). |
| `SourceHitTranslation` | `vector3` | Movement made before the hit. |
| `SourceStartGlobalTransform` | `transform` | The starting transform. |
| `SourceVolume` | `collision_volume` | The shape that was swept. |
| `SourceComponent` | `?component` | The component that was swept. `false` when you pass a shape. |
| `SourceMeshHandle` | `mesh_part_handle` | The mesh that was swept. |

## Related
- [Casting a ray](../../../uefn/02_SceneGraphDesign/Raycast.md)
- [Getting the entity that was hit](../../../uefn/02_SceneGraphDesign/MeshPartHandle.md)
- [learn: using sweeps](https://learn.gorosuke.net/en/useful-api/entity/sweep-hits/)
