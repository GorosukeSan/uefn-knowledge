# input_trigger_device.Disable

> Summary: Disables this device. A disabled Input Trigger will not listen for inputs and will never show on the HUD.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables this device.
# A disabled Input Trigger will not listen for inputs
# and will never show on the HUD.
Disable<public>():void = external {}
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

# Disables this device. While disabled it takes no input and is not shown on the HUD.
disable_example := class(creative_device):
    @editable
    Target:input_trigger_device = input_trigger_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Disable()
```
