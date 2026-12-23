# SpatialMath.operator'*'

> Summary: Apply a `PreRotation` to `PostRotation` as `v * PreRotation * PostRotation`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Apply a `PreRotation` to `PostRotation` as `v * PreRotation * PostRotation`.
(/Verse.org/SpatialMath:)operator'*'<native><public>(PreRotation:rotation, PostRotation:rotation)<reads><converges><predicts>:rotation

@vm_no_effect_token
# Makes a `vector3` by applying `Rotation` to `Vector`.
(/Verse.org/SpatialMath:)operator'*'<native><public>(Vector:vector3, Rotation:rotation)<reads><converges><predicts>:vector3

# Makes a `vector3` by applying `InTransform` to `InVector`.
(/Verse.org/SpatialMath:)operator'*'<public>(InVector:vector3, InTransform:transform)<reads><predicts>:vector3 = external {}

# Makes a `vector3` by component-wise multiplication of `Left` and `Right`.
(/Verse.org/SpatialMath:)operator'*'<public>(Left:vector3, Right:vector3)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by multiplying the components of `Left` by `Right`.
(/Verse.org/SpatialMath:)operator'*'<public>(Left:vector3, Right:float)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by multiplying the components of `Right` by `Left`.
(/Verse.org/SpatialMath:)operator'*'<public>(Left:float, Right:vector3)<computes><predicts>:vector3 = external {}
```

- Overloads: 6

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)
- `<computes>`: pure computation

## Specification
- List of vector3 operators:
| Operation | Left | Right | Result | Effect |
|---|---|---|---|---|
| `+` | vector3 | vector3 | Per-component sum | `<computes>` |
| `-` | vector3 | vector3 | Per-component difference | `<computes>` |
| `-` (prefix) | — | vector3 | Negates each component | `<computes>` |
| `*` | vector3 | vector3 | Component-wise product | `<computes>` |
| `*` | vector3 | float | Each component × the number | `<computes>` |
| `*` | float | vector3 | Number × each component | `<computes>` |
| `*` | vector3 | rotation | Rotates the vector | `<reads><converges>` |
| `*` | vector3 | transform | Scale → rotate → translate | `<reads>` |
| `*` | rotation | rotation | Composition of rotations | `<reads><converges>` |
| `/` | vector3 | float | Each component ÷ number | `<computes>` |
| `/` | vector3 | vector3 | Component-wise quotient | `<computes>` |
- For the rotation direction and composition order of `vector3 * rotation` and `rotation * rotation`, see [rotation](../rotation/README.md). With `MakeRotationDegrees(Up axis, 90.0)`, Forward turns toward +Left.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Composition order of Up90 and Left90, and (0,0,1) * transform (translation Up10, rotation Up90, scale 2)` → `AB={Forward = 0.000000, Left = 1.000000, Up = -0.000000} BA={Forward = 0.000000, Left = 0.000000, Up = -1.000000} vT={Forward = 0.000000, Left = 2.000000, Up = 10.000000}`

## Notes
- There is no `*` that combines two transforms. Apply them one after another with `(V * T1) * T2`.
- A component that should be 0 after a rotation may be displayed as `-0.000000` (floating-point error).

## Example
```verse
using { /Verse.org/SpatialMath }

# Up 軸まわりに 90 度回す（Forward → Left）
TurnLeft(V:vector3)<reads>:vector3 = V * MakeRotationDegrees(vector3{Up := 1.0}, 90.0)

# ローカル座標の点をワールドへ（拡大 → 回転 → 移動）
ToWorld(Local:vector3, T:transform)<reads>:vector3 = Local * T

Twice(V:vector3)<computes>:vector3 = V * 2.0          # 2 ではなく 2.0
```
