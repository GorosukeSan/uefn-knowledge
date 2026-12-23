# reboot_van_interface.IsEnabledReboot

> Summary: Succeeds if the device is enabled, fails if it's disabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if the device is enabled, fails if it's disabled.
IsEnabledReboot<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Receive the reboot van as reboot_van_interface, IsEnabledReboot → DisableReboot → EnableReboot` → `1>0>1 rechargeLength 30.000000>12.000000>30.000000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isenabledreboot_example := class(creative_device):
    @editable
    Van:reboot_van_device = reboot_van_device{}

    OnBegin<override>()<suspends>:void =
        Configure(Van)

    Configure(Interface:reboot_van_interface):void =
        if (Interface.IsEnabledReboot[]):
            Print("リブートは有効")
        else:
            Print("リブートは無効")
```
