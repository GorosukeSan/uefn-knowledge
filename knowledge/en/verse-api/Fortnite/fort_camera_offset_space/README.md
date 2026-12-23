# fort_camera_offset_space

> Summary: fort_camera_offset_space
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
fort_camera_offset_space<native><public> := enum<open>:
    CameraSpace
    PivotSpace
    GlobalSpace
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior summary
- `<native><public>`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Name the 3 values of fort_camera_offset_space with case and compare with =` → `camera=CameraSpace pivot=PivotSpace global=GlobalSpace eq=f`
- Partially verified (v44.00, in the editor): `offset (Left 50, Up 25, Forward 100, yaw 30) on a yaw 90 camera in CameraSpace / PivotSpace / GlobalSpace` → `camera=(-100,25,50)y120p0 pivot=(-100,25,50)y120p0 global=(50,25,100)y120p0`
- Partially verified (v44.00, in the editor): the difference between CameraSpace and PivotSpace when stacked after the boom arm could not be determined because view readings did not settle (still unverified). GlobalSpace shifted toward the world Forward.
