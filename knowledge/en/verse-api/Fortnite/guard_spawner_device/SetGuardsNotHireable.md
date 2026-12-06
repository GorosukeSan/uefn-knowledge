# guard_spawner_device.SetGuardsNotHireable

> Summary: Prevents guards from being hired.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Prevents guards from being hired.
SetGuardsNotHireable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetGuardsHireable → SetGuardsNotHireable → CanBeHired` → `canBeHired false->false`
