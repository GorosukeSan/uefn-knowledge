# capture_area_device.GetHeight

> Summary: Returns the *Capture Height* (in meters) of the capture area.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the *Capture Height* (in meters) of the capture area.
GetHeight<public>()<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `GetHeight as placed` → `0.250000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Returns the height (m) of the capture area.
getheight_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetHeight()
        Print("GetHeight value: {Value}")
```
