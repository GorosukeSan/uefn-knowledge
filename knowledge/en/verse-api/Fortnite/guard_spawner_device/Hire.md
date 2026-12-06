# guard_spawner_device.Hire

> Summary: Hires guards to `Instigator`'s team.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Hires guards to `Instigator`'s team.
Hire<public>(Instigator:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn → SetGuardsHireable → subscribe to HiredEvent and Hire(P)` → `hiredEvents=1 agents=1`
