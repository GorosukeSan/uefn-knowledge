# disposable.Dispose

> Summary: Cleans up this object.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Cleans up this object.
Dispose<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Place a prop with DefaultCreativePropAsset, Dispose it as a disposable → IsValid` → `spawned validBefore=t validAfterDispose=f`

## Example
```verse
using { /Verse.org/Simulation }

Cleanup(Target:disposable):void =
    Target.Dispose()
```
