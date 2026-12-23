# gameplay_camera_device.AddTo

> Summary: Adds the camera to the `Agent`'s camera stack and pushes it to be the active camera.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Adds the camera to the `Agent`'s camera stack and pushes it to be the active camera.
AddTo<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior summary
- The view was checked with `fort_character.GetGlobalViewTransform()` (the number of camera_component among the player's descendants stays 1 whichever device is added; a device camera does not appear as a Scene Graph camera_component).
- Camera devices appear to be a separate mechanism from the Scene Graph `camera_director_component` (the number of camera_component among the player's descendants stays 1).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddTo with the first person device → view after 1 second → RemoveFrom → after 1 second` → `first_person: before[view-root=(81,73,77) yaw=160 pitch=0 cams=1] addTo[view-root=(4,73,9) yaw=160 pitch=0 cams=1] removeFrom[view-root=(-3003,-103,3554) yaw=0 pitch=0 cams=1]`
- Partially verified (v44.00, in the editor): `AddTo with the fixed point device → view → RemoveFrom` → `fixed_point: before[view-root=(-3003,-103,3554) yaw=0 pitch=0 cams=1] addTo[view-root=(-3003,-103,3554) yaw=0 pitch=0 cams=1] removeFrom[view-root=(-50,73,-100) yaw=0 pitch=0 cams=1]`
- Partially verified (v44.00, in the editor): `AddTo with the orbit device → view → RemoveFrom` → `orbit: before[view-root=(-50,73,-100) yaw=0 pitch=0 cams=1] addTo[view-root=(-50,73,-100) yaw=0 pitch=0 cams=1] removeFrom[view-root=(0,1160,-507) yaw=0 pitch=0 cams=1]`
- Partially verified (v44.00, in the editor): `AddTo with the Perspective device → view → RemoveFrom` → `fixed_angle: before[view-root=(0,1160,-507) yaw=0 pitch=0 cams=1] addTo[view-root=(0,1160,-507) yaw=0 pitch=0 cams=1] removeFrom[view-root=(-40,124,-256) yaw=0 pitch=0 cams=1]`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# カメラを`Agent`のカメラスタックに追加し、アクティブなカメラにする。
addto_example := class(creative_device):
    @editable
    Target:gameplay_camera_first_person_device = gameplay_camera_first_person_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.AddTo(Agent)
```
