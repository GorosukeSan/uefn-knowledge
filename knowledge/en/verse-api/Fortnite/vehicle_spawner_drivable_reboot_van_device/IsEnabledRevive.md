# vehicle_spawner_drivable_reboot_van_device.IsEnabledRevive

> Summary: Succeeds if the revival seat is enabled, fails if it's disabled.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if the revival seat is enabled, fails if it's disabled.
IsEnabledRevive<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isenabledrevive_example := class(creative_device):
    @editable
    Device:vehicle_spawner_drivable_reboot_van_device = vehicle_spawner_drivable_reboot_van_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsEnabledRevive[]):
            Print("復活シートは有効")
        else:
            Print("復活シートは無効")
```
