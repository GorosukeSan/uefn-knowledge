# teleporter_device.DeactivateLinkToTarget

> Summary: Deactivates any currently active Link. The current destination teleporter will no longer be able to return the agent to this origin teleporter.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Deactivates any currently active Link. The current destination teleporter will no longer be able to return the agent to this origin teleporter.
DeactivateLinkToTarget<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `ActivateLinkToTarget → DeactivateLinkToTarget → ResetLinkToTarget` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

deactivatelinktotarget_example := class(creative_device):
    @editable
    Device:teleporter_device = teleporter_device{}

    OnBegin<override>()<suspends>:void =
        Device.DeactivateLinkToTarget()
```
