# fort_camera_value_interpolation_settings

> Summary: A camera value interpolator allows a camera modifier to control how a given value is interpolated to a given target.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A camera value interpolator allows a camera modifier to control how a given value is interpolated to a given target.
fort_camera_value_interpolation_settings<native><public> := class<concrete>:
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Make 6 kinds of interpolation settings and check the kind and defaults by casting` → `base=base pop=pop accel=accel(a=1.000000,d=1.000000,max=10.000000) damper=damper(1.000000) iir=IIR diir=doubleIIR`
- Partially verified (v44.00, in the editor): there is a table comparing, every 0.1 seconds, the motion of each interpolation applied to the boom arm length. Overview → SceneGraphCameras
