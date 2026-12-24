# fort_attach_to_entity_camera_modifier

> Summary: A camera part that makes the camera follow the entity of a person or object.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
Add it first in a follow camera. On its own the view is from the target's exact position, so add [fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md) or [fort_offset_camera_modifier](../fort_offset_camera_modifier/README.md) after it to pull back.

## How to use it
You choose separately whether to follow the position and the rotation.

| `ShouldFollowTranslation` | `ShouldFollowOrientation` | Result |
| --- | --- | --- |
| `true` | `false` | Follows the place only. For third person, where the player controls the direction |
| `true` | `true` | Turns with the target, like a camera mounted on a vehicle or a head |
| `false` | `true` | Stays in place and looks the same way as the target |

```verse
# Character is a fort_character. Add this after the camera's entity is in the scene
if (Target := Character.GetEntity[]):
    Follow := fort_attach_to_entity_camera_modifier:
        TargetEntity := Target
        ShouldFollowTranslation := true
        ShouldFollowOrientation := false
    Camera.CameraModifiers.AddModifier(Follow)
```

[fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md) has a complete third-person camera.

## Behavior and notes
- When the target jumps far away, the camera follows at once (v44.00). To smooth it, use the interpolation of a boom arm added after this part.
- A character's entity has its origin at the feet. If the feet sink into the floor the view can look like first person, so a child entity at waist height makes a steadier target ([Scene Graph cameras](../../../uefn/03_UI_Presentation/SceneGraphCamera.md), section 6).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that attaches the camera to a target entity.
fort_attach_to_entity_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # Entity to attach to.
    var TargetEntity<native><public>:entity = external {}

    @editable
    # Modify the render location to attach to the target's location?
    var ShouldFollowTranslation<native><public>:logic = external {}

    @editable
    # Modify the render rotation to attach to the target's rotation?
    var ShouldFollowOrientation<native><public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `TargetEntity` `@editable` | `entity` | The entity to follow. |
| `ShouldFollowTranslation` `@editable` | `logic` | Whether to follow its position. |
| `ShouldFollowOrientation` `@editable` | `logic` | Whether to follow its rotation. |

## Related
- [camera_modifier](../../Verse/camera_modifier/README.md)
- [learn: follow camera](https://learn.gorosuke.net/en/input-camera/camera/follow-camera/)
