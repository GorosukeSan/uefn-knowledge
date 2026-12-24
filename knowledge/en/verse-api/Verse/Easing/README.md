# Easing

> Summary: Functions that turn time running from 0 to 1 into progress with acceleration and deceleration. They give character to things you move yourself every frame.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse/Easing`

## When to use it
Use them for values you animate yourself because [keyframed_movement_component](../keyframed_movement_component/README.md) cannot, such as colors, UI positions or movements that overshoot and settle. To move an entity, it is easier to pass the same curve to `Easing` of `keyframed_movement_delta`.

All of these functions are experimental (`@experimental`) and cannot be used in a published island. There, use `Evaluate` on the class with the same curve instead (see the table below).

## How to use it
This item grows slightly too large as it appears, then settles at its normal size.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }
using { /Verse.org/Verse/Easing }

pop_in_component<public> := class<final_super>(component):

    @editable
    GrowSeconds:float = 0.4

    OnSimulate<override>()<suspends>:void =
        # The second value is above 1, so the curve overshoots
        Curve := CubicBezier(0.34, 1.56, 0.64, 1.0)
        FullSize := Entity.GetLocalTransform()
        StartTime := GetSimulationElapsedTime()
        var Progress:float = 0.0
        loop:
            set Progress = Min(1.0, (GetSimulationElapsedTime() - StartTime) / GrowSeconds)
            NewTransform := transform:
                Translation := FullSize.Translation
                Rotation := FullSize.Rotation
                Scale := FullSize.Scale * Curve(Progress)
            Entity.SetLocalTransform(NewTransform)
            if (Progress >= 1.0):
                break
            Sleep(0.0)
```

Time is capped at 1 with `Min` before it goes into the curve. The last step passes exactly 1, so the item ends at its exact size.

### Choosing a curve
The number is how far the movement has come when half the time has passed (v44.00).

| Function | At 0.5 | Good for | In a published island |
| --- | --- | --- | --- |
| `Linear` | 0.50 | Conveyor belts, clock hands | [linear_easing_function](../linear_easing_function/README.md) |
| `EaseIn` | 0.32 | Falling things, things leaving the screen | [ease_in_…](../ease_in_cubic_bezier_easing_function/README.md) |
| `EaseOut` | 0.68 | Things that rush in and stop | [ease_out_…](../ease_out_cubic_bezier_easing_function/README.md) |
| `EaseInOut` | 0.50 | Doors and lifts that go back and forth | [ease_in_out_…](../ease_in_out_cubic_bezier_easing_function/README.md) |
| `Ease` | 0.80 | UI that should respond at once | [ease_…](../ease_cubic_bezier_easing_function/README.md) |

Call the class version as `ease_out_cubic_bezier_easing_function{}.Evaluate(Progress)`. `Evaluate` cannot be called inside an `if` condition.

### Making your own curve
`CubicBezier` takes the same four values as `cubic-bezier` in CSS, so you can design a curve with a web tool and copy its numbers. `CubicBezier(0.42, 0.0, 0.58, 1.0)` gave the same values as `EaseInOut` (v44.00).

For your own curve on a published island, create one of the ready-made classes with your own control points ([cubic_bezier_easing_function](../cubic_bezier_easing_function/README.md)).

## Behavior and notes
- Keep the time between 0 and 1. In v44.00 `Linear` returned 1.5 for 1.5, and the other curves stopped at their end values. `EaseIn` alone sometimes went back to 0 at 1.5.
- `CubicBezier` can return values above 1 or below 0 even for times between 0 and 1. Clamp the result too when the value has a fixed range, such as opacity.

## Functions
| Function | Description |
| --- | --- |
| `Linear(Value:float):float` | Constant speed. |
| `Ease(Value:float):float` | Speeds up quickly, then slows down for longer. |
| `EaseIn(Value:float):float` | Starts slowly. |
| `EaseOut(Value:float):float` | Ends slowly. |
| `EaseInOut(Value:float):float` | Starts and ends slowly. |
| `CubicBezier(X1, Y1, X2, Y2)` | Makes and returns a curve function. |

## Related
- [Move doors and platforms smoothly](../../../uefn/06_Samples/TweenMove.md)
- [learn: how easing works](https://learn.gorosuke.net/en/verse-math/move/easing/)
