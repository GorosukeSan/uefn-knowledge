# particle_system_component.Enable

> Summary: Enables the simulation and rendering of this `particle_system`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Enables the simulation and rendering of this `particle_system`.
Enable<override><native>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → Enable → IsEnabled and Enabled` → `none in level`

## Example
```verse
using { /Verse.org/SceneGraph }

Revive(P:particle_system_component):void =
    P.Enable()
    P.Play()
```
