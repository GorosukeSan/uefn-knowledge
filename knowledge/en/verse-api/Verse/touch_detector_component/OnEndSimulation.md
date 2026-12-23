# touch_detector_component.OnEndSimulation

> Summary: touch_detector_component.OnEndSimulation
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## Declaration
```verse
OnEndSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `RemoveFromEntity the detector while subscribed → then pass a box through` → `afterRemove simulating=false meshes=1 events=[]`

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onendsimulation_example := class(touch_detector_component):
    OnEndSimulation<override>():void =
        Print("touch detector stopping")
        (super:)OnEndSimulation()
```
