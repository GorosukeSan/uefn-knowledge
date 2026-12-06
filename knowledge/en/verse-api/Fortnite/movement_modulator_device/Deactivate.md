# movement_modulator_device.Deactivate

> Summary: Removes the movement effect from `Agent`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Removes the movement effect from `Agent`.
Deactivate<public>(Agent:agent)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
