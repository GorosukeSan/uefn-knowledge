# mutator_zone_device

> Summary: Changes the rules inside an area, such as gravity, building and weapons. It also tells you who is emoting there.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when a place should have its own rules, such as "no weapons in this plaza" or "low gravity in this room". Choose the rules in the Details panel. Verse switches the zone on and off and reacts to players entering and leaving.

If you only need to know who enters and leaves, [volume_device](../volume_device/README.md) is enough. This device is the one that reports when emotes start and end.

## How to use it
This example rewards a player who keeps dancing on the stage for 3 seconds.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

dance_stage_device := class(creative_device):

    @editable
    Stage:mutator_zone_device = mutator_zone_device{}

    @editable
    Granter:item_granter_device = item_granter_device{}

    @editable
    HoldSeconds:float = 3.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{Stage.AgentBeginsEmotingEvent.Subscribe(OnEmoteStarted)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEmoteStarted(Agent:agent):void =
        spawn{RewardDance(Agent)}

    RewardDance(Agent:agent)<suspends>:void =
        KeptDancing := race:
            block:
                Sleep(HoldSeconds)
                true
            block:
                AwaitEmoteEnd(Agent)
                false
        if (KeptDancing?, Stage.IsInVolume[Agent]):
            Granter.GrantItem(Agent)

    # Skip notices about other players
    AwaitEmoteEnd(Agent:agent)<suspends>:void =
        loop:
            Stopped := Stage.AgentEndsEmotingEvent.Await()
            if (Stopped = Agent):
                break
```

The `race` lets "3 seconds passed" and "stopped dancing" compete and returns the value of the one that ends first. `AgentEndsEmotingEvent` arrives for everyone, so the code checks that it is the player being waited for. `IsInVolume[]` is checked before the reward in case the player left the zone without an end notice.

To switch the rules over time, call `Enable` and `Disable` of the parent, [effect_volume_device](../effect_volume_device/README.md).

## Behavior and notes
- The emote events do not arrive when *Affects Players* is off or the player is on the *Safe Team*. Check these two settings if nothing happens.
- A player moved inside with `TeleportTo` was reported as inside by `IsInVolume[]` and `GetAgentsInVolume()` 0.5 seconds later (v44.00).
- `UpdateSelectedTeam(Agent)` and `UpdateSelectedClass(Agent)` change *Selected Team* and *Selected Class* to those of the given player. Use them when the target changes during play, such as a zone that serves the team holding a base.

## Declaration
```verse
# Used to specify a zone where custom gameplay effects can be applied (e.g. gravity, no build, no weapons).
mutator_zone_device<public> := class<concrete><final>(effect_volume_device):
    # Signaled when an `agent` in this zone begins emoting. This will not signal if the `agent` is on the *Safe Team* or if *Affects Players* is disabled.
    # Sends the `agent` that started emoting.
    AgentBeginsEmotingEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` in this zone ends emoting. This will not signal if the `agent` is on the *Safe Team* or if *Affects Players* is disabled.
    # Sends the `agent` that stopped emoting.
    AgentEndsEmotingEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` enters this zone.
    # Sends the `agent` entering this zone.
    AgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits this zone.
    # Sends the `agent` exiting this zone.
    AgentExitsEvent<public>:listenable(agent) = external {}

    # Updates *Selected Class* to `Agent`'s class.
    UpdateSelectedClass<public>(Agent:agent):void = external {}

    # Updates *Selected Team* to `Agent`'s team.
    UpdateSelectedTeam<public>(Agent:agent):void = external {}

    # Is true when `Agent` is in the zone.
    IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently occupying the volume.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AgentBeginsEmotingEvent` | `listenable(agent)` | Signaled when an `agent` in this zone begins emoting. This will not signal if the `agent` is on the *Safe Team* or if *Affects Players* is disabled. Sends the `agent` that started emoting. |
| `AgentEndsEmotingEvent` | `listenable(agent)` | Signaled when an `agent` in this zone ends emoting. This will not signal if the `agent` is on the *Safe Team* or if *Affects Players* is disabled. Sends the `agent` that stopped emoting. |
| `AgentEntersEvent` | `listenable(agent)` | Signaled when an `agent` enters this zone. Sends the `agent` entering this zone. |
| `AgentExitsEvent` | `listenable(agent)` | Signaled when an `agent` exits this zone. Sends the `agent` exiting this zone. |

## Functions
| Function | Description |
| --- | --- |
| `UpdateSelectedClass` | Updates *Selected Class* to `Agent`'s class. |
| `UpdateSelectedTeam` | Updates *Selected Team* to `Agent`'s team. |
| `IsInVolume` | Is true when `Agent` is in the zone. |
| `GetAgentsInVolume` | Returns an array of agents that are currently occupying the volume. |

## Related
- [Designing area detection (Volume / zone)](../../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)
