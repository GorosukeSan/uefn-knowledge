# fort_dolly_framing_camera_modifier

> Summary: A camera part that keeps its direction and slides sideways or up and down to keep a target on screen.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
Use it for side scrollers or a camera that seems to run on rails. To keep the camera in one place, use [fort_panning_framing_camera_modifier](../fort_panning_framing_camera_modifier/README.md).

## How to use it
For a side scroller, place the camera beside the path and allow only horizontal movement. The height of the view does not change on jumps, so platforms are easier to judge.

```verse
# Target is the character's entity
fort_dolly_framing_camera_modifier:
    TargetEntities := map{Target => 1.0}
    CanMoveVertically := false
```

Horizontal and vertical are as seen from the camera. It does not move forward or back, so a target that moves away looks smaller. Where to hold the target is in the [shared settings](../fort_base_framing_camera_modifier/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that frames a target by moving along a sideways rail (left/right relative to the camera transform) and optionally also up and down.
fort_dolly_framing_camera_modifier<native><public> := class<concrete>(fort_base_framing_camera_modifier):
    @editable
    # Whether the dolly can move horizontally.
    CanMoveHorizontally<native><public>:logic = external {}

    @editable
    # Whether the dolly can move vertically.
    CanMoveVertically<native><public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CanMoveHorizontally` `@editable` | `logic` | Whether it moves sideways. |
| `CanMoveVertically` `@editable` | `logic` | Whether it moves up and down. |

## Related
- [fort_base_framing_camera_modifier](../fort_base_framing_camera_modifier/README.md)
- [camera_modifier](../../Verse/camera_modifier/README.md)
