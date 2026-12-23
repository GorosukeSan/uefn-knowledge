# sound_component.Disable

> Summary: Disable the sound component.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Disable the sound component.
Disable<override><native>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable a sound_component in the level → IsEnabled and Enabled` → `none in level`

## Example
```verse
using { /Verse.org/SceneGraph }

Mute(S:sound_component):void =
    S.Disable()
```
