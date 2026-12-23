# light_component.Enable

> Summary: Enables rendering of this light.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Enables rendering of this light.
Enable<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Enable while already enabled, Disable → Enable` → `enableWhileOn=on afterDisableEnable=on`

## Example
```verse
using { /Verse.org/SceneGraph }

Switch(L:light_component, On:logic):void =
    if (On?):
        L.Enable()
    else:
        L.Disable()
```
