# ease_out_cubic_bezier_easing_function

> Summary: The curve that is fastest at the start and eases off before it stops.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## When to use it
Use it for things that arrive and settle into place: a podium rising from the floor, a sign coming down, or a marker entering the view.

## How to use it
```verse
# A podium rises from the floor
Step := keyframed_movement_delta:
    Transform := transform{Translation := vector3{Up := 150.0}, Scale := vector3{}}
    Duration := 1.2
    Easing := ease_out_cubic_bezier_easing_function{}
```

## Behavior and notes
- It goes from standing still to full speed at once, so on a platform with riders it looks like a sudden start.
- It is the exact reverse of [ease_in_cubic_bezier_easing_function](../ease_in_cubic_bezier_easing_function/README.md). Use this one for arriving and that one for leaving, and the two match.
- Progress at a quarter, half and three quarters of the time was 0.38, 0.68 and 0.91 (v44.00).

## Declaration
```verse
# `EaseOut` animations start fast, then slow down towards the end.
ease_out_cubic_bezier_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
    X0<override>:float = external {}

    Y0<override>:float = external {}

    X1<override>:float = external {}

    Y1<override>:float = external {}
```

## Related
- [Choosing a curve](../Easing/README.md)
