# touch_detector_component.OnSimulate

> Summary: touch_detector_component.OnSimulate
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
OnSimulate<override>()<suspends>:void = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe and wait 0.3 seconds with nothing touching` → `simulating=true meshes=1 events=[]`

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onsimulate_example := class(touch_detector_component):
    OnSimulate<override>()<suspends>:void =
        (super:)OnSimulate()
        Print("touch detector simulating")
```
