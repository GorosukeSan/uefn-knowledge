# Verse.MakeError

> Summary: Verse.MakeError
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
MakeError<public>(Result:error_type where error_type:type)<computes>:result(false, error_type) = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetSuccess / GetError with MakeError(probe_error{Code := 3})` → `success=fail error=3`
- Verified (v44.00, in the editor; only one of GetSuccess and GetError succeeds, and the value matches what was passed): `Read MakeSuccess / MakeError values with both GetSuccess and GetError (does only one succeed?)` → `success: get=5 err=fail | error: get=fail err=bad`

## Example
```verse
Divide(A:int, B:int)<computes>:result(int, string) =
    if (Q := Quotient[A, B]) then MakeSuccess(Q)
    else MakeError("division by zero")
```
