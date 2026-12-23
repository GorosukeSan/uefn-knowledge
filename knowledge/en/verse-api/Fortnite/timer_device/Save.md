# timer_device.Save

> Summary: Saves this device's data for `Agent`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Saves this device's data for `Agent`.
Save<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

save_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.Save(Agent)
```
