# billboard_device.GetShowBorder

> Summary: Returns `true` if the device border is enabled.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns `true` if the device border is enabled.
GetShowBorder<public>()<transacts>:logic = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Defaults of GetTextSize and GetShowBorder → SetTextSize(48), SetShowBorder(inverted) → read back → SetText, ShowText, HideText, UpdateDisplay → restore` → `size0=12 set48=24 setNeg=8 border0=0 toggled=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Returns `true` if the device border is enabled.
getshowborder_example := class(creative_device):
    @editable
    Target:billboard_device = billboard_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.GetShowBorder() = true):
            Print("GetShowBorder is true")
        else:
            Print("GetShowBorder is false")
```
