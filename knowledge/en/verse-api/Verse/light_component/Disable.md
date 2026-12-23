# light_component.Disable

> Summary: Disables rendering of this light.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Disables rendering of this light.
Disable<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Disable → do the other values stay unchanged, and a second Disable` → `afterDisable=off castShadows=true diffuse=1.000000 afterDisableTwice=off`

## Example
```verse
using { /Verse.org/SceneGraph }

Off(L:light_component):void =
    L.Disable()
```
