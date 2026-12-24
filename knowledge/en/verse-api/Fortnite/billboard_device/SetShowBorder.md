# billboard_device.SetShowBorder

> Summary: Sets the visibility of the device border mesh. This also determines whether the device collision is enabled.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the visibility of the device border mesh. This also determines whether the device collision is enabled.
SetShowBorder<public>(Show:logic):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Defaults of GetTextSize and GetShowBorder → SetTextSize(48), SetShowBorder(inverted) → read back → SetText, ShowText, HideText, UpdateDisplay → restore` → `size0=12 set48=24 setNeg=8 border0=0 toggled=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Sets the visibility of the device border mesh. This also determines whether the device collision is enabled.
setshowborder_example := class(creative_device):
    @editable
    Target:billboard_device = billboard_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetShowBorder(true)
```
