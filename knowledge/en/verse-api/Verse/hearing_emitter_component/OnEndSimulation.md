# hearing_emitter_component.OnEndSimulation

> Summary: hearing_emitter_component.OnEndSimulation
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## Declaration
```verse
OnEndSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `RemoveFromEntity a detected emitter → events received` → `beforeRemove=[] afterRemove=[]`

## Specification
- In the editor: doing `RemoveFromEntity` on a detected emitter, the received event was `[]` both before and after (a record from a situation where the event itself had not arrived).

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onendsimulation_example := class(hearing_emitter_component):
    OnEndSimulation<override>():void =
        Print("hearing emitter stopping")
        (super:)OnEndSimulation()
```
