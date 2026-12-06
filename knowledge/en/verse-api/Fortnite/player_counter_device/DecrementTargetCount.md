# player_counter_device.DecrementTargetCount

> Summary: Decrements *Target Player Count* by `1`. Immediately triggers a new comparison.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Decrements *Target Player Count* by `1`. Immediately triggers a new comparison.
DecrementTargetCount<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `DecrementTargetCount from targets 0 and 2` → `0-1=0 2-1=1`

## Notes
- Decreasing when the target is 0 left it at 0.
