# touch_detector_component.OnBeginSimulation

> Summary: touch_detector_component.OnBeginSimulation
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
OnBeginSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Attach to a cube's entity with empty Meshes → Meshes.Length` → `meshesAfterBegin=1 simulating=true`

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onbeginsimulation_example := class(touch_detector_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("touch detector started")
```
