# guard_spawner_device.SetName

> Summary: Sets the name of the guard in the hire the guard conversation and elimination feed.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the name of the guard in the hire the guard conversation and elimination feed.
SetName<public>(InText:message):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetName("ProbeGuard") → GetName` → `before= after=ProbeGuard`
