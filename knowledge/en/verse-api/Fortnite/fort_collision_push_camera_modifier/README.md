# fort_collision_push_camera_modifier

> Summary: Camera modifier that pushes the camera out of world collision.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/SceneGraphCameras`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that pushes the camera out of world collision.
fort_collision_push_camera_modifier<native><public> := class<concrete>(camera_modifier):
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
