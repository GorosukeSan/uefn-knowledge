# vehicle_mod_box_spawner_device.SetCustomModBoxName

> Summary: Set this device's mod boxes to use the name `Name` * The displayed name will not exceed 50 characters. * The following characters are disallowed: {, }, <, >, \, /, and |.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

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
- v44.00: `SetCustomModBoxName(text)` → `no error`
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
