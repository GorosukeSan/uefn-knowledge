# fort_collision_push_camera_modifier

> Summary: A camera part that moves the camera in front of a wall between it and its target, so it does not clip through.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
Add it last in a setup that pulls the camera back, such as a third-person camera. Islands with interiors or narrow paths nearly always need it.

## How to use it
Put the followed character in `IgnoreEntitiesAndDescendants` so it does not count as a wall. That also covers its child entities, such as held items.

```verse
# Target is the entity of the followed character
fort_collision_push_camera_modifier:
    IgnoreEntitiesAndDescendants := array{Target}
    CollisionSphereRadius := 20.0
```

In v44.00, with a box between the target and a camera 6 m behind it, the camera moved in to 2.65 m, in front of the box. With the box in `IgnoreEntities`, it stayed at 6 m. Excluding fences or grass that players can see past keeps the view from jumping back and forth.

To cover every camera, add it to `PostCameraModifiers` of [camera_director_component](../../Verse/camera_director_component/README.md). It then runs only once, even while cameras are blending.

## Behavior and notes
- `CollisionSphereRadius` is the radius of the sphere used to look for walls. It starts at 10 cm (v44.00). Increase it if wall corners show up on screen.
- `PullInterpolationSettings` applies when moving in and `PushInterpolationSettings` when moving back out. Moving in quickly and out slowly keeps the inside of walls out of view and the camera calm.
- When following something with collision, such as a vehicle, the camera may jump in close only while it touches the ground. First check that the target is in `IgnoreEntitiesAndDescendants`.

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
| Field | Type | Description |
| --- | --- | --- |
| `IgnoreEntities` `@editable` | `[]entity` | Entities that do not count as walls, without their children. |
| `IgnoreEntitiesAndDescendants` `@editable` | `[]entity` | Entities that do not count as walls, including all descendants. |
| `SafeLocationOffset` `@editable` | `vector3` | Shifts the end of the wall check away from the target (world directions). |
| `CollisionSphereRadius` `@editable` | `float` | Radius of the sphere used to look for walls (cm). |
| `PushInterpolationSettings` `@editable` | `fort_camera_value_interpolation_settings` | How the camera moves back out from the target. |
| `PullInterpolationSettings` `@editable` | `fort_camera_value_interpolation_settings` | How the camera moves in toward the target. |

## Related
- [fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md)
- [camera_modifier](../../Verse/camera_modifier/README.md)
