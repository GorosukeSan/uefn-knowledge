# description_component.OnEndSimulation

> Summary: description_component.OnEndSimulation
> Applies to: UEFN v44.10 | Module: `/Verse.org/Presentation`

## Declaration
```verse
OnEndSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `State and value after RemoveFromEntity, and whether GetComponent finds it` → `afterRemove(inScene=false simulating=false) desc="probe description" found=false`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Presentation }

onendsimulation_example := class(description_component):
    OnEndSimulation<override>():void =
        Print("description ending")
        (super:)OnEndSimulation()
```
