# hearing_emitter_component.OnBeginSimulation

> Summary: hearing_emitter_component.OnBeginSimulation
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
OnBeginSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RegisterEmitter[] before and after attaching to an entity (fails if already registered)` → `registerBeforeAdd=ok registerAfterAdd=fail`

## Specification
- In the editor: `RegisterEmitter[]` succeeds before attaching to the scene and fails after attaching (already registered with `OnBeginSimulation`).

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onbeginsimulation_example := class(hearing_emitter_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("hearing emitter started")
```
