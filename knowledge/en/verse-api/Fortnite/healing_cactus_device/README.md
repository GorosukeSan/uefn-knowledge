# healing_cactus_device

> Summary: Creates a cactus that bears fruit. When the fruit bursts, people nearby are healed.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it as a healing spot to fight over or as support during a boss fight. The plant that explodes instead is [wilds_plant_device](../wilds_plant_device/README.md). For exact control over how much and how fast people heal, call the functions of [healthful](../healthful/README.md) directly.

## How to use it
By default it grows on its own and bears fruit again 15 seconds after bursting. In this example, a rescue button bursts cacti elsewhere and heals the teammates fighting there.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

field_hospital_device := class(creative_device):

    @editable
    RescueButton:button_device = button_device{}

    @editable
    Cacti:[]healing_cactus_device = array{}

    OnBegin<override>()<suspends>:void =
        loop:
            Rescuer := RescueButton.InteractedWithEvent.Await()
            for (Cactus : Cacti):
                Cactus.Burst(Rescuer)
```

The person who pressed is passed to `Burst`. With the plain `Burst()`, players are healed only when *Heal Targets* is *Everyone*. That is the default, but if you change it to the same team and pass nobody, nobody is healed.

## Behavior and notes
- It does not grow while someone is close. Even after `Grow`, it waits until they move away, so a cactus inside a base rarely bears fruit.
- It does not grow inside the storm by default (*Can Grow in Storm*).
- To limit how often it grows, turn off *Infinite Regrowths* and set *Maximum Regrowths*. Growth caused by `Grow` counts toward the limit too.
- While disabled, it neither grows nor bursts.

## Declaration
```verse
# Use to create a cactus with healing fruits that can be burst to heal nearby players.
healing_cactus_device<public> := class<concrete><final>(creative_device_base):
    # Triggers when the plant grows.
    GrowEvent<public>:listenable(tuple()) = external {}

    # Triggers when the plant bursts, passing in the triggering `agent`.
    BurstEvent<public>:listenable(?agent) = external {}

    # Enables the device to allow interaction and let it grow.
    Enable<public>():void = external {}

    # Disables the device to prevent interaction and growth.
    Disable<public>():void = external {}

    # Grows the plant if the device is enabled. If `Infinite Regrowths` is `false`, this is limited by `Maximum Regrowths`.
    # If someone is too close, the plant won't grow until they move away.
    Grow<public>():void = external {}

    # Burst the plant if the device is enabled, passing in the triggering `agent`.
    # If there is no triggering `agent`, players will only be healed if `Heal Targets` is set to `Everyone`.
    Burst<public>(Agent:agent):void = external {}

    # Burst the plant if the device is enabled, passing in the triggering `agent`.
    # If there is no triggering `agent`, players will only be healed if `Heal Targets` is set to `Everyone`.
    Burst<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `GrowEvent` | `listenable(tuple())` | Arrives when the plant grows. |
| `BurstEvent` | `listenable(?agent)` | Arrives when the plant bursts. Sends the person who caused it, if any. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables growth and interaction. |
| `Disable` | Prevents growth and interaction. |
| `Grow` | Grows the plant. It waits while someone is too close. |
| `Burst` | Bursts the plant. You can pass the person who caused it. |
