# physics_tree_device.DestroyLog

> Summary: Destroys the current log.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Destroys the current log.
DestroyLog<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

destroylog_example := class(creative_device):
    @editable
    Device:physics_tree_device = physics_tree_device{}

    OnBegin<override>()<suspends>:void =
        Device.DestroyLog()
```
