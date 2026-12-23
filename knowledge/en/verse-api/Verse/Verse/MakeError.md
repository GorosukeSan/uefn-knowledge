# Verse.MakeError

> Summary: Verse.MakeError
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
MakeError<public>(Result:error_type where error_type:type)<computes>:result(false, error_type) = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Behavior in the editor
- v44.00: `GetSuccess / GetError with MakeError(probe_error{Code := 3})` → `success=fail error=3`
- v44.00: `Read MakeSuccess / MakeError values with both GetSuccess and GetError (does only one succeed?)` → `success: get=5 err=fail | error: get=fail err=bad`

## Example
```verse
Divide(A:int, B:int)<computes>:result(int, string) =
    if (Q := Quotient[A, B]) then MakeSuccess(Q)
    else MakeError("division by zero")
```
