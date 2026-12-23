# Verse.MakeSuccess

> Summary: Verse.MakeSuccess
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
MakeSuccess<public>(Result:success_type where success_type:type)<computes>:result(success_type, false) = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Put MakeSuccess(5) in a result(int, probe_error) and GetSuccess / GetError` → `success=5 error=fail`
- Verified (v44.00, in the editor; only one of GetSuccess and GetError succeeds, and the value matches what was passed): `Read MakeSuccess / MakeError values with both GetSuccess and GetError (does only one succeed?)` → `success: get=5 err=fail | error: get=fail err=bad`

## Example
```verse
ParseNumber(S:string)<computes>:result(int, string) =
    if (S = "1") then MakeSuccess(1)
    else MakeError("not a number")
```
