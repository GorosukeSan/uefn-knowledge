# sight_emitter_component.OnBeginSimulation

> Summary: sight_emitter_component.OnBeginSimulation
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
OnBeginSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `A box in front of the detector with no emitter attached yet → attach the emitter after 0.3 seconds` → `beforeAdd=[] afterAdd=[]`

## Specification
- In the editor: placing a box with no emitter yet in front of the detector and attaching an emitter 0.3 seconds later, the received event was `[]` both before and after.

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onbeginsimulation_example := class(sight_emitter_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("sight emitter started")
```
