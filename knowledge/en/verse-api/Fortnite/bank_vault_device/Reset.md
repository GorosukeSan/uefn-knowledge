# bank_vault_device.Reset

> Summary: Restores vault to default state, deactivates the device, and heals all weakpoints to max health. Requires the device to be enabled.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Restores vault to default state, deactivates the device, and heals all weakpoints to max health. Requires the device to be enabled.
(/Fortnite.com/Devices/bank_vault_interface:)Reset<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Start → break one weakpoint → Reset → IsEnabled / IsSequenceActive / index` → `enabled=true sequence=false index=none`
- v44.00: `Reset right after Start without breaking a weakpoint, then redo Enable → StartSequence and check it works again (round trip)` → `started: sequence=true index=0 | afterReset: enabled=true sequence=false index=none | restarted: enabled=true sequence=true index=0`
- v44.00: `Reset without having started the sequence (left enabled / after disabling), and look at IsEnabled` → `idle: enabledAfterReset=true | disabled=false then Reset -> enabled=false`

## Notes
- After Reset, the procedure could be repeated with Enable and StartSequence.
- Calling Reset after disabling did not enable it; it stayed disabled.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Returns the vault to its initial state. The sequence stops and there is no weak point index, but the device stays enabled.
reset_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Reset()
```
