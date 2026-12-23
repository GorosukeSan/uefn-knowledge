# SpatialMath.ToString

> Summary: Makes a `string` representation of `rotation` in axis/degrees format with a right-handed sign convention. `ToString(MakeRotationRadians(vector3{Left:=0.0, Up:=0.0, Forward:=1.0}, PiFloat/2.0))` produces the string: `"{Axis = {Left=0.000000, Up=0.000000, Forward=1.000000}, Angle = 90.000000}"`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Makes a `string` representation of `rotation` in axis/degrees format with a right-handed sign convention.
# `ToString(MakeRotationRadians(vector3{Left:=0.0, Up:=0.0, Forward:=1.0}, PiFloat/2.0))` produces the string: `"{Axis = {Left=0.000000, Up=0.000000, Forward=1.000000}, Angle = 90.000000}"`.
(/Verse.org/SpatialMath:)ToString<public>(Rotation:rotation)<reads>:string = external {}

# Makes a `string` representation of `InTransform` where the result is on the form.
# `"{Translation = {ToString(`InTransform.Translation`)}, Rotation = {ToString(`InTransform.Rotation`)}, Scale = {ToString(`InTransform.Scale`)}}".
(/Verse.org/SpatialMath:)ToString<public>(InTransform:transform)<reads>:string = external {}

# Makes a `string` representation of `V`.
(/Verse.org/SpatialMath:)ToString<public>(V:vector3)<reads><predicts>:string = external {}
```

- Overloads: 3

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- The order is Forward → Left → Up (different from the field declaration order Left, Up, Forward).
- The number is the same as the float string conversion, with 6 decimal places (1e-7 is `0.000000`, 123456789.125 is `123456789.125000`). NaN and Inf are `NaN`, `Inf`, and `-Inf`.
- The example `"{Axis = {Left=0.000000, Up=0.000000, Forward=1.000000}, Angle = 90.000000}"` in the digest description of the rotation version **differs** from the actual output. The actual output is `{Axis = {Forward = 0.000000, Left = 0.000000, Up = 1.000000}, Angle = 90.000000}` (from Forward, with spaces before and after `=`).
- The string of `IdentityRotation()` is `{Axis = {Forward = -1.000000, Left = 0.000000, Up = 0.000000}, Angle = 0.000000}` (the axis at angle 0 is −Forward). For details of rotation, see [rotation](../rotation/README.md).
- The effect is `<reads>` for all three.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ToString of vector3 and transform{}` → `v={Forward = 3.000000, Left = 1.000000, Up = 2.000000} t={Translation = {Forward = 0.000000, Left = 0.000000, Up = 0.000000}, Rotation = {Axis = {Forward = -1.000000, Left = 0.000000, Up = 0.000000}, Angle = 0.000000}, Scale = {Forward = 1.000000, Left = 1.000000, Up = 1.000000}}`

## Notes
- When you want to see fine values in the log, note that they are rounded to 6 digits (take the difference to enlarge it before displaying).
- `/UnrealEngine.com` version: [UnrealEngine/SpatialMath/ToString](../../UnrealEngine/SpatialMath/ToString.md) (in the X/Y/Z form).

## Example
```verse
using { /Verse.org/SpatialMath }

Describe(V:vector3, T:transform)<reads>:string =
    "pos={ToString(V)} tf={ToString(T)}"   # "{V}" と書いても同じ文字列
```
