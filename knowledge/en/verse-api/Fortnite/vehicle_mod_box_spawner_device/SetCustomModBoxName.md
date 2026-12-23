# vehicle_mod_box_spawner_device.SetCustomModBoxName

> Summary: Set this device's mod boxes to use the name `Name` * The displayed name will not exceed 50 characters. * The following characters are disallowed: {, }, <, >, \, /, and |.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set this device's mod boxes to use the name `Name`
# * The displayed name will not exceed 50 characters.
# * The following characters are disallowed: {, }, <, >, \, /, and |.
SetCustomModBoxName<public>(Name:message):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetCustomModBoxName(text)` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setcustommodboxname_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetCustomModBoxName(BoxName)

    BoxName<localizes>:message = "スピードモッド"
```
