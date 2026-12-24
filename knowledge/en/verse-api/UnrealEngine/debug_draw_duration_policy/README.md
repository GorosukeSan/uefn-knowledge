# debug_draw_duration_policy

> Summary: How long something drawn with [debug_draw](../debug_draw/README.md) stays.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## How to use it
Pass it as `?DrawDurationPolicy`. Choose by what you want to see.

- `SingleFrame` for something moving that you redraw every frame
- `FiniteDuration` for a momentary event such as a hit
- `Persistent` for things that do not move, such as an area or a route

This leaves a point where something hit for two seconds.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SpatialMath }

hit_channel := class(debug_draw_channel){}

MarkHit(Position:vector3):void =
    Drawer := debug_draw{Channel := hit_channel}
    Drawer.DrawPoint(Position, ?Thickness := 10.0, ?DrawDurationPolicy := debug_draw_duration_policy.FiniteDuration, ?Duration := 2.0)
```

With `FiniteDuration`, give the number of seconds in `?Duration`.

## Declaration
```verse
# Enumerated presets for policies describing a desired draw duration.
debug_draw_duration_policy<native><public> := enum:
    SingleFrame
    FiniteDuration
    Persistent
```

## Values
| Value | Meaning |
| --- | --- |
| `SingleFrame` | One frame only |
| `FiniteDuration` | For the seconds in `?Duration` |
| `Persistent` | Until you clear it |

## Related
- [debug_draw](../debug_draw/README.md)
