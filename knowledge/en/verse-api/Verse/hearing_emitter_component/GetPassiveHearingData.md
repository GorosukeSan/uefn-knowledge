# hearing_emitter_component.GetPassiveHearingData

> Summary: Returns this emitter's passive hearing_data.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
# Returns this emitter's passive hearing_data.
GetPassiveHearingData<public>()<transacts>:hearing_data = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPassiveHearingData of an emitter with PassiveEmissionLoudness=50` → `loudness=50.000000 pos=(L=-600.000000,U=2000.000000,F=0.000000) tags=0 entityPos=(L=-600.000000,U=2000.000000,F=0.000000)`
