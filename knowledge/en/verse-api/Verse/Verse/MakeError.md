# Verse.MakeError

> Summary: Verse.MakeError
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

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
