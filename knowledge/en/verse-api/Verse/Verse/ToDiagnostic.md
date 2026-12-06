# Verse.ToDiagnostic

> Summary: Converts any Verse value into an opaque diagnostic message.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Converts any Verse value into an opaque diagnostic message.
ToDiagnostic<native><public>(Value:any)<reads>:diagnostic
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ToDiagnostic of vector3, an array and a string, and Print with string and +` → `printed` — look at what appeared on the `VRX|B23|diag-` line of the log
