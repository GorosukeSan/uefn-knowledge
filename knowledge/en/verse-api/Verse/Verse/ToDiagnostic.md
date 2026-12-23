# Verse.ToDiagnostic

> Summary: Converts any Verse value into an opaque diagnostic message.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Converts any Verse value into an opaque diagnostic message.
ToDiagnostic<native><public>(Value:any)<reads><predicts>:diagnostic
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Verified (v44.10, in the editor): any value can be passed. class / entity / component show their real type name and location in the level, struct shows the type name and fields, and rational appears in the form `2/3`. The names of types not in the digest (such as `replication_component`) are also visible. `array{1, 2}` and `(1, 2)` are both `(1, 2)` and cannot be told apart (→ PlayerStandardInfo)
- Partially verified (v44.00, in the editor): `ToDiagnostic of vector3, an array and a string, and Print with string and +` → `printed`

## Example
```verse
using { /Verse.org/Verse }
LogValue(Label:string, V:any)<transacts>:void =
    Print(Label + ": " + ToDiagnostic(V))
```
