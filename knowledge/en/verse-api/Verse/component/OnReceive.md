# component.OnReceive

> Summary: Respond to a scene event. Return true to consume the event and halt propagation to the next entity.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Respond to a scene event. Return true to consume the event and halt propagation to the next entity.
OnReceive<native_callable><protected>(SceneEvent:scene_event):logic = external {}
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SendDown a normal event and a consuming event to an entity with one receiver` → `normal ret=false received=1 | consume ret=true received=2`
- Partially verified (v44.00, in the editor): `SendDown to a component attached to an entity outside the scene` → `notInScene ret=false received=0`

## Specification
- Returning `true` stops the event from going to the next entity (descendants for `SendDown`, ancestors for `SendUp`). It still reaches the remaining components on the same entity (verified (v43.00, in the editor)).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

ping := class<castable>(scene_event){}
c := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (P := ping[SceneEvent]):
            Print("ping")
        false   # 消費しない
```
