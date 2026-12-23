# stackable_component.OnBeginSimulation

> Summary: stackable_component.OnBeginSimulation
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
OnBeginSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `State and default StackSize and MaxStackSize before and after attaching basic_stackable_component{} to an entity` → `beforeAdd(inScene=false simulating=false size=1) afterAdd(inScene=true simulating=true size=1 max=1)`

## Specification
- `inScene=false simulating=false` before attaching, `inScene=true simulating=true` after. The default `StackSize=1` and `MaxStackSize=1` (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

my_stackable := class(basic_stackable_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("stackable ready: {StackSize}/{if (M := MaxStackSize?) then "{M}" else "∞"}")
```
