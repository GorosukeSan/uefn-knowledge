# icon_component.OnEndSimulation

> Summary: icon_component.OnEndSimulation
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
OnEndSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveFromParent an entity with icon_component attached` → `afterRemoveEntity(inScene=false simulating=false)`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Presentation }

onendsimulation_example := class(icon_component):
    OnEndSimulation<override>():void =
        Print("icon ending")
        (super:)OnEndSimulation()
```
