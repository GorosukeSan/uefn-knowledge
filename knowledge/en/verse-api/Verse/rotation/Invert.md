# rotation.Invert

> Summary: Makes a `rotation` by inverting `Rotation` such that `ApplyRotation(Rotation, Rotation.Invert())) = IdentityRotation`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@vm_no_effect_token
# Makes a `rotation` by inverting `Rotation` such that `ApplyRotation(Rotation, Rotation.Invert())) = IdentityRotation`.
(Rotation:rotation).Invert<native><public>()<reads><converges>:rotation
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates
- Extension function: call `X.Invert(...)` on a value of `rotation`

## Specification
- The axis direction flips, and the angle (`GetAngleDegrees`) does not change.
- `(A * B).Invert()` = `B.Invert() * A.Invert()`.
- The function `ApplyRotation` mentioned in the digest description is not in the digest of v43.12 (it can be read as `*`).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `The difference between R * R.Invert() and the identity rotation` → `0.000000`

## Notes
- The inverse of a combined rotation reverses the order (`B.Invert() * A.Invert()`).
- The relative rotation "from From to To" is `From.Invert() * To` (`From * relative = To`).

## Example
```verse
using { /Verse.org/SpatialMath }

# ワールドの向き V を、R のローカルの向きに直す
ToLocal(V:vector3, R:rotation)<reads>:vector3 = V * R.Invert()
```
