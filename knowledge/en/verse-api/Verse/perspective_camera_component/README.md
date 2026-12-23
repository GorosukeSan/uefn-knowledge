# perspective_camera_component

> Summary: Simple perspective camera.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Simple perspective camera.
perspective_camera_component<native><public> := class<final_super>(camera_component):
    @editable
    # Horizontal field of view in radians, specified for an aspect ratio of 16:9. This is then used to calculate an effective horizontal field of view for the display’s real aspect ratio.
    # If for example the screen is an ultrawide (21:9, or 32:9 being common ultrawide aspect ratios), then in practice the actual horizontal field of view will be wider.
    # This is known as the Hor+ view scaling method and is generally accepted to be the best solution for ultrawide displays.
    var FieldOfView<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `FieldOfView` `@editable` | `var FieldOfView<native><public>:float = external {}` | Horizontal field of view in radians, specified for an aspect ratio of 16:9. This is then used to calculate an effective horizontal field of view for the display |

## Behavior summary
- `FieldOfView` is in radians (horizontal field of view at 16:9). The default is 1.570796 (π/2 = 90 degrees) (verified (v44.00, in the editor)).
- Putting it into the player's director changed `GetViewLocation`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults when a perspective_camera_component is added to an entity` → `fov=1.570796 near=none`
- Partially verified (v44.00, in the editor): `Another way to build: initialize FieldOfView with π/3 and read it. Set degree-like 90, 1.0, and a negative value, and read them back (90 is out of range as radians)` → `init pi/3=1.047198 | set 90.0 (degree-like)=90.000000 | set 1.0=1.000000 | set -1.0=-1.000000`
- Partially verified (v44.00, in the editor): `A different observation: read before and after adding, on the second one of another entity, and see whether the difference from π/2 or 90 is 0` → `beforeAdd=1.570796 afterAdd=1.570796 minusHalfPi=0.000000 | second entity=1.570796 minusHalfPi=0.000000 | minus90=-88.429204`
- Partially verified (v44.00, in the editor): `set FieldOfView of perspective to 0 and 10 (out of range as radians) and read back` → `fov0=0.000000 fov10=10.000000`

## Notes
- The default FieldOfView is 1.570796 (π/2 radians), not degrees.
