# enableable.Enable

> Summary: Enable this object.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Enable this object.
Enable<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Disable → Enable as an enableable` → `afterReEnable=on`

## Example
```verse
using { /Verse.org/Simulation }

TurnOn(Target:enableable):void =
    Target.Enable()
```
