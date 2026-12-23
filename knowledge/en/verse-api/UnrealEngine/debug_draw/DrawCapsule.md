# debug_draw.DrawCapsule

> Summary: Draws a capsule at the named location, and using the provided draw parameters.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## Declaration
```verse
# Draws a capsule at the named location, and using the provided draw parameters.
DrawCapsule<native><public>(Center:(/Verse.org/SpatialMath:)vector3, Rotation:(/Verse.org/SpatialMath:)rotation, ?Height:float = external {}, ?Radius:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

# Draws a capsule at the named location, and using the provided draw parameters.
DrawCapsule<public>(Center:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, ?Height:float = external {}, ?Radius:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `DrawCapsule with height 200 and radius 40` → `no error`

## Example
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SpatialMath }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

my_channel := class(debug_draw_channel){}


Run():void =
    Draw := debug_draw{Channel := my_channel}
    Draw.DrawCapsule(vector3{Forward := 0.0, Left := 0.0, Up := 100.0}, MakeRotationDegrees(vector3{Forward := 0.0, Left := 0.0, Up := 1.0}, 45.0), ?Height := 180.0, ?Radius := 40.0)
```
