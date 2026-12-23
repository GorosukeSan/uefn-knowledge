# rift_point_volume_device.IsEnabled

> Summary: Succeeds if the component is enabled, fails if it’s disabled.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if the component is enabled, fails if it’s disabled.
IsEnabled<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isenabled_example := class(creative_device):
    @editable
    Device:rift_point_volume_device = rift_point_volume_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsEnabled[]):
            Print("リフトポイントを置ける")
        else:
            Print("リフトポイントを置けない")
```
