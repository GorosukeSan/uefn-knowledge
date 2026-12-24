# player_counter_device.IsPassingTest

> Summary: Is true if the device is currently succeeding in its comparison.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Is true if the device is currently succeeding in its comparison.
IsPassingTest<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `IsPassingTest[] with target 1, with 0 players and with 1 player` → `target1 count0=false count1=true`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

ispassingtest_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsPassingTest[]):
            Print("The player count meets the target condition")
        else:
            Print("The condition is not met")
```
