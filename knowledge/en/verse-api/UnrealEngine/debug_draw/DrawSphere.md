# debug_draw.DrawSphere

> Summary: Draws a sphere at the named location, and using the provided draw parameters.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## Declaration
```verse
# Draws a sphere at the named location, and using the provided draw parameters.
DrawSphere<native><public>(Center:(/Verse.org/SpatialMath:)vector3, ?Radius:float = external {}, ?Color:color = external {}, ?NumSegments:int = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

# Draws a sphere at the named location, and using the provided draw parameters.
DrawSphere<public>(Center:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Radius:float = external {}, ?Color:color = external {}, ?NumSegments:int = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Call DrawSphere / Line / Text / Box / Arrow of debug_draw, then Hide / Show / ClearChannel / Clear, in order` → `no error`

## Example
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SpatialMath }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

my_channel := class(debug_draw_channel){}


Run():void =
    Draw := debug_draw{Channel := my_channel}
    # 半径 100 の球を 5 秒だけ描く
    Draw.DrawSphere(vector3{Forward := 0.0, Left := 0.0, Up := 100.0}, ?Radius := 100.0, ?DrawDurationPolicy := debug_draw_duration_policy.FiniteDuration, ?Duration := 5.0)
```
