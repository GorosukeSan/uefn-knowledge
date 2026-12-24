# ease_in_cubic_bezier_easing_function

> Summary: The curve that starts slowly and gets faster toward the end.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## When to use it
Use it for movement that ends at full speed: a falling ceiling, a rocket taking off, or something leaving the screen.

## How to use it
```verse
# A heavy ceiling comes down
Step := keyframed_movement_delta:
    Transform := transform{Translation := vector3{Up := -400.0}, Scale := vector3{}}
    Duration := 0.8
    Easing := ease_in_cubic_bezier_easing_function{}
```

## Behavior and notes
- It stops dead at its fastest point. A thud or a shake on `FinishedEvent` makes the stop convincing. It does not suit things that should stop gently.
- Progress at a quarter, half and three quarters of the time was 0.09, 0.32 and 0.62 (v44.00).

## Declaration
```verse
# `EaseIn` animations start slow, then speed up towards the end.
ease_in_cubic_bezier_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
    X0<override>:float = external {}

    Y0<override>:float = external {}

    X1<override>:float = external {}

    Y1<override>:float = external {}
```

## Related
- [ease_out_cubic_bezier_easing_function](../ease_out_cubic_bezier_easing_function/README.md)
- [Choosing a curve](../Easing/README.md)
