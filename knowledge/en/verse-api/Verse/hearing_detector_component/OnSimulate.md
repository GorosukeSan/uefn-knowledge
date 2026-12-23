# hearing_detector_component.OnSimulate

> Summary: hearing_detector_component.OnSimulate
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
OnSimulate<override>()<suspends>:void = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe without placing an emitter and wait 0.3 seconds` → `simulating=true events=[]`

## Specification
- In the editor: subscribing without placing an emitter and waiting 0.3 seconds gave `simulating=true events=[]` (0 events while `OnSimulate` was running).

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onsimulate_example := class(hearing_detector_component):
    OnSimulate<override>()<suspends>:void =
        (super:)OnSimulate()
        Print("hearing detector simulating")
```
