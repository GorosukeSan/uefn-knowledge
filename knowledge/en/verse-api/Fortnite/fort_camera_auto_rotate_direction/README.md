# fort_camera_auto_rotate_direction

> Summary: fort_camera_auto_rotate_direction
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
fort_camera_auto_rotate_direction<native><public> := enum<open>:
    Facing
    Movement
    MovementOrFacing
    GlobalForward
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Name the 4 values of fort_camera_auto_rotate_direction with case and compare with =` → `facing=Facing movement=Movement both=MovementOrFacing global=GlobalForward eq=f`
- Verified (v44.00, in the editor; GetGlobalViewTransform and the screen): for all 4 types, the boom arm view did not rotate with respect to a running character (input was ApplyInput).
