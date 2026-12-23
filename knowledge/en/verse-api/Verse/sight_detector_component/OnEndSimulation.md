# sight_detector_component.OnEndSimulation

> Summary: sight_detector_component.OnEndSimulation
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## Declaration
```verse
OnEndSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `RemoveFromEntity the detector while visible` → `beforeRemove=[] afterRemove=[] currentAfterRemove=noevent`

## Specification
- In the editor: doing `RemoveFromEntity` on a detector while it is seeing gave event `[]` both before and after, and `GetCurrentSightData` is `noevent`.

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onendsimulation_example := class(sight_detector_component):
    OnEndSimulation<override>():void =
        Print("sight detector stopping")
        (super:)OnEndSimulation()
```
