# gameplay_camera_device.RemoveFrom

> Summary: Removes the camera from the `Agent`'s camera stack and pops from being the active camera replacing it with the next one in the stack.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes the camera from the `Agent`'s camera stack and pops from being the active camera replacing it with the next one in the stack.
RemoveFrom<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior summary
- The view was checked with `fort_character.GetGlobalViewTransform()` (the number of camera_component among the player's descendants stays 1 whichever device is added; a device camera does not appear as a Scene Graph camera_component).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddTo fixed point → orbit in that order (stack), remove orbit, remove both` → `stack before[view-root=(-42,68,-242) yaw=0 pitch=0 cams=1] fixedThenOrbit[view-root=(-48,72,-96) yaw=0 pitch=0 cams=1] removeOrbit[view-root=(-3003,-103,3554) yaw=0 pitch=0 cams=1] removeBoth[view-root=(-42,68,-242) yaw=0 pitch=0 cams=1]`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# カメラを`Agent`のカメラスタックから外す。アクティブだった場合は、スタックの次のカメラに切り替わる。
removefrom_example := class(creative_device):
    @editable
    Target:gameplay_camera_first_person_device = gameplay_camera_first_person_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.RemoveFrom(Agent)
```
