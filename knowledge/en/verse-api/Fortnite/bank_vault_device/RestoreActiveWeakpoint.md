# bank_vault_device.RestoreActiveWeakpoint

> Summary: Restores the active weakpoint to full health. Requires the device to be enabled. Must have active weakpoint.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Restores the active weakpoint to full health. Requires the device to be enabled. Must have active weakpoint.
RestoreActiveWeakpoint<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Start → Pause → health 10 → RestoreActiveWeakpoint` → `health 10.000000->750.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Restores the health of the current weak point to full.
restoreactiveweakpoint_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.RestoreActiveWeakpoint()
```
