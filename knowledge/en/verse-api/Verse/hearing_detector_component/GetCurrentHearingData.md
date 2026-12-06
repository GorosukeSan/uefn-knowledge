# hearing_detector_component.GetCurrentHearingData

> Summary: Returns the current hearing_data for the given emitter as heard by this detector. Fails if the detector is not currently detecting the given emitter.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
# Returns the current hearing_data for the given emitter as heard by this detector.
# Fails if the detector is not currently detecting the given emitter.
GetCurrentHearingData<public>(Emitter:hearing_emitter_component)<transacts><decides>:hearing_data = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Emitter inside the detection box / after setting PassiveEmissionEnabled to false` → `inside=fail passiveOff=fail`
