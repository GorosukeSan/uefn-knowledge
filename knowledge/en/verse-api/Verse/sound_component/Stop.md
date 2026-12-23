# sound_component.Stop

> Summary: Stop the sound asset
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Stop the sound asset
Stop<native><public>()<predicts>:void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `IsEnabled and Enabled after Stop` → `none in level`

## Example
```verse
using { /Verse.org/SceneGraph }

Quiet(S:sound_component):void =
    S.Stop()
```
