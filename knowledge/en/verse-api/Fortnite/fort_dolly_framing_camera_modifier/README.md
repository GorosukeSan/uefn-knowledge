# fort_dolly_framing_camera_modifier

> Summary: Camera modifier that frames a target by moving along a sideways rail (left/right relative to the camera transform) and optionally also up and down.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CanMoveHorizontally` `@editable` | `CanMoveHorizontally<native><public>:logic = external {}` | Whether the dolly can move horizontally. |
| `CanMoveVertically` `@editable` | `CanMoveVertically<native><public>:logic = external {}` | Whether the dolly can move vertically. |

## Behavior summary
- When `Evaluate` is called from Verse, the input camera_state is returned unchanged (verified (v44.00, in the editor): no fort_* modifier had any effect in 2 ways, calling it directly and calling it stacked on the generic `modifier_stack(camera_state)`). Native modifiers are thought to work only inside the camera system (when the director evaluates them) (Unverified: not checked on screen by stacking them on a camera).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `dolly: set a target ahead to the right in TargetEntities, Evaluate with ideal framing from the first time (input BasePos)` → `targets=1 dead=0.100000 delta=(0.000000,0.000000,0.000000) rot=(yaw=0.000000,pitch=0.000000,roll=0.000000)`
- Partially verified (v44.00, in the editor): `dolly framing in the same setup (movable both horizontally and vertically)` → `start=(378,-101,13)y0p0 moved: (378,-101,13)y0p0 (378,-101,13)y0p0 (251,37,0)y0p0 (-55,114,0)y0p0 (-158,139,0)y0p0 (-212,153,0)y0p0 (-220,155,0)y0p0 (-221,155,0)y0p0 (-221,155,0)y0p0 (-221,155,0)y0p0 (-221,155,0)y0p0 (-221,155,0)y0p0 settled=(-221,155,0)y0p0`
- Verified (v44.00, in the editor; GetGlobalViewTransform and the screen): a character running sideways was followed by moving the camera sideways without changing its orientation. Overview → SceneGraphCameras
