# sight_emitter_component.OnEndSimulation

> Summary: sight_emitter_component.OnEndSimulation
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## Declaration
```verse
OnEndSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `RemoveFromEntity a visible emitter` → `beforeRemove=[] afterRemove=[]`

## Specification
- In the editor: even after `RemoveFromEntity` on a visible emitter, the received event was `[]` both before and after.

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onendsimulation_example := class(sight_emitter_component):
    OnEndSimulation<override>():void =
        Print("sight emitter stopping")
        (super:)OnEndSimulation()
```
