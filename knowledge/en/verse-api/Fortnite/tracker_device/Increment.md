# tracker_device.Increment

> Summary: Increases the tracked value by *Amount to Change on Received Signal* for `Agent`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Increases the tracked value by *Amount to Change on Received Signal* for `Agent`.
Increment<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Assign → SetValue(P, 0) → Increment(P) ×2 → GetValue(P)` → `after2Increments=2`
