# cubic_bezier_easing_function.Evaluate

> Summary: cubic_bezier_easing_function.Evaluate
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
Evaluate<native><override>(Input:float):float
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Evaluate EaseIn / EaseOut at 0.5, and EaseIn at 1.5 and -0.5` → `in=0.315357 out=0.684643 in(1.5)=1.000000 in(-0.5)=0.000000`
- Partially verified (v44.00, in the editor): `Another way to build: do not use the default control points, and override the derived class's control points (X0..Y1). Evaluate out-of-range control points and (0,0,1,1) inside and outside the range` → `class overshoot(0.3,-2,0.7,3): @-0.5=0.000000 @0=0.000000 @0.25=-0.388026 @1=1.000000 @1.5=1.000000 @0.1=-0.419776 @0.9=1.419776 | class (0,0,1,1): @-0.5=0.000000 @0=0.000000 @0.25=0.250000 @1=1.000000 @1.5=1.000000`
- Partially verified (v44.00, in the editor): `A different derived class: Evaluate linear / ease / easeOut / easeInOut at -0.5 / 0 / 0.25 / 1 / 1.5` → `linear: @-0.5=0.000000 @0=0.000000 @0.25=0.250000 @1=1.000000 @1.5=1.000000 | ease: @-0.5=0.000000 @0=0.000000 @0.25=0.408511 @1=1.000000 @1.5=1.000000 | easeOut: @-0.5=0.000002 @0=0.000002 @0.25=0.378138 @1=1.000000 @1.5=1.000000 | easeInOut: @-0.5=0.000000 @0=0.000000 @0.25=0.129162 @1=1.000000 @1.5=1.000000`

## Notes
- The input is clamped to 0–1 (1.5 gives the same output as 1, and -0.5 the same as 0). The output does not always stay within 0–1, and if the control points stick out, a value outside the range is returned even for an input within 0–1. For EaseIn at 1.5, the result splits between becoming 1 and becoming 0.

## Example
```verse
using { /Verse.org/SceneGraph/KeyframedMovement }

Midpoint(E:cubic_bezier_easing_function):float =
    E.Evaluate(0.5)
```
