# capture_area_device.GetRadius

> Summary: Returns the *Capture Radius* (in meters) of the capture area.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the *Capture Radius* (in meters) of the capture area.
GetRadius<public>()<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `GetRadius as placed` → `0.250000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Returns the radius (m) of the capture area.
getradius_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetRadius()
        Print("GetRadius value: {Value}")
```
