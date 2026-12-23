# physics_boulder_device.DestroyBase

> Summary: Destroys the boulder's base.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Destroys the boulder's base.
DestroyBase<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

destroybase_example := class(creative_device):
    @editable
    Device:physics_boulder_device = physics_boulder_device{}

    OnBegin<override>()<suspends>:void =
        Device.DestroyBase()
```
