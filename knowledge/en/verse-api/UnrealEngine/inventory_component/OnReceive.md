# inventory_component.OnReceive

> Summary: inventory_component.OnReceive
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
OnReceive<override><native>(SceneEvent:scene_event):logic
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Consumed when SendDown / SendUp of an unrelated event on an entity with an inventory` → `sendDown(probe_event)=false sendUp(probe_event)=false itemsAfter=0`
