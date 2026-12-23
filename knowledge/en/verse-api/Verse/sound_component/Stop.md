# sound_component.Stop

> Summary: Stop the sound asset
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Stop the sound asset
Stop<native><public>()<predicts>:void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsEnabled and Enabled after Stop` → `none in level`

## Example
```verse
using { /Verse.org/SceneGraph }

Quiet(S:sound_component):void =
    S.Stop()
```
