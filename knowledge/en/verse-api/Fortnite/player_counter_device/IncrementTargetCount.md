# player_counter_device.IncrementTargetCount

> Summary: Increments *Target Player Count* by `1`. Immediately triggers a new comparison.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Increments *Target Player Count* by `1`. Immediately triggers a new comparison.
IncrementTargetCount<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IncrementTargetCount → GetTargetCount` → `target=2->3`
