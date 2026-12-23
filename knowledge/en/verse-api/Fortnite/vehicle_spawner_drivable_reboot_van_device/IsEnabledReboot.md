# vehicle_spawner_drivable_reboot_van_device.IsEnabledReboot

> Summary: Succeeds if the device is enabled, fails if it's disabled.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if the device is enabled, fails if it's disabled.
IsEnabledReboot<override>()<transacts><decides>:void = external {}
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
using { /UnrealEngine.com/Temporary/Diagnostics }

isenabledreboot_example := class(creative_device):
    @editable
    Device:vehicle_spawner_drivable_reboot_van_device = vehicle_spawner_drivable_reboot_van_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsEnabledReboot[]):
            Print("リブートは有効")
        else:
            Print("リブートは無効")
```
