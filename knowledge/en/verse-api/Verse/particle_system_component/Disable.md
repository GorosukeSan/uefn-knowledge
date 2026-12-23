# particle_system_component.Disable

> Summary: Disables the simulation and rendering of this `particle_system`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Disables the simulation and rendering of this `particle_system`.
Disable<override><native>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable a particle_system_component in the level → IsEnabled and Enabled` → `none in level`

## Example
```verse
using { /Verse.org/SceneGraph }

Silence(P:particle_system_component):void =
    P.Disable()
```
