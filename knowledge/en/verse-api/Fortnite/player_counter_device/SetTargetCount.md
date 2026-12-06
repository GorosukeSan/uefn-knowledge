# player_counter_device.SetTargetCount

> Summary: Sets the number of players required for this counter to succeed. Immediately triggers a new comparison.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the number of players required for this counter to succeed. Immediately triggers a new comparison.
SetTargetCount<public>(Count:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTargetCount(3) → GetTargetCount, then restore` → `before=2 after=3`
