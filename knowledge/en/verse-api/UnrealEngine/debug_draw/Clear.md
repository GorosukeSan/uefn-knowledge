# debug_draw.Clear

> Summary: Clears all debug draw from this debug_draw instance.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## Declaration
```verse
# Clears all debug draw from this debug_draw instance.
Clear<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Draw with Persistent and Clear x2, draw with debug_draw without a Channel and Clear` → `no error`

## Example
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SpatialMath }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

my_channel := class(debug_draw_channel){}


Run():void =
    Draw := debug_draw{Channel := my_channel}
    Draw.DrawPoint(vector3{Forward := 0.0, Left := 0.0, Up := 100.0}, ?DrawDurationPolicy := debug_draw_duration_policy.Persistent)
    # すべてのチャンネルの描画を消す
    Draw.Clear()
```
