# Verse.ArcTan

> Summary: Inverse tangent. With two arguments, `ArcTan(Y, X)` gives the direction of a point as an angle.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
Use it for an arrow on a minimap, or to tell which way someone is from you.

(type-checked, v44.10)
```verse
using { /Verse.org/SpatialMath }

# Direction of To seen from From: 0 is forward, left is positive
GetHeadingDegrees(From:vector3, To:vector3)<reads>:float =
    Offset := To - From
    ArcTan(Offset.Left, Offset.Forward) * 180.0 / PiFloat
```

The result is in radians, greater than `-π` and up to `π`. Remember that `Y` comes first; swapping them gives a different direction.

## Behavior and notes
- For the same place, `ArcTan(0.0, 0.0)` returns `0.0`.
- `ArcTan(X)` with one argument turns a slope into an angle. It ranges from `-π/2` to `π/2`, so it cannot tell front from back.
- The angle above is measured from the world's forward direction. To measure from where a character faces, subtract that angle. If the result falls outside -180 to 180 degrees, add or subtract 360.

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the inverse tangent (arctangent) of `X` as a value in radians such that:`-PiFloat/2.0 <= ArcTan(x) <= PiFloat/2.0`.
ArcTan<native><public>(X:float)<reads><predicts>:float

@vm_no_effect_token
@rtfm_always_open
# Returns the angle in radians at the origin between a ray pointing to `(X, Y)` and the positive `X` axis such that `-PiFloat < ArcTan(Y, X) <= PiFloat`.
# Returns `0.0` if `X=0.0 and Y=0.0`.
ArcTan<native><public>(Y:float, X:float)<reads><predicts>:float
```

## Related
- [vector3](../vector3/README.md)
- [rotation](../rotation/README.md)
