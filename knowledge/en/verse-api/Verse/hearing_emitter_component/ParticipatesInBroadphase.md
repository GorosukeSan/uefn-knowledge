# hearing_emitter_component.ParticipatesInBroadphase

> Summary: hearing_emitter_component.ParticipatesInBroadphase
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
ParticipatesInBroadphase<protected>()<transacts>:logic = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v43.12, in the editor): `ParticipatesInBroadphase() from a derived class` → `broadphase=true`

## Specification
- In the editor (v43.12): calling `ParticipatesInBroadphase()` from a derived class gives `broadphase=true`.
