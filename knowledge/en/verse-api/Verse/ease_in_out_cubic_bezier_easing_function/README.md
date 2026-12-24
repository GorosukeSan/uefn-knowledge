# ease_in_out_cubic_bezier_easing_function

> Summary: The symmetric curve that starts slowly and stops slowly.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## When to use it
It is the first choice for things that go back and forth in the scene, such as doors, lifts and moving platforms. Because it is symmetric, it looks the same played in reverse.

## How to use it
```verse
# A lift that carries people up
Step := keyframed_movement_delta:
    Transform := transform{Translation := vector3{Up := 600.0}, Scale := vector3{}}
    Duration := 3.0
    Easing := ease_in_out_cubic_bezier_easing_function{}
```

## Behavior and notes
- The curve applies to each keyframe. If you split a long path into many keyframes and use it on all of them, the entity nearly stops at each one. To pass through without slowing, use [linear_easing_function](../linear_easing_function/README.md) for the keyframes in between.
- Progress at a quarter, half and three quarters of the time was 0.13, 0.50 and 0.87 (v44.00).

## Declaration
```verse
# `EaseInOut` animations are similar to `Ease` but the start and end animation speed is symmetric.
ease_in_out_cubic_bezier_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
    X0<override>:float = external {}

    Y0<override>:float = external {}

    X1<override>:float = external {}

    Y1<override>:float = external {}
```

## Related
- [Move doors and platforms smoothly](../../../uefn/06_Samples/TweenMove.md)
- [Choosing a curve](../Easing/README.md)
