# fort_set_translation_camera_modifier

> Summary: A camera part that replaces the camera's position with a set one. The rotation stays as it is.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
Use it to move a follow camera to a set place for a moment, or to change where the view is drawn from without moving the camera's entity. For a camera that never moves, placing its entity there is enough.

## How to use it
```verse
# In world coordinates
fort_set_translation_camera_modifier{Translation := vector3{Left := 0.0, Up := 800.0, Forward := -400.0}}
```

The position from earlier parts is discarded, so adding this after a following part stops the following. Later parts start from this position. A [fort_offset_camera_modifier](../fort_offset_camera_modifier/README.md) added after it shifts from the set place.

To set the direction too, add [fort_set_rotation_camera_modifier](../fort_set_rotation_camera_modifier/README.md). To face a target, add [fort_panning_framing_camera_modifier](../fort_panning_framing_camera_modifier/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that sets the camera's translation, replacing whatever the camera state arrived with rather than offsetting it. The translation is always in global-space.
fort_set_translation_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # The global-space translation to set on the camera.
    var Translation<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Translation` `@editable` | `vector3` | Where the view is drawn from (world coordinates, cm). |

## Related
- [camera_modifier](../../Verse/camera_modifier/README.md)
