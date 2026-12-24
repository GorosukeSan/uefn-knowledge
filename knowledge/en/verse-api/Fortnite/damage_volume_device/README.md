# damage_volume_device

> Summary: Keeps damaging players, vehicles and creatures inside an area at a regular interval.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for places that hurt just by being there, such as lava, a poison swamp or a forbidden zone. The area and the damage are set in the Details panel, so no code is needed if nothing changes.

If you want to use your own mesh shape as the area, or want code to decide who is hurt, build your own ([a floor that keeps dealing damage](../../../uefn/06_Samples/DamageZone.md)).

## How to use it
Verse helps when the strength or the on/off state changes during play. This poison fog is safe at first and grows stronger over time.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

poison_fog_device := class(creative_device):

    @editable
    Fog:damage_volume_device = damage_volume_device{}

    @editable
    SafeSeconds:float = 30.0

    @editable
    StepSeconds:float = 20.0

    # Damage per tick for each stage
    @editable
    DamageSteps:[]int = array{5, 10, 20}

    OnBegin<override>()<suspends>:void =
        # 0 is not accepted, so disable the device while it is safe
        Fog.Disable()
        Sleep(SafeSeconds)
        Fog.Enable()
        for (Damage : DamageSteps):
            Fog.SetDamage(Damage)
            Sleep(StepSeconds)
```

The safe period uses `Disable`, not a damage of 0. `SetDamage` accepts 1 to 500, and 0 is changed to 1. `Enable` and `Disable` come from the parent, [effect_volume_device](../effect_volume_device/README.md).

## Behavior and notes
- `SetDamage` sets the amount dealt on each tick, not a total.
- Both `SetDamage(0)` and a negative value read back as 1 (v44.00). If you calculate the value, make sure an intended 0 does not keep taking 1 each time.
- The default damage was 10 (v44.00).
- `GetAgentsInVolume()` and `IsInVolume[]` tell you who is inside now. A player teleported in was reported as inside 0.5 seconds later (v44.00).

## Declaration
```verse
# Used to specify an area volume which can damage `agent`s, vehicles, and creatures.
damage_volume_device<public> := class<concrete><final>(effect_volume_device):
    # Signaled when an `agent` enters the volume.
    # Sends the `agent` entering the volume.
    AgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits the volume.
    # Sends the `agent` exiting the volume.
    AgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when a `creative_prop` enters the device volume.
    PropEnterEvent<public>:listenable(creative_prop) = external {}

    # Signaled when a `creative_prop` exits the device volume.
    PropExitEvent<public>:listenable(creative_prop) = external {}

    # Updates *Selected Class* to `Agent`'s class.
    UpdateSelectedClass<public>(Agent:agent):void = external {}

    # Updates *Selected Team* to `Agent`'s team.
    UpdateSelectedTeam<public>(Agent:agent):void = external {}

    # Sets the damage to be applied each tick within the volume. `Damage` is clamped between `1` and `500`.
    SetDamage<public>(Damage:int):void = external {}

    # Returns the damage to be applied each tick within the volume.
    GetDamage<public>()<transacts>:int = external {}

    # Is true when `Agent` is in the zone.
    IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently occupying the volume.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AgentEntersEvent` | `listenable(agent)` | Signaled when an `agent` enters the volume. Sends the `agent` entering the volume. |
| `AgentExitsEvent` | `listenable(agent)` | Signaled when an `agent` exits the volume. Sends the `agent` exiting the volume. |
| `PropEnterEvent` | `listenable(creative_prop)` | Signaled when a `creative_prop` enters the device volume. |
| `PropExitEvent` | `listenable(creative_prop)` | Signaled when a `creative_prop` exits the device volume. |

## Functions
| Function | Description |
| --- | --- |
| `UpdateSelectedClass` | Updates *Selected Class* to `Agent`'s class. |
| `UpdateSelectedTeam` | Updates *Selected Team* to `Agent`'s team. |
| `SetDamage` | Sets the damage to be applied each tick within the volume. `Damage` is clamped between `1` and `500`. |
| `GetDamage` | Returns the damage to be applied each tick within the volume. |
| `IsInVolume` | Is true when `Agent` is in the zone. |
| `GetAgentsInVolume` | Returns an array of agents that are currently occupying the volume. |

## Related
- [Health pipeline](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)
