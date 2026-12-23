# switch_device.ToggleState

> Summary: Toggles between `TurnOn` and `TurnOff` with `Agent` acting as the instigator of the action.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Toggles between `TurnOn` and `TurnOff` with `Agent` acting as the instigator of the action.
ToggleState<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `From off, ToggleState(P) x2 → state and event count` → `toggle1=on toggle2=off onEvents=1 offEvents=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

togglestate_example := class(creative_device):
    @editable
    Device:switch_device = switch_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.ToggleState(Agent)
```
