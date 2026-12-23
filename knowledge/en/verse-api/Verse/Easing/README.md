# Easing (module-level functions and values)

> Summary: Easing (module-level functions and values)
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse/Easing`

## Functions
| Function | Description (digest) |
| --- | --- |
| [CubicBezier](CubicBezier.md) | Make a cubic bezier interpolation function. |
| [Linear](Linear.md) | Linear interpolation function. `Linear` animations move at a constant speed. |
| [Ease](Ease.md) | Ease interpolation function. `Ease` animations start slowly, speed up, then end slowly. The speed of the animation is sl |
| [EaseIn](EaseIn.md) | Ease-in interpolation function. `EaseIn` animations start slow, then speed up towards the end. |
| [EaseOut](EaseOut.md) | Ease-out interpolation function. `EaseOut` animations start fast, then slow down towards the end. |
| [EaseInOut](EaseInOut.md) | Ease-in-out interpolation function. `EaseInOut` animations are similar to `Ease` but the start and end animation speed i |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Evaluate the 5 Easing functions at 0.25` → `linear=0.250000 ease=0.408511 in=0.093465 out=0.378138 inout=0.129162`
- Partially verified (v44.00, in the editor): `Out of range (1.5 / -0.5) and the ends (0 / 1)` → `linear(1.5)=1.500000 ease(-0.5)=0.000000 in(1.0)=1.000000 out(0.0)=0.000002`
- Partially verified (v44.00, in the editor): `Evaluate CubicBezier(0.42,0,0.58,1) and CubicBezier(0,0,1,1) and compare with EaseInOut` → `cb(0.42,0,0.58,1)@0.25=0.129162 @0.5=0.500000 | cb(0,0,1,1)@0.25=0.250000 | inout@0.25=0.129162`
- Partially verified (v44.00, in the editor): `Boundary inputs: evaluate Linear / Ease / EaseIn / EaseOut / EaseInOut at -0.5 / 0 / 1 / 1.5 (the five functions side by side with the same inputs)` → `@-0.5 lin=-0.500000 ease=0.000000 in=0.000000 out=0.000000 inout=0.000000 | @0 lin=0.000000 ease=0.000000 in=0.000000 out=0.000002 inout=0.000000 | @1 lin=1.000000 ease=1.000000 in=1.000000 out=1.000000 inout=1.000000 | @1.5 lin=1.500000 ease=1.000000 in=0.000000 out=1.000000 inout=1.000000`
- Partially verified (v44.00, in the editor): `Separate whether the output or the input is clamped: evaluate CubicBezier(0.3,-2,0.7,3), whose control points overshoot, inside the range (0.1 / 0.9) and outside (-0.5 / 1.5)` → `overshoot CubicBezier(0.3,-2,0.7,3): @-0.5=0.000000 @0=0.000000 @0.1=-0.419776 @0.9=1.419776 @1=1.000000 @1.5=1.000000`

## Specification

## Notes
- Out-of-range input is handled differently by each function. Linear returns 1.5 as 1.5, while the Ease functions turn -0.5 into 0.
