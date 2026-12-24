# ease_cubic_bezier_easing_function

> Summary: The curve that gets going quickly and slows down over a longer stretch.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## When to use it
It suits things that move in response to a player. It covers 80% of the way in half the time, so it feels immediate, yet stops softly. It is the same curve as `ease` in CSS.

## How to use it
```verse
# A lever that drops when the button is pressed
Step := keyframed_movement_delta:
    Transform := transform{Translation := vector3{Up := -20.0}, Scale := vector3{}}
    Duration := 0.3
    Easing := ease_cubic_bezier_easing_function{}
```

## Behavior and notes
- The similarly named [ease_in_out_cubic_bezier_easing_function](../ease_in_out_cubic_bezier_easing_function/README.md) is symmetric. This one starts faster, so going and returning look different. Use the symmetric one for movement back and forth.
- Progress at a quarter, half and three quarters of the time was 0.41, 0.80 and 0.96 (v44.00).

## Declaration
```verse
# `Ease` animations start slowly, speed up, then end slowly. The speed of the animation is slightly slower at the end than the start.
ease_cubic_bezier_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
    X0<override>:float = external {}

    Y0<override>:float = external {}

    X1<override>:float = external {}

    Y1<override>:float = external {}
```

## Related
- [Choosing a curve](../Easing/README.md)
