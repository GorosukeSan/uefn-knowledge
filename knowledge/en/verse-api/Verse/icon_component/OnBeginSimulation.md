# icon_component.OnBeginSimulation

> Summary: icon_component.OnBeginSimulation
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
OnBeginSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Before and after attaching a default icon_component to an entity` → `beforeAdd(inScene=false simulating=false) afterAdd(inScene=true simulating=true)`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Presentation }

onbeginsimulation_example := class(icon_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("icon ready")
```
