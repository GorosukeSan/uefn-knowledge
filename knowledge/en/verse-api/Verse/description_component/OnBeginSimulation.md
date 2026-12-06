# description_component.OnBeginSimulation

> Summary: description_component.OnBeginSimulation
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Presentation`

## Declaration
```verse
OnBeginSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Before and after attaching a description_component with Name and so on to an entity` → `beforeAdd(inScene=false simulating=false) afterAdd(inScene=true simulating=true) name="probe name" short="probe short"`
