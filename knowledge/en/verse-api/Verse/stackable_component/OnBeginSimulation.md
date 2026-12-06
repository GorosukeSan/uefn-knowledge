# stackable_component.OnBeginSimulation

> Summary: stackable_component.OnBeginSimulation
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
OnBeginSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `State and default StackSize and MaxStackSize before and after attaching basic_stackable_component{} to an entity` → `beforeAdd(inScene=false simulating=false size=1) afterAdd(inScene=true simulating=true size=1 max=1)`
