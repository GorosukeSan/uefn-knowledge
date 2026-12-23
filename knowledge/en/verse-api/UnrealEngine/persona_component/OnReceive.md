# persona_component.OnReceive

> Summary: persona_component.OnReceive
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Conversations`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
OnReceive<override>(SceneEvent:scene_event):logic = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SendDown a probe_event to an entity with persona_component` → `sendDown(probe_event)=false`

## Example
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

onreceive_example := class(persona_component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        (super:)OnReceive(SceneEvent)
```
