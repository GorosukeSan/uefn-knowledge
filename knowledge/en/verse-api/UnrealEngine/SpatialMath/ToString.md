# SpatialMath.ToString

> Summary: Makes a `string` representation of `rotation` in axis/degrees format with a left-handed sign convention. `ToString(MakeRotation(vector3{X:=1.0, Y:=0.0, Z:=0.0}, PiFloat/2.0))` produces the string: `"Axis: {x=1.000000,y=0.000000,z=0.000000} Angle: 90.000000"`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `string` representation of `rotation` in axis/degrees format with a left-handed sign convention.
# `ToString(MakeRotation(vector3{X:=1.0, Y:=0.0, Z:=0.0}, PiFloat/2.0))` produces the string: `"Axis: {x=1.000000,y=0.000000,z=0.000000} Angle: 90.000000"`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:string = external {}

# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<reads>:string = external {}

# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:string = external {}

# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:string = external {}
```

- Overloads: 4

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<computes>`: pure computation

## Specification
| Type | Expression | Example |
|---|---|---|
| vector3 | `"\{x={V.X},y={V.Y},z={V.Z}\}"` | `{x=1.000000,y=2.000000,z=3.000000}` |
| vector2 | `"\{x={V.X},y={V.Y}\}"` | `{x=1.000000,y=2.000000}` |
| vector2i | `"\{x={V.X},y={V.Y}\}"` | `{x=2,y=3}` |
| rotation | `"Axis: {Rotation.GetAxis()} Angle: {RadiansToDegrees(Rotation.GetAngle())}"` | `Axis: {x=0.000000,y=0.000000,z=1.000000} Angle: 90.000000` |
- Partially verified (v43.12, in the editor): vector2i `{x=2,y=3}`, rotation `Axis: {x=0.000000,y=0.000000,z=1.000000} Angle: 90.000000`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ToString of Yaw90` → `Axis: {x=0.000000,y=0.000000,z=1.000000} Angle: 90.000000`

## Notes
- For the same "90 degrees to the right", this gives `Axis: {…z=1…} Angle: 90`, while /Verse.org's [ToString](../../Verse/SpatialMath/ToString.md) gives `{Axis = {…Up = -1…}, Angle = 90}` (it uses the right-handed convention, so the axis sign is opposite). The format (`x=` and `Forward = `, and the spacing between separators) also differs.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Describe(R:rotation, V:vector3, C:vector2i)<reads>:string =
    "{ToString(R)} {ToString(V)} {ToString(C)}"
```
