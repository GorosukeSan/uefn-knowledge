# switch_device.TurnOff

> Summary: Turns off the device with `Agent` acting as the instigator of the action.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Turns off the device with `Agent` acting as the instigator of the action.
TurnOff<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetState(true) → subscribe to TurnedOffEvent and TurnOff(P)` → `turnedOffEvents=1 state=off`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

turnoff_example := class(creative_device):
    @editable
    Device:switch_device = switch_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.TurnOff(Agent)
```
