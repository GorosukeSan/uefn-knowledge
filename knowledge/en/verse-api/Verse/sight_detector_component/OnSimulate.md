# sight_detector_component.OnSimulate

> Summary: sight_detector_component.OnSimulate
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
OnSimulate<override>()<suspends>:void = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Shrink Range to 100 while visible and wait 0.5 seconds` → `range2000_at500=[] afterRange100=[]`

## Specification
- In the editor: even after shrinking `Range` to 100 while seeing and waiting 0.5 seconds, the received event was `[]` both before and after.

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onsimulate_example := class(sight_detector_component):
    OnSimulate<override>()<suspends>:void =
        (super:)OnSimulate()
        Print("sight detector simulating")
```
