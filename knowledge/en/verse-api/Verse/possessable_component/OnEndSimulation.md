# possessable_component.OnEndSimulation

> Summary: possessable_component.OnEndSimulation
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
OnEndSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `PossessableComponent of fort_player_character{}: IsInScene, IsSimulating and Agent before entering the scene → 0.3 seconds after entering → 0.1 seconds after removing` → `before=000 inScene=110 removed=000 (inScene,simulating,agent)`

## Specification
- The contents are `external {}` (digest) and are not visible from Verse. Whether `Agent` is emptied inside is not verified in the UEFN editor.
