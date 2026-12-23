# fort_panning_framing_camera_modifier

> Summary: Camera modifier that frames a target by rotating in place.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CanYaw` `@editable` | `CanYaw<native><public>:logic = external {}` | Whether the camera can rotate laterally (yaw). |
| `CanPitch` `@editable` | `CanPitch<native><public>:logic = external {}` | Whether the camera can rotate vertically (pitch). |

## Behavior summary
- When `Evaluate` is called from Verse, the input camera_state is returned unchanged (verified (v44.00, in the editor): no fort_* modifier had any effect in 2 ways, calling it directly and calling it stacked on the generic `modifier_stack(camera_state)`). Native modifiers are thought to work only inside the camera system (when the director evaluates them) (Unverified: not checked on screen by stacking them on a camera).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of fort_panning_framing_camera_modifier{}` → `panning init=t ideal=(0.500000,0.500000) damp=10.000000 low=none reengage=1.000000 disengage=1.000000 anticip=0.000000 dead=(0.200000,0.200000,0.200000,0.200000) soft=(0.050000,0.050000,0.050000,0.050000) targets=0 yaw=t pitch=t`
- Partially verified (v44.00, in the editor): `panning: target ahead to the right, Evaluate with ideal framing from the first time (input BasePos, yaw 0)` → `damp=5.000000 low=1.000000 delta=(0.000000,0.000000,0.000000) rot=(yaw=0.000000,pitch=0.000000,roll=0.000000)`
- Partially verified (v44.00, in the editor): `Follow an entity at Forward 800, Left 400 from a yaw 0 camera with panning framing → move the entity to Left -400` → `start=(-2975,-1999,3800)y-27p0 moved: (-2975,-1999,3800)y-27p0 (0,0,0)y-17p0 (0,0,0)y7p0 (0,0,0)y20p0 (0,0,0)y24p0 (0,0,0)y25p0 (0,0,0)y25p0 (0,0,0)y26p0 (0,0,0)y26p0 (0,0,0)y26p0 (0,0,0)y26p0 (0,0,0)y26p0 settled=(0,0,0)y26p0`
- Verified (v44.00, in the editor; GetGlobalViewTransform and the screen): a character running sideways was kept on screen by rotating yaw from 0 → 91 without moving the camera. Overview → SceneGraphCameras
