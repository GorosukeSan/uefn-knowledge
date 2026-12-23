# disposable.Dispose

> Summary: Cleans up this object.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Cleans up this object.
Dispose<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Place a prop with DefaultCreativePropAsset, Dispose it as a disposable → IsValid` → `spawned validBefore=t validAfterDispose=f`

## Example
```verse
using { /Verse.org/Simulation }

Cleanup(Target:disposable):void =
    Target.Dispose()
```
