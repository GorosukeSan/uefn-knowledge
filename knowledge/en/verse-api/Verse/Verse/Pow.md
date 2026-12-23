# Verse.Pow

> Summary: Returns `A` to the power of `B`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns `A` to the power of `B`.
Pow<native><public>(A:float, B:float)<reads><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Pow(2,10), Pow(-8,1/3), Pow(0,0)` → `1024.000000 NaN 1.000000`

## Specification
```cpp
double Pow(double X, double Exponent)
{
    // Verse defines Pow(1, NaN) = 1; not every libm does.
    if (X == 1.0) { return 1.0; }
    return FMath::Pow(uLang::CMath::Extensionalize(X), Exponent);
}
```
- If the base is 1, the result is 1 regardless of the exponent (even NaN or Inf). Otherwise it is C's `pow`.
- The base is normalized from -0.0 to +0.0 by `Extensionalize`, so `Pow(-0.0, -1.0)` is **Inf**, not -Inf as in C's `pow`.
- Overflow gives Inf, and too small gives 0 (no error).

## Notes
- The cube root of a negative number does not come out with `Pow`. Write `Sgn(X) * Pow(Abs(X), 1.0 / 3.0)`.
- There is no integer power for int, so use `Pow(A, B * 1.0)` for an int exponent (int × float gives float), or multiply in a loop.

## Example
```verse
PowInt(A:float, B:int)<reads>:float = Pow(A, B * 1.0)
```
