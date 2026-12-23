# physics_tree_device.ReleaseLog

> Summary: Releases the log from the tree, if there is one.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Releases the log from the tree, if there is one.
ReleaseLog<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

releaselog_example := class(creative_device):
    @editable
    Device:physics_tree_device = physics_tree_device{}

    OnBegin<override>()<suspends>:void =
        Device.ReleaseLog()
```
