# sound_component.Disable

> Summary: Disable the sound component.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Disable the sound component.
Disable<override><native>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Disable a sound_component in the level → IsEnabled and Enabled` → `none in level`

## Example
```verse
using { /Verse.org/SceneGraph }

Mute(S:sound_component):void =
    S.Disable()
```
