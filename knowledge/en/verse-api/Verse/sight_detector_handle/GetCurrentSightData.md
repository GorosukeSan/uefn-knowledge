# sight_detector_handle.GetCurrentSightData

> Summary: Returns the current sight_data for the given emitter as seen by this detector. Fails if the detector is not currently detecting the given emitter.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
# Returns the current sight_data for the given emitter as seen by this detector.
# Fails if the detector is not currently detecting the given emitter.
GetCurrentSightData<public>(Emitter:component_handle(sight_emitter_component))<transacts><decides>:sight_data = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Box 500 ahead / after setting PassiveEmissionEnabled to false` → `inCone=clarity=1.000000 pos=(L=-1200.000000,U=2000.000000,F=500.000000) passiveOff=fail`

## Specification
- In the editor: succeeds for a box 500 ahead (`clarity=1.000000 pos=(L=-1200,U=2000,F=500)`), and fails after `PassiveEmissionEnabled` is set to false (`passiveOff=fail`).

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

OnSeen(Event:sight_detection_event):void =
    if (Data := Event.Detector.GetCurrentSightData[Event.Emitter]):
        Print("clarity: {Data.Clarity}")
    else:
        Print("もう見えていない")
```
