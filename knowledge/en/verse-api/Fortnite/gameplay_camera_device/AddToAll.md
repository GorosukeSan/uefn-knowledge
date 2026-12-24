# gameplay_camera_device.AddToAll

> Summary: Adds the camera to all `Agent`s camera stacks and pushes it to be the active camera.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Adds the camera to all `Agent`s camera stacks and pushes it to be the active camera.
AddToAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior summary
- RemoveFromAll returned to the original third-person view ((−42, 68, −242) from the root) (v44.00).
- The view was checked with `fort_character.GetGlobalViewTransform()` (the number of camera_component among the player's descendants stays 1 whichever device is added; a device camera does not appear as a Scene Graph camera_component).
- Checked in a session with 1 player.

## Behavior in the editor
- v44.00: `AddToAll with the fixed point device → view → RemoveFromAll` → `fixedPoint before[view-root=(-40,124,-256) yaw=0 pitch=0 cams=1] addToAll[view-root=(-3003,-103,3554) yaw=0 pitch=0 cams=1] removeFromAll[view-root=(-42,68,-242) yaw=0 pitch=0 cams=1]`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Adds the camera to every `Agent`'s camera stack and makes it the active camera.
addtoall_example := class(creative_device):
    @editable
    Target:gameplay_camera_first_person_device = gameplay_camera_first_person_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.AddToAll()
```
