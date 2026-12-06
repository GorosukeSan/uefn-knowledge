# tracker_device.IncreaseTargetValue

> Summary: Increases the target value for `Agent` by 1.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Increases the target value for `Agent` by 1.
IncreaseTargetValue<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Assign → IncreaseTargetValue(P) → GetTarget` → `target=10->11`
