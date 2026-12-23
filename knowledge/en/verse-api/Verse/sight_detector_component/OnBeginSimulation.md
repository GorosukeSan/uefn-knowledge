# sight_detector_component.OnBeginSimulation

> Summary: sight_detector_component.OnBeginSimulation
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
OnBeginSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Attach a detector to an entity after placing an emitter → events` → `beforeAdd=[] afterAdd=[]`

## Specification
- In the editor: even when the detector is attached to an entity after the emitter is placed, the received event was `[]` both before and after.

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onbeginsimulation_example := class(sight_detector_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("sight detector started")
```
