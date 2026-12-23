# hearing_detector_component.OnSpatialChange

> Summary: hearing_detector_component.OnSpatialChange
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
OnSpatialChange<override>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `With a detector that overrides OnSpatialChange, place the emitter and wait 0.3 seconds → move it far away and wait 0.3 seconds` → `onSpatialChange=[Active,Active,Active,Active,Active,Active,Inactive] events=[]`

## Specification
- In the editor: the overridden `OnSpatialChange` received `Active` repeatedly when an emitter was placed and moved, and `Inactive` came when it was finally moved away (`Inactive` with `RemoveFromEntity` too).

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onspatialchange_example := class(hearing_detector_component):
    OnSpatialChange<override>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void =
        (super:)OnSpatialChange(Emitter, State)
        Print("overlap changed")
```
