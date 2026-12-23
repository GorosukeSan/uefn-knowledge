# vehicle_spawner_device.AssignDriver

> Summary: Sets `agent` as the vehicle's driver.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets `agent` as the vehicle's driver.
AssignDriver<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

assigndriver_example := class(creative_device):
    @editable
    Device:vehicle_spawner_sedan_device = vehicle_spawner_sedan_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人を運転手にする。
        Device.AssignDriver(Agent)
```
