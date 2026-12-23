# enableable.Enable

> Summary: Enable this object.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Enable this object.
Enable<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → Enable as an enableable` → `afterReEnable=on`

## Example
```verse
using { /Verse.org/Simulation }

TurnOn(Target:enableable):void =
    Target.Enable()
```
