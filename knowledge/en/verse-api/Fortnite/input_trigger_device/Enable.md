# input_trigger_device.Enable

> Summary: Enables this device. An Input Trigger will listen for inputs from players that meet the device requirements.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables this device.
# An Input Trigger will listen for inputs from players that meet the device requirements.
Enable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `IsHeld(P) → Register(P) → IsHeld → Unregister → UnregisterAll → Disable → Enable (no input)` → `held0=0 afterRegister=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Enables this device. It takes input from players who meet its requirements.
enable_example := class(creative_device):
    @editable
    Target:input_trigger_device = input_trigger_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Enable()
```
