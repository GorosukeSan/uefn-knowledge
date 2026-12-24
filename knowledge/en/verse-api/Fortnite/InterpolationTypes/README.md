# InterpolationTypes (module)

> Summary: Five ready-made ways for a prop to speed up and slow down.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes`

## How to use it
Put one in `Interpolation` on a [keyframe_delta](../keyframe_delta/README.md). This is a press that starts slowly and slams down.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/SpatialMath }

PressMotion(Height:float):[]keyframe_delta =
    Slam := keyframe_delta:
        DeltaTransform := transform{Translation := vector3{Up := -Height}}
        Time := 0.4
        Interpolation := InterpolationTypes.EaseIn
    Return := keyframe_delta:
        DeltaTransform := transform{Translation := vector3{Up := Height}}
        Time := 2.0
        Interpolation := InterpolationTypes.EaseInOut
    array{Slam, Return}
```

As a starting point, try `EaseInOut` for platforms and doors that go back and forth, `EaseIn` for falling things and `EaseOut` for things that shoot out and settle. If you write nothing, it is `Linear`.

## Behavior and notes
Each step speeds up and slows down on its own. When you split a full turn into three steps, use `Linear`, or the prop seems to stop at every step.

To shape the curve yourself, use [cubic_bezier_parameters](../cubic_bezier_parameters/README.md).

## Values
| Name | Type | Description |
| --- | --- | --- |
| `Linear` | `cubic_bezier_parameters` | Constant speed |
| `Ease` | `cubic_bezier_parameters` | Slow, fast, then slow. The end is slightly slower than the start |
| `EaseIn` | `cubic_bezier_parameters` | Starts slowly and speeds up |
| `EaseOut` | `cubic_bezier_parameters` | Starts fast and slows down |
| `EaseInOut` | `cubic_bezier_parameters` | Slow at both ends, evenly |

## Related
- [keyframe_delta](../keyframe_delta/README.md)
- [cubic_bezier_parameters](../cubic_bezier_parameters/README.md)
- [animation_controller](../animation_controller/README.md)
