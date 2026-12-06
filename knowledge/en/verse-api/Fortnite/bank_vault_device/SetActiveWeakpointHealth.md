# bank_vault_device.SetActiveWeakpointHealth

> Summary: Set active weakpoint's health. Setting it to `0.0` will destroy the weakpoint. Clamps to maximum of WeakpointMaxHealth.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set active weakpoint's health. Setting it to `0.0` will destroy the weakpoint. Clamps to maximum of WeakpointMaxHealth.
SetActiveWeakpointHealth<override>(NewHealth:float):void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Start → Pause → SetActiveWeakpointHealth(50) / (max + 100)` → `set50=50.000000 setOverMax=750.000000 max=750.000000`
