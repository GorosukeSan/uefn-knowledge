# easing_function

> Summary: The base class of the easing curves that shape a movement's speed.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## When to use it
Use this type for a function or field that accepts any easing. `Easing` of `keyframed_movement_delta` has this type too. What you pass is a concrete class such as `ease_out_cubic_bezier_easing_function{}`; the table in [Easing](../Easing/README.md) helps you choose.

## How to use it
This function changes a light's brightness and lets the caller choose the easing.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# Seconds must be greater than 0
FadeLight<public>(Light:sphere_light_component, Target:float, Seconds:float, Curve:easing_function)<suspends>:void =
    StartIntensity := Light.Intensity
    StartTime := GetSimulationElapsedTime()
    var Progress:float = 0.0
    loop:
        set Progress = Min(1.0, (GetSimulationElapsedTime() - StartTime) / Seconds)
        set Light.Intensity = Lerp(StartIntensity, Target, Curve.Evaluate(Progress))
        if (Progress >= 1.0):
            break
        Sleep(0.0)
```

Pass `Evaluate` the share of the time that has passed, from 0 to 1. It returns how far along the movement is at that point.

## Behavior and notes
- A value outside 0 to 1 gives the value at the end. In v44.00, `linear_easing_function{}` returned 1.0 for 1.5.
- `Evaluate` cannot be called where code can fail, such as in an `if` condition. Store the result first, then use it in the condition.
- You cannot derive directly from this class to make your own easing.

## Declaration
```verse
# Base class for an animation easing function.
easing_function<native><public> := class<abstract><computes><epic_internal>:
    Evaluate<native><public>(Input:float):float
```

## Functions
| Function | Description |
| --- | --- |
| `Evaluate` | Takes the share of the time (0 to 1) and returns the progress. |

## Related
- [Easing](../Easing/README.md)
- [cubic_bezier_easing_function](../cubic_bezier_easing_function/README.md)
- [keyframed_movement_delta](../keyframed_movement_delta/README.md)
