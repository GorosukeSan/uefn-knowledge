# particle_system_component.Play

> Summary: particle_system_component.Play
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
Play<native><public>()<predicts>:void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsEnabled and AutoPlay after Stop → Play (there is no API that returns whether it is playing)` → `none in level`

## Specification
- Return value `void`. There is no API that returns whether it is playing (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }

Burst(P:particle_system_component):void =
    P.Stop()
    P.Play()
```
