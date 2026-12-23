# hearing_detector_handle.GetCurrentHearingData

> Summary: Returns the current hearing_data for the given emitter as heard by this detector. Fails if the detector is not currently detecting the given emitter.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
# Returns the current hearing_data for the given emitter as heard by this detector.
# Fails if the detector is not currently detecting the given emitter.
GetCurrentHearingData<public>(Emitter:component_handle(hearing_emitter_component))<transacts><decides>:hearing_data = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Emitter inside the detection box / after setting PassiveEmissionEnabled to false` → `inside=noevent passiveOff=noevent`

## Specification
- In the editor (v44.00): even for an emitter inside the detection box, `noevent` after `PassiveEmissionEnabled` is set to false too (no event arrived, so it could not be called).

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

OnHeard(Event:hearing_detection_event):void =
    # 検知イベントの detector と emitter から、いま聞こえている値を引き直す
    if (Data := Event.Detector.GetCurrentHearingData[Event.Emitter]):
        Print("loudness: {Data.Loudness}")
    else:
        Print("もう聞こえていない")
```
