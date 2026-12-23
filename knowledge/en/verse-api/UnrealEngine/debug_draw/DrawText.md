# debug_draw.DrawText

> Summary: Draws a 3D text using the provided draw parameters.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## Declaration
```verse
# Draws a 3D text using the provided draw parameters.
DrawText<native><public>(Text:string, Position:(/Verse.org/SpatialMath:)vector3, ?Color:color = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {}, ?FontScale:float = external {}, ?DrawDropShadow:logic = external {})<transacts>:void

# Draws a 3D text using the provided draw parameters.
DrawText<public>(Text:string, Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Color:color = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {}, ?FontScale:float = external {}, ?DrawDropShadow:logic = external {})<transacts>:void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `DrawText with FontScale 2 and DrawText with an empty string` → `no error`

## Example
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SpatialMath }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

my_channel := class(debug_draw_channel){}


Run():void =
    Draw := debug_draw{Channel := my_channel}
    Draw.DrawText("spawn", vector3{Forward := 0.0, Left := 0.0, Up := 200.0}, ?Color := NamedColors.White, ?FontScale := 2.0)
```
