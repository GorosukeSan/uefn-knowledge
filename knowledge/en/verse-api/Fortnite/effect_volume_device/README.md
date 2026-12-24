# effect_volume_device

> Summary: The common parent of volume devices that affect whatever is inside them.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
You cannot create this type directly (`<epic_internal>`). For `@editable`, use one of its four subclasses.

- [damage_volume_device](../damage_volume_device/README.md): deals damage
- [fire_volume_device](../fire_volume_device/README.md): decides whether things catch fire
- [mutator_zone_device](../mutator_zone_device/README.md): changes the rules inside an area
- [skydive_volume_device](../skydive_volume_device/README.md): makes people float

## How to use it
It only has enable and disable. Use it as a parameter type when one function should stop different kinds of volumes.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hazard_shutdown_device := class(creative_device):

    @editable
    StopButton:button_device = button_device{}

    @editable
    DamageAreas:[]damage_volume_device = array{}

    @editable
    FireAreas:[]fire_volume_device = array{}

    OnBegin<override>()<suspends>:void =
        StopButton.InteractedWithEvent.Await()
        for (Area : DamageAreas):
            StopHazard(Area)
        for (Area : FireAreas):
            StopHazard(Area)

    # Accepts any kind of volume
    StopHazard(Area:effect_volume_device):void =
        Area.Disable()
```

`StopHazard` takes the parent type, so you can pass any of the devices.

## Declaration
```verse
# Base class for types of volumes with special gameplay properties.
effect_volume_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |
