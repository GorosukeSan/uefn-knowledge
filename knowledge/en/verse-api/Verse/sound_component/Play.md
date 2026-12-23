# sound_component.Play

> Summary: Play the sound asset
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Play the sound asset
Play<native><public>()<predicts>:void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsEnabled and AutoPlay after Stop → Play` → `none in level`

## Example
```verse
using { /Verse.org/SceneGraph }

Ding(S:sound_component):void =
    S.Play()
```
