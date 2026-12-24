# cubic_bezier_easing_function

> Summary: The base class of easings shaped by four numbers. It works like `cubic-bezier` in CSS and lets you make your own easing.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## When to use it
Use it when the five ready-made easings ([how to choose](../Easing/README.md)) are not enough, for example for a movement that goes a little too far and comes back.

## How to use it
You cannot create this class directly or derive from it. Instead, write your own `X0` to `Y1` when you create one of the ready-made easings. In this example a sign shoots up, goes slightly too far and settles.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Put this on the same entity as keyframed_movement_component
# For an entity that enters the scene once. If you remove it and add it back, it rises again
pop_up_sign_component<public> := class<final_super>(component):
    @editable
    RiseCentimeters:float = 200.0

    @editable
    RiseSeconds:float = 0.5

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            # Y0 is above 1, so it goes a little too far and comes back
            Overshoot := ease_out_cubic_bezier_easing_function{X0 := 0.34, Y0 := 1.56, X1 := 0.64, Y1 := 1.0}
            Change := transform{Translation := vector3{Up := RiseCentimeters}, Scale := vector3{}}
            Step := keyframed_movement_delta:
                Transform := Change
                Duration := RiseSeconds
                Easing := Overshoot
            Mover.SetKeyframes(array{Step}, oneshot_keyframed_movement_playback_mode{})
            Mover.Play()
```

Since all four are written, any ready-made class works, not only `ease_out_cubic_bezier_easing_function`. You can pick the numbers visually with a web tool for CSS easings.

## Behavior and notes
- A time outside 0 to 1 gives the same value as 0 or 1 (v44.00).
- The result does not always stay between 0 and 1. In v44.00, `(0.3, -2.0, 0.7, 3.0)` gave -0.39 at 0.25 and 1.42 at 0.9. When using it for brightness or opacity, limit the result as well.

## Declaration
```verse
@ignore_constructor_access_specifier
# Cubic bezier easing function. See CubicBezierEasingFunctions for some basic easing values.
cubic_bezier_easing_function<native><public> := class<concrete><computes><epic_internal>(easing_function):
    X0<native><public>:float = external {}

    Y0<native><public>:float = external {}

    X1<native><public>:float = external {}

    Y1<native><public>:float = external {}

    Evaluate<native><override>(Input:float):float
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `X0` / `Y0` | `float` | The first control point. It shapes the start. |
| `X1` / `Y1` | `float` | The second control point. It shapes the end. |

## Functions
| Function | Description |
| --- | --- |
| `Evaluate` | Takes the share of the time (0 to 1) and returns the progress. It cannot be called in an `if` condition. |

## Related
- [Easing](../Easing/README.md)
- [easing_function](../easing_function/README.md)
