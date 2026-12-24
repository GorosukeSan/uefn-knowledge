# fort_panning_framing_camera_modifier

> Summary: A camera part that stays in place and turns to keep a target on screen.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
Use it for a broadcast view from the stands or a security camera that tracks someone. To follow from the side without turning, use [fort_dolly_framing_camera_modifier](../fort_dolly_framing_camera_modifier/README.md).

## How to use it
```verse
# Target is the character's entity. Turns left and right only
fort_panning_framing_camera_modifier:
    TargetEntities := map{Target => 1.0}
    CanPitch := false
```

Adding this one part to a camera placed in the level is enough. If the view bobbing with every jump bothers you, set `CanPitch` to `false` as above. Where to hold the target and how quickly to follow are in the [shared settings](../fort_base_framing_camera_modifier/README.md).

## Behavior and notes
- In v44.00, following a character running sideways, the camera stayed in place and turned as far as 91 degrees. The closer the target passes, the more it has to turn, so place the camera away from the path.
- When the target teleported, the camera took a little under a second to catch up with the default settings (v44.00).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that frames a target by rotating in place.
fort_panning_framing_camera_modifier<native><public> := class<concrete>(fort_base_framing_camera_modifier):
    @editable
    # Whether the camera can rotate laterally (yaw).
    CanYaw<native><public>:logic = external {}

    @editable
    # Whether the camera can rotate vertically (pitch).
    CanPitch<native><public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CanYaw` `@editable` | `logic` | Whether it turns left and right. |
| `CanPitch` `@editable` | `logic` | Whether it turns up and down. |

## Related
- [fort_base_framing_camera_modifier](../fort_base_framing_camera_modifier/README.md)
- [camera_modifier](../../Verse/camera_modifier/README.md)
