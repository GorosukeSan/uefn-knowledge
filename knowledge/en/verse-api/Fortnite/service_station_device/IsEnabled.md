# service_station_device.IsEnabled

> Summary: Succeeds if the object is enabled, fails if it's disabled.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if the object is enabled, fails if it's disabled.
IsEnabled<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

isenabled_example := class(creative_device):
    @editable
    Device:service_station_device = service_station_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsEnabled[]):
            Print("有効")
        else:
            Print("無効")
```
