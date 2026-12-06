# description_component.OnEndSimulation

> Summary: description_component.OnEndSimulation
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Presentation`

## Declaration
```verse
OnEndSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `State and value after RemoveFromEntity, and whether GetComponent finds it` → `afterRemove(inScene=false simulating=false) desc="probe description" found=false`
