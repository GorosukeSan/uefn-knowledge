# reboot_van_interface.DisableReboot

> Summary: Disable the device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disable the device.
DisableReboot<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Receive the reboot van as reboot_van_interface, IsEnabledReboot → DisableReboot → EnableReboot` → `1>0>1 rechargeLength 30.000000>12.000000>30.000000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disablereboot_example := class(creative_device):
    @editable
    Van:reboot_van_device = reboot_van_device{}

    OnBegin<override>()<suspends>:void =
        Configure(Van)

    Configure(Interface:reboot_van_interface):void =
        Interface.DisableReboot()
```
