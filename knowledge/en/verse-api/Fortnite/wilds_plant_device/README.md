# wilds_plant_device

> Summary: Creates a plant with explosive pods that can be detonated or launched.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it as a natural bomb to throw at something or a chain that blasts open a path. Choose this kind of prop by its effect.

| Effect | Device |
| --- | --- |
| Pods explode and can be launched | `wilds_plant_device` |
| Fruit bursts and heals people nearby | [healing_cactus_device](../healing_cactus_device/README.md) |
| A barrel flies, explodes and gives Nitro to those around it | [nitro_barrel_spawner_device](../nitro_barrel_spawner_device/README.md) |

## How to use it
When the first plant explodes, the others in the row follow 0.4 seconds apart.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

chain_blast_device := class(creative_device):

    @editable
    FirstPlant:wilds_plant_device = wilds_plant_device{}

    # In the order they should explode
    @editable
    NextPlants:[]wilds_plant_device = array{}

    @editable
    StepSeconds:float = 0.4

    OnBegin<override>()<suspends>:void =
        loop:
            FirstPlant.ExplodeEvent.Await()
            for (Plant : NextPlants):
                Sleep(StepSeconds)
                Plant.Explode()
```

The later ones are set off with `Explode`. The code waits only for the first plant, so shooting one in the middle does not start the chain.

### Limiting regrowth
Call `SetInfiniteRegrowths(false)` together with `SetMaximumRegrowths(3)` to stop after 3 regrowths. The limit covers the device's whole lifetime, so disabling and enabling it does not start the count again.

## Behavior and notes
- `LaunchEvent` arrives when a pod is launched, and `ExplodeEvent` when the plant or a launched pod explodes. The explosion sends the person who launched the pod or set it off on the spot.
- Both send a `?agent`, which is `false` when nobody is found.

## Declaration
```verse
# Used to create plants with explosive pods that players can detonate and launch.
wilds_plant_device<public> := class<concrete><final>(creative_device_base):
    # Triggers whenever the plant grows.
    GrowEvent<public>:listenable(tuple()) = external {}

    # Triggers whenever the plant or launched projectile explodes.
    #  * Sends the `agent` that initially launched the projectile or triggered an immediate explosion.
    #  * Sends `false` if no `agent` is found.
    ExplodeEvent<public>:listenable(?agent) = external {}

    # Triggers whenever the plant launches a projectile.
    #  * Sends the `agent` that triggered this event.
    #  * Sends `false` if no `agent` is found.
    LaunchEvent<public>:listenable(?agent) = external {}

    # Enables the device to allow interaction and let it grow.
    Enable<public>():void = external {}

    # Disables the device to prevent interaction and growth.
    Disable<public>():void = external {}

    # Grows the plant if the device is enabled. If *Infinite Regrowths* is `false`, this is limited by *Maximum Regrowths*.
    Grow<public>():void = external {}

    # Detonates the plant if the device is enabled.
    Explode<public>():void = external {}

    # Sets whether the plant can always regrow after launching a projectile or being destroyed.
    SetInfiniteRegrowths<public>(InfiniteRegrowths:logic):void = external {}

    # Sets how many times the plant can regrow after launching a projectile or being destroyed.
    #  * This applies across the device’s entire lifetime and is unaffected by *Enable* and *Disable*.
    #  * This value is clamped.
    SetMaximumRegrowths<public>(MaximumRegrowths:int):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `GrowEvent` | `listenable(tuple())` | Arrives whenever the plant grows. |
| `ExplodeEvent` | `listenable(?agent)` | Arrives when the plant or a launched pod explodes. Sends the person who launched or detonated it, if any. |
| `LaunchEvent` | `listenable(?agent)` | Arrives when a pod is launched. Sends the person who did it, if any. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables growth and interaction. |
| `Disable` | Prevents growth and interaction. |
| `Grow` | Grows the plant, up to the limit if there is one. |
| `Explode` | Detonates the plant if it is enabled. |
| `SetInfiniteRegrowths` | Sets whether it can always regrow. |
| `SetMaximumRegrowths` | Sets how many times it can regrow. |
