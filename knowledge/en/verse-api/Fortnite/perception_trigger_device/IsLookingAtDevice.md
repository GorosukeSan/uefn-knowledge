# perception_trigger_device.IsLookingAtDevice

> Summary: Succeeds when `Agent` is registered to this checkpoint.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds when `Agent` is registered to this checkpoint.
IsLookingAtDevice<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

islookingatdevice_example := class(creative_device):
    @editable
    Device:perception_trigger_device = perception_trigger_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.IsLookingAtDevice[Agent]):
            Print("デバイスを見ている")
        else:
            Print("デバイスを見ていない")
```
