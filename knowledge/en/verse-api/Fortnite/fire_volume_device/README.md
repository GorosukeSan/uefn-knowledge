# fire_volume_device

> Summary: Decides whether things in an area can catch fire, and can ignite or extinguish them from code.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for a warehouse that burns down or a fireproof safe zone. If the goal is to hurt people, [damage_volume_device](../damage_volume_device/README.md) is easier because you can set the amount.

## How to use it
An alarm sets this warehouse on fire, and turning a valve puts it out.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

warehouse_fire_device := class(creative_device):

    @editable
    AlarmTrigger:trigger_device = trigger_device{}

    @editable
    Valve:button_device = button_device{}

    @editable
    FireArea:fire_volume_device = fire_volume_device{}

    OnBegin<override>()<suspends>:void =
        loop:
            AlarmTrigger.TriggeredEvent.Await()
            FireArea.Ignite()
            Valve.InteractedWithEvent.Await()
            FireArea.Extinguish()
```

`Ignite` and `Extinguish` affect objects inside the device's area. The default area is one tile in width, depth and height, so enlarge it to cover the building.

By default the island settings decide whether things can burn (*Allow Objects to Ignite*). To burn only this area on an island without fire, set it to *Yes*. With *No*, the area becomes fireproof.

## Declaration
```verse
# Used to specify an area which allows (or prevents) various objects, terrain, or buildings from being set on fire.
fire_volume_device<public> := class<concrete><final>(effect_volume_device):
    # Extinguishes objects inside this device area.
    Extinguish<public>():void = external {}

    # Ignites objects inside this device area.
    Ignite<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Extinguish` | Puts out objects inside the area. |
| `Ignite` | Sets objects inside the area on fire. |
