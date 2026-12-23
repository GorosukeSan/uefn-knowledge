# overlord_spire_device.SetTarget

> Summary: Sets the main target of the Spire, causing the Spire to focus attacks on the 'TargetAgent' while they are within the `Activation Distance`. * `TargetAgent` is an invalid `agent`, this function will clear the target.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the main target of the Spire, causing the Spire to focus attacks on the 'TargetAgent' while they are within the `Activation Distance`.
# * `TargetAgent` is an invalid `agent`, this function will clear the target.
SetTarget<public>(TargetAgent:?agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to TargetChangeEvent, SetTarget(option{P}) → SetTarget(false)` → `setTarget(P) called targetChangeEvents=0 afterSetFalse=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

settarget_example := class(creative_device):
    @editable
    Device:overlord_spire_device = overlord_spire_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人をスパイアの標的にする。
        Device.SetTarget(option{Agent})
```
