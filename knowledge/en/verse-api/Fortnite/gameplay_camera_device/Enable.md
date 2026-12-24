# gameplay_camera_device.Enable

> Summary: Enables this device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables this device.
Enable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior summary
- A separate mechanism from the Scene Graph camera (`camera_director_component.AddCamera`). The number of camera_component among the player's descendants stays 1.

## Behavior in the editor
- v44.00: `Call Disable → Enable on orbit and see whether it returns` → `orbit Disable->Enable returned`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Enables this device.
enable_example := class(creative_device):
    @editable
    Target:gameplay_camera_first_person_device = gameplay_camera_first_person_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Enable()
```
