# gameplay_camera_device.RemoveFromAll

> Summary: Removes the camera from all `Agent`s camera stacks and pops from being the active camera replacing it with the next one in the stack.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes the camera from all `Agent`s camera stacks and pops from being the active camera replacing it with the next one in the stack.
RemoveFromAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior summary
- The view was checked with `fort_character.GetGlobalViewTransform()` (the number of camera_component among the player's descendants stays 1 whichever device is added; a device camera does not appear as a Scene Graph camera_component).

## Behavior in the editor
- v44.00: `Call RemoveFrom / RemoveFromAll without AddTo` → `removeWithoutAdd before[view-root=(-42,68,-242) yaw=0 pitch=0 cams=1] after[view-root=(-42,68,-242) yaw=0 pitch=0 cams=1]`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Removes the camera from every `Agent`'s camera stack. If it was active, the next camera in the stack takes over.
removefromall_example := class(creative_device):
    @editable
    Target:gameplay_camera_first_person_device = gameplay_camera_first_person_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.RemoveFromAll()
```
