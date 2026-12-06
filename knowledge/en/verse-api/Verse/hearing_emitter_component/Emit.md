# hearing_emitter_component.Emit

> Summary: Fires a one-shot hearing_detection_event with DetectionState = Instant to overlapping detectors, carrying the given SenseData. Fires regardless of PassiveEmissionEnabled.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
# Fires a one-shot hearing_detection_event with DetectionState = Instant to overlapping detectors, carrying the given SenseData.
# Fires regardless of PassiveEmissionEnabled.
Emit<public>(SenseData:hearing_data):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Emit(Loudness=80) from an emitter inside the detection box → events received (including those from passive)` → `events=[H:Instant(80.000000)]`
