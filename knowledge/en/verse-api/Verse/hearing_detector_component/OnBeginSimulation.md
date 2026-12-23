# hearing_detector_component.OnBeginSimulation

> Summary: hearing_detector_component.OnBeginSimulation
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## Declaration
```verse
OnBeginSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `RegisterDetector[] before and after attaching to an entity (fails if already registered)` → `registerBeforeAdd=ok registerAfterAdd=ok`

## Specification
- In the editor: `RegisterDetector[]` succeeded both before and after attaching. Unlike the emitter (fails after attaching = already registered), this is consistent with a detector with no subscribers not being registered by `OnBeginSimulation`.

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onbeginsimulation_example := class(hearing_detector_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("hearing detector started")
```
