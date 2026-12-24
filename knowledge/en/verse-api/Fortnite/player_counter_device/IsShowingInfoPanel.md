# player_counter_device.IsShowingInfoPanel

> Summary: Returns whether this device is represented in the world as an info panel showing Current + Required player counts.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns whether this device is represented in the world as an info panel showing Current + Required player counts.
IsShowingInfoPanel<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `IsShowingInfoPanel[] as placed` → `false`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isshowinginfopanel_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsShowingInfoPanel[]):
            Print("The info panel is shown")
        else:
            Print("The info panel is hidden")
```
