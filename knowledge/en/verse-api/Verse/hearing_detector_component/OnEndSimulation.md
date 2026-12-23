# hearing_detector_component.OnEndSimulation

> Summary: hearing_detector_component.OnEndSimulation
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
OnEndSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveFromEntity the detector while audible → events and GetCurrentHearingData` → `beforeRemove=[] afterRemove=[] currentAfterRemove=noevent`

## Specification
- In the editor: doing `RemoveFromEntity` on a detector while it is hearing gave event `[]` both before and after, and `GetCurrentHearingData` is `noevent` (there is no event, so the value was not read).

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onendsimulation_example := class(hearing_detector_component):
    OnEndSimulation<override>():void =
        Print("hearing detector stopping")
        (super:)OnEndSimulation()
```
