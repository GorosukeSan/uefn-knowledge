# particle_system_component.Stop

> Summary: particle_system_component.Stop
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
Stop<native><public>()<predicts>:void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `IsEnabled and Enabled after Stop (does Stop change the enabled state?)` → `none in level`

## Example
```verse
using { /Verse.org/SceneGraph }

Halt(P:particle_system_component):void =
    P.Stop()
```
