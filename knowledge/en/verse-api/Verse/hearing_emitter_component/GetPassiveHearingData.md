# hearing_emitter_component.GetPassiveHearingData

> Summary: Returns this emitter's passive hearing_data.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
# Returns this emitter's passive hearing_data.
GetPassiveHearingData<public>()<transacts>:hearing_data = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPassiveHearingData of an emitter with PassiveEmissionLoudness=50` → `loudness=50.000000 pos=(L=-600.000000,U=2000.000000,F=0.000000) tags=0 entityPos=(L=-600.000000,U=2000.000000,F=0.000000)`

## Specification
- In the editor: `loudness=50.000000` of the `PassiveEmissionLoudness=50` emitter, `pos` matches the entity position, `tags=0`.

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Report(Emitter:hearing_emitter_component)<transacts>:void =
    Data := Emitter.GetPassiveHearingData()
    Print("passive loudness: {Data.Loudness}")
```
