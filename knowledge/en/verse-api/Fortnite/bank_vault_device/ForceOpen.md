# bank_vault_device.ForceOpen

> Summary: Destroys the remaining weakpoints and opens the vault door. Requires the device to be enabled.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Destroys the remaining weakpoints and opens the vault door. Requires the device to be enabled.
ForceOpen<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Subscribe to OpenEvent, ForceOpen → after 1 second` → `openEvents=1 sequence=false index=none`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Destroys the remaining weak points and opens the door (OpenEvent).
forceopen_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ForceOpen()
```
