# linear_easing_function

> Summary: The curve for moving at the same speed from start to finish.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## When to use it
Use it for mechanical movement, such as conveyor belts, turning gears or clock hands. It also suits a path of several keyframes that should not slow down at each one.

It is the curve you get when you leave out `Easing` in `keyframed_movement_delta`. To speed up or slow down, name another curve ([choosing a curve](../Easing/README.md)).

## How to use it
```verse
Step := keyframed_movement_delta:
    Transform := transform{Translation := vector3{Left := 500.0}, Scale := vector3{}}
    Duration := 4.0
    Easing := linear_easing_function{}
```

## Behavior and notes
- Doors and lifts look jerky with it, both when they start and when they stop. For back-and-forth movement that players watch, [ease_in_out_cubic_bezier_easing_function](../ease_in_out_cubic_bezier_easing_function/README.md) looks more natural.

## Declaration
```verse
# `Linear` animations move at a constant speed.
linear_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
    X0<override>:float = external {}

    Y0<override>:float = external {}

    X1<override>:float = external {}

    Y1<override>:float = external {}
```

## Related
- [SetKeyframes](../keyframed_movement_component/SetKeyframes.md)
