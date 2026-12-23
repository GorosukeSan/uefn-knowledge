# Verse.Clamp

> Summary: Constrains the value of `Val` between `A` and `B`. Robustly handles different argument orderings. Returns the median of `Val`, `A`, and `B`, such that comparisons with `NaN` operate as if `NaN > +Inf`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Constrains the value of `Val` between `A` and `B`. Robustly handles different argument orderings.
# Returns the median of `Val`, `A`, and `B`, such that comparisons with `NaN` operate as if `NaN > +Inf`.
Clamp<public>(Val:float, A:float, B:float)<computes><predicts>:float = external {}

@rtfm_always_open
# Constrains the value of `Val` between `A` and `B`. Robustly handles different argument orderings.
# Returns the median of `Val`, `A`, and `B`.
Clamp<native><public>(Val:int, A:int, B:int)<computes><predicts>:int
```

- Overloads: 2

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Clamp(5,0,3), Clamp(-1.0,0.0,1.0), Clamp(5,3,0)` → `int=3 float=0.000000 reversed=3`

## Specification
```verse
Clamp<public>(Val:float, A:float, B:float)<computes><predicts>:float :=
	Lo := Min(A, B)
	Hi := Max(A, B)
	return Min(Max(Val, Lo), Hi)
```
- Both are `<computes>`.

## Notes
- Even with A > B, it does not "lean toward B"; it sorts the range and then clamps (`Clamp(-1, 3, 0) = 0`).
- It cannot be used to "pull NaN to the end of a range". When NaN can arrive, reject it first with `X.IsFinite[]` (→ [IsFinite](../float/IsFinite.md)).

## Example
```verse
SafeAsin(X:float)<reads>:float = ArcSin(Clamp(X, -1.0, 1.0))
Smooth(From:float, To:float, T:float)<reads>:float = Lerp(From, To, Clamp(T, 0.0, 1.0))
```
