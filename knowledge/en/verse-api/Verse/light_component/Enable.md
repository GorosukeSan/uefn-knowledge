# light_component.Enable

> Summary: Enables rendering of this light.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Enables rendering of this light.
Enable<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Enable while already enabled, Disable → Enable` → `enableWhileOn=on afterDisableEnable=on`

## Example
```verse
using { /Verse.org/SceneGraph }

Switch(L:light_component, On:logic):void =
    if (On?):
        L.Enable()
    else:
        L.Disable()
```
