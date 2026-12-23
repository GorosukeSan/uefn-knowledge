# fort_collision_push_camera_modifier

> Summary: Camera modifier that pushes the camera out of world collision.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that pushes the camera out of world collision.
fort_collision_push_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # Collision will ignore the specified entities only.
    var IgnoreEntities<native><public>:[]entity = external {}

    @editable
    # Collision will ignore the specified entities and all their descendants. If an entity is in both arrays, then this one takes precedence as being in IgnoreEntities doesn't specifically exclude an entity's descendants from being included, it just doesn't add them.
    var IgnoreEntitiesAndDescendants<native><public>:[]entity = external {}

    @editable
    # Global-space offset from the target to the line trace's end.
    var SafeLocationOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    @editable
    # Sphere radius to use for collision shape cast.
    var CollisionSphereRadius<native><public>:float = external {}

    @editable
    # Interpolation settings to use when pushing camera out, away from the pivot point.
    PushInterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}

    @editable
    # Interpolation settings to use when pulling camera in, towards the pivot point.
    PullInterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `IgnoreEntities` `@editable` | `var IgnoreEntities<native><public>:[]entity = external {}` | Collision will ignore the specified entities only. |
| `IgnoreEntitiesAndDescendants` `@editable` | `var IgnoreEntitiesAndDescendants<native><public>:[]entity = external {}` | Collision will ignore the specified entities and all their descendants. If an entity is in both arrays, then this one takes precedence as being in IgnoreEntitie |
| `SafeLocationOffset` `@editable` | `var SafeLocationOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | Global-space offset from the target to the line trace's end. |
| `CollisionSphereRadius` `@editable` | `var CollisionSphereRadius<native><public>:float = external {}` | Sphere radius to use for collision shape cast. |
| `PushInterpolationSettings` `@editable` | `PushInterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}` | Interpolation settings to use when pushing camera out, away from the pivot point. |
| `PullInterpolationSettings` `@editable` | `PullInterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}` | Interpolation settings to use when pulling camera in, towards the pivot point. |

## Behavior summary
- When `Evaluate` is called from Verse, the input camera_state is returned unchanged (verified (v44.00, in the editor): no fort_* modifier had any effect in 2 ways, calling it directly and calling it stacked on the generic `modifier_stack(camera_state)`). Native modifiers are thought to work only inside the camera system (when the director evaluates them) (Unverified: not checked on screen by stacking them on a camera).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of fort_collision_push_camera_modifier{} and the offset when Evaluated in the air (BasePos)` → `default ignore=0/0 safe=(0.000000,0.000000,0.000000) radius=10.000000 push=base pull=base evaluatedInAir=(0.000000,0.000000,0.000000)`
- Partially verified (v44.00, in the editor): `set IgnoreEntities, SafeLocationOffset, CollisionSphereRadius and read back, Evaluate at the center of the cube` → `ignore=1 safe=(0.000000,10.000000,0.000000) radius=30.000000 insideCube delta=(0.000000,0.000000,0.000000)`
- Partially verified (v44.00, in the editor): `Place a 100 cm box between attach (entity) + boom (Forward -600): without / with collision push / with the box in IgnoreEntities` → ` k0=(0,0,-600)y0p0 k1=(0,0,-265)y0p0 k2=(0,0,-600)y0p0`
