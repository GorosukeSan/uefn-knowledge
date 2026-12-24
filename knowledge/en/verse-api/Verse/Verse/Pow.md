# Verse.Pow

> Summary: Raises a number to a power. `Pow(2.0, 10.0)` is `1024.0`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
It gives you growth such as needing 1.2 times more experience with each level.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# 100 at level 1, then 1.2 times more each level
GetRequiredExperience(Level:int)<transacts>:int =
    if (Required := Round[100.0 * Pow(1.2, (Level - 1) * 1.0)]):
        Required
    else:
        100
```

There is no `int` version, so turn counts into a `float` as in `Level * 1.0` (v44.10).

## Behavior and notes
- It never fails. A negative number with a fractional power gives `NaN`, and so does `Pow(-8.0, 1.0 / 3.0)` meant as a cube root (v44.00). For the cube root of a negative number, use `Sgn(X) * Pow(Abs(X), 1.0 / 3.0)`.
- `Pow(0.0, 0.0)` is `1.0` (v44.00).
- With something that keeps growing, such as a level, the result gets huge quickly. Set an upper limit.

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns `A` to the power of `B`.
Pow<native><public>(A:float, B:float)<reads><predicts>:float
```

## Related
- [float](../float/README.md)
