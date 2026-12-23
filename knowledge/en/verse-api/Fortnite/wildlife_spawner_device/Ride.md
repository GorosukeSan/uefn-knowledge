# wildlife_spawner_device.Ride

> Summary: Teleports `Agent` to the nearest wildlife, then `Agent` mounts that wildlife.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Teleports `Agent` to the nearest wildlife, then `Agent` mounts that wildlife.
Ride<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn → Ride(P) → RiddenEvent、Dismount(P) → DismountedEvent` → `riddenEvents=0 dismountedEvents=0 canRide=false`
<!-- CHK:BEGIN -->

## Notes
- With canRide set to false in the placement, RiddenEvent did not fire.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

ride_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人を一番近い野生動物に乗せる。
        Device.Ride(Agent)
```
