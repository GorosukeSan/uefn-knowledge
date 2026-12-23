# sound_component.IsEnabled

> Summary: Succeeds if the sound component is enabled, fails if it is disabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Succeeds if the sound component is enabled, fails if it is disabled.
IsEnabled<override><native>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default → Disable → Enable on the first sound_component in the level (restore at the end)` → `none in level`

## Example
```verse
using { /Verse.org/SceneGraph }

Describe(S:sound_component):string =
    if (S.IsEnabled[]) then "on" else "off"
```
