# particle_system_component.Stop

> Summary: particle_system_component.Stop
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
Stop<native><public>()<predicts>:void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsEnabled and Enabled after Stop (does Stop change the enabled state?)` → `none in level`

## Example
```verse
using { /Verse.org/SceneGraph }

Halt(P:particle_system_component):void =
    P.Stop()
```
