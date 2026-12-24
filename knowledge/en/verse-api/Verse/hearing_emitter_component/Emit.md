# hearing_emitter_component.Emit

> Summary: Fires a one-shot hearing_detection_event with DetectionState = Instant to overlapping detectors, carrying the given SenseData. Fires regardless of PassiveEmissionEnabled.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## Declaration
```verse
# Fires a one-shot hearing_detection_event with DetectionState = Instant to overlapping detectors, carrying the given SenseData.
# Fires regardless of PassiveEmissionEnabled.
Emit<public>(SenseData:hearing_data):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Emit(Loudness=80) from an emitter inside the detection box → events received (including those from passive)` → `events=[H:Instant(80.000000)]`

## Specification
- In the editor: doing `Emit(Loudness=80)` with an emitter inside the detection box, the only event received was `[H:Instant(80.000000)]`.

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Shout(Emitter:hearing_emitter_component):void =
    # Play just once. It reaches overlapping detectors as Instant
    Emitter.Emit(hearing_data{Loudness := 0.8})
```
