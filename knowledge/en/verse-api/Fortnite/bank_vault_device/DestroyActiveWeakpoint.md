# bank_vault_device.DestroyActiveWeakpoint

> Summary: Destroy the active weakpoint. Requires the device to be enabled. Must have active weakpoint.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Destroy the active weakpoint. Requires the device to be enabled. Must have active weakpoint.
DestroyActiveWeakpoint<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Start → subscribe to DestroyWeakpointEvent and DestroyActiveWeakpoint → the index after 1 second` → `index 0->1 destroyEvents=1 destroyedIndex=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 今の弱点を壊す（DestroyWeakpointEvent）。
destroyactiveweakpoint_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.DestroyActiveWeakpoint()
```
