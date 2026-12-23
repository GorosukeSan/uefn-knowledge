# switch_device.CheckState

> Summary: Checks the device state with `Agent` acting as the instigator of the action.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Checks the device state with `Agent` acting as the instigator of the action.
CheckState<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CheckState(P) while on, CheckState(P) while off → (IfOn count, IfOff count)` → `on:(1,0) off:(1,1)`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

checkstate_example := class(creative_device):
    @editable
    Device:switch_device = switch_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.IfOnWhenCheckedEvent.Subscribe(OnOn)
        Device.CheckState(Agent)

    OnOn():void =
        Print("オンだった")
```
