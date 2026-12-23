# Verse.Lerp

> Summary: Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite. Returns `From*(1 - Parameter) + To*Parameter`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
Lerp<native><public>(From:float, To:float, Parameter:float)<reads><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Lerp(0,10,0.25), Lerp(0,10,1.5)` → `2.500000 out=15.000000`

## Specification
- Unlike the form of `From + (To - From) * Parameter`, it does not create `To - From`, so even with `Lerp(1.0e308, -1.0e308, 0.5)` it gives 0 without overflowing.
- The declaration comment says "expects all arguments to be finite". Passing Inf gives NaN in `Inf * 0` (`Lerp(0.0, Inf, 0.0) = NaN`).

## Notes
- To keep a value within a range, use `Lerp(A, B, Clamp(T, 0.0, 1.0))`.
- The inverse (InverseLerp, which finds Parameter from a value) is not available for `/Verse.org/Verse` as of v43.12. Write `(V - A) / (B - A)` yourself.

## Example
```verse
Smooth(From:float, To:float, T:float)<reads>:float = Lerp(From, To, Clamp(T, 0.0, 1.0))
```
