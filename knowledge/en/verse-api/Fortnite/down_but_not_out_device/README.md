# down_but_not_out_device

> Summary: Handles the "down but not out" state between being knocked down and being eliminated. It tells you about players being downed, revived or carried, and can down or revive them from Verse.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it on cooperative islands to announce a downed teammate or to pick everyone up at a break. To fine-tune the crawling speed or the time to revive, use the character's [fort_down_but_not_out_component](../fort_down_but_not_out_component/README.md).

## How to use it
This example tells everyone when a player is downed and revives everyone when the wave is cleared.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

rescue_support_device := class(creative_device):

    @editable
    DownState:down_but_not_out_device = down_but_not_out_device{}

    @editable
    WaveClearedTrigger:trigger_device = trigger_device{}

    @editable
    HUDMessage:hud_message_device = hud_message_device{}

    DownedText<localizes>:message = "A teammate is down"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            DownState.AgentDownedEvent.Subscribe(OnDowned)
            WaveClearedTrigger.TriggeredEvent.Subscribe(OnWaveCleared)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnDowned(Agent:agent):void =
        HUDMessage.Show(DownedText)

    OnWaveCleared(MaybeAgent:?agent):void =
        for (Player : GetPlayspace().GetPlayers()):
            DownState.Revive(Player)
```

`Revive` only affects players who are downed, so you can call it for everyone without filtering. It does not bring back players who have been eliminated. That is the job of respawning ([eliminations and respawns](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)).

### Counting downs and eliminations separately
When `AgentDownedEvent` arrives, the player can still be saved. It is too early for deciding that a team is wiped out, so count eliminations with `TeamMemberEliminatedEvent` of [team_settings_and_inventory_device](../team_settings_and_inventory_device/README.md).

## Behavior and notes
- By default, a player without teammates is eliminated directly instead of being downed. To allow it for a single player, set *Last Man Standing Mode* to *Yes* (tried in July 2024). Check this if `AgentDownedEvent` does not arrive while you test alone.
- Downing requires an island that is set up with teams. If players are still not downed, check *DBNO Enabled*. It is *Do Not Override* by default, so set it to *Yes* to allow downing from this device.
- `ShakeDownEvent` sends the aggressor and `ShakenDownEvent` the victim. The names are similar, so take care not to mix them up.

## Declaration
```verse
# Used to customize (or prevent) the 'down but not out' player state between 'healthy' and 'removed from game'.
down_but_not_out_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` is set to the `down but not out` player state.
    # Sends the `agent` that was downed.
    AgentDownedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` in the `down but not out` player state is picked up.
    # Sends the `agent` that was picked up.
    AgentPickedUpEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` in the `down but not out` player state is dropped.
    # Sends the `agent` that was dropped.
    AgentDroppedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` in the `down but not out` player state is thrown.
    # Sends the `agent` that was thrown.
    AgentThrownEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` in the `down but not out` player state is revived.
    # Sends the `agent` that was revived.
    AgentRevivedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` is the aggressor of a shake down.
    # Sends the `agent` that is the aggressor.
    ShakeDownEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` is the victim of a shake down.
    # Sends the `agent` that is the victim.
    ShakenDownEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Sets the `Agent` to the `down but not out` player state.
    Down<public>(Agent:agent):void = external {}

    # Sets the `Agent` to the `healthy` player state if they are in the `down but not out` player state.
    Revive<public>(Agent:agent):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AgentDownedEvent` | `listenable(agent)` | Arrives when a player is downed. Sends the player. |
| `AgentRevivedEvent` | `listenable(agent)` | Arrives when a downed player is revived. Sends the revived player. |
| `AgentPickedUpEvent` | `listenable(agent)` | Arrives when a downed player is picked up. Sends the player who was picked up. |
| `AgentDroppedEvent` | `listenable(agent)` | Arrives when a downed player is dropped. Sends the player who was dropped. |
| `AgentThrownEvent` | `listenable(agent)` | Arrives when a downed player is thrown. Sends the player who was thrown. |
| `ShakeDownEvent` | `listenable(agent)` | Arrives when a player performs a shake down. Sends the aggressor. |
| `ShakenDownEvent` | `listenable(agent)` | Arrives when a player is shaken down. Sends the victim. |

## Functions
| Function | Description |
| --- | --- |
| `Down` | Puts the player in the downed state. |
| `Revive` | Returns a downed player to the healthy state. |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |

## Related
- [Eliminations, respawns and end conditions](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)
- [fort_down_but_not_out_component](../fort_down_but_not_out_component/README.md)
