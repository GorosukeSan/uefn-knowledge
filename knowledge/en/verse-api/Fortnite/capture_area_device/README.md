# capture_area_device

> Summary: Creates an area for teams to fight over or a drop-off point for items. It tells you who entered and which team took it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for control points, a hill that gives points while held, or item deliveries. If you only need to know that someone entered, [volume_device](../volume_device/README.md) needs less setup, and [player_counter_device](../player_counter_device/README.md) decides by the number of players. To define how capturing progresses yourself, see the Verse [capture zone sample](../../../uefn/06_Samples/CaptureZone.md).

## How to use it
In this example, members of the team that holds the area keep scoring while they stand inside it.

With the default settings, no team can capture the area, so set *Can be Captured By Team* to *All* in the editor. The code gives the points, so leave *Periodic Scoring* on the device at *Off*. Using both scores twice.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Teams }
using { /Verse.org/Simulation }

hill_score_device := class(creative_device):

    @editable
    Hill:capture_area_device = capture_area_device{}

    @editable
    ScoreManager:score_manager_device = score_manager_device{}

    @editable
    ScoreInterval:float = 2.0

    # The team holding the area. Empty while neutral
    var MaybeOwner:?team = false
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Hill.ControlChangeEvent.Subscribe(OnCaptured)
            Hill.NeutralizeEvent.Subscribe(OnNeutralized)
        loop:
            Sleep(ScoreInterval)
            GiveScore()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnCaptured(Agent:agent):void =
        if (Team := GetPlayspace().GetTeamCollection().GetTeam[Agent]):
            set MaybeOwner = option{Team}

    OnNeutralized(MaybeAgent:?agent):void =
        set MaybeOwner = false

    GiveScore():void =
        Teams := GetPlayspace().GetTeamCollection()
        if (OwnerTeam := MaybeOwner?):
            for (Agent : Hill.GetAgentsInVolume(), Teams.IsOnTeam[Agent, OwnerTeam]):
                ScoreManager.Activate(Agent)
```

`ControlChangeEvent` sends the player who took the area, not the team. The example converts it to a team and remembers that, so scoring continues even if that player leaves the island. When giving points, the `for` filter picks only the members of that team who are inside. When the area becomes neutral, `NeutralizeEvent` clears it.

### Choosing an event
| What you want to know | Event |
| --- | --- |
| Someone entered or left | `AgentEntersEvent`, `AgentExitsEvent` |
| The first player entered an empty area, or the last one left | `FirstAgentEntersEvent`, `LastAgentExitsEvent` |
| Capturing started or finished | `ControlChangeStartsEvent`, `ControlChangeEvent` |
| An opponent is contesting the area | `AreaIsContestedEvent` |
| An item was delivered or consumed | `ItemIsDeliveredEvent`, `ItemIsConsumedEvent` |

Read the progress of a capture from `CaptureProgress`. It goes from `0.0` to `1.0`, so it fits a progress bar as it is. With the default settings, however, *Control Time* is *Instant* and the capture completes as soon as someone enters. Set a number of seconds to show progress. If the device supports neutralization or decay, it drops back toward `0.0`.

### Changing the owner from code
`GiveControl(Agent)` gives the area to that player's team, and `Neutralize` makes it nobody's. `Reset` also clears control, but `NeutralizeEvent` did not arrive (v44.00). If lights or scores follow the event, use `Neutralize`.

Two functions prevent capturing, and they treat `GiveControl` differently (v44.00).

- `Disable` stops the whole device, including `GiveControl`. According to the digest, `CaptureProgress` also becomes `0.0`.
- `DisallowCapture` stops players from capturing, but `GiveControl` from code still works. Use this one to set the owner as part of the story.

## Behavior and notes
- In v44.00, `SetRadius` and `SetHeight` accepted values up to 5.0, and larger values became 5.0. The digest gives the unit as meters, but *Capture Radius* in the editor is in tiles. At the default 0.25, a player 1.5 m to the side of the center was already inside (v44.00). Do not rely on the number alone. Stand in the area and check its size.
- `GetAgentsInVolume` and `IsInArea` look at who is inside at that moment. Players teleported into the area were counted too (v44.00). `TeleportTo` failed when the destination was exactly at floor height in the center, so aim about 150 cm above it.
- Only `NeutralizeEvent` sends an `?agent`. There may be no player responsible, so check it before use.

## Declaration
```verse
# Used to create a zone that can trigger effects once players enter it. Can be set up to be capturable by a team, to provide a score while held, or to require a specific item as a drop-off.
capture_area_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` enters this device area.
    # Sends the `agent` that entered this device area.
    AgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits this device area.
    # Sends the `agent` that exited this device area.
    AgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when the first `agent` enters this device area.
    # Sends the `agent` that entered this device area.
    FirstAgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when the last `agent` exits this device area.
    # Sends the `agent` that exited this device area.
    LastAgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when this device is contested.
    # Sends the `agent` that is contesting this device.
    AreaIsContestedEvent<public>:listenable(agent) = external {}

    # Signaled when this device is scored.
    # Sends the `agent` that scored this device.
    AreaIsScoredEvent<public>:listenable(agent) = external {}

    # Signaled when this device control change starts.
    # Sends the `agent` that is triggering this device control change.
    ControlChangeStartsEvent<public>:listenable(agent) = external {}

    # Signaled when this device control changes.
    # Sends the `agent` that triggered this device control change.
    ControlChangeEvent<public>:listenable(agent) = external {}

    # Signaled when this device enters the neutralized state.
    # Sends the `agent` that was responsible for neutralizing the area (the player in the area at the time of neutralization, prioritized by the one who has been in the area the longest), if one exists.
    NeutralizeEvent<public>:listenable(?agent) = external {}

    # Signaled when an item is consumed by this device.
    # Sends the `agent` that provided the item to this device.
    ItemIsConsumedEvent<public>:listenable(agent) = external {}

    # Signaled when an item is delivered to this device.
    # Sends the `agent` that delivered the item to this device.
    ItemIsDeliveredEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Toggles between `Enable` and `Disable`.
    ToggleEnabled<public>():void = external {}

    # Allows this device to be captured.
    AllowCapture<public>():void = external {}

    # Disallows this device from being captured.
    DisallowCapture<public>():void = external {}

    # Toggles between `AllowCapture` and `DisallowCapture`.
    ToggleCaptureAllowed<public>():void = external {}

    # Resets control of this device for all teams.
    (/Fortnite.com/Devices/capture_area_device:)Reset<public>():void = external {}

    # Gives control of this device to the capturing `agent`'s team.
    GiveControl<public>(Agent:agent):void = external {}

    # Clears control of this device for all teams.
    Neutralize<public>():void = external {}

    # The current capture progress of the capture area.
    # As a team captures the area, the value will increase from 0.0 to 1.0, with 1.0 representing a fully captured area.
    # If the device supports neutralization or decay, the value will drop back towards 0.0 as it returns to neutral.
    # If the device is disabled, the capture progress is set to 0.0.
    var<private> CaptureProgress<public>:float = external {}

    # Activates the objective pulse for this device.
    ActivateObjectivePulse<public>():void = external {}

    # Deactivates the objective pulse for this device.
    DeactivateObjectivePulse<public>():void = external {}

    # Sets the *Capture Height* (in meters) of the capture area.
    SetHeight<public>(Height:float):void = external {}

    # Returns the *Capture Height* (in meters) of the capture area.
    GetHeight<public>()<reads>:float = external {}

    # Sets the *Capture Radius* (in meters) of the capture area.
    SetRadius<public>(Radius:float):void = external {}

    # Returns the *Capture Radius* (in meters) of the capture area.
    GetRadius<public>()<reads>:float = external {}

    # Returns an array of agents that are currently occupying the Capture Area.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}

    # Is true when `Agent` is in the Capture Area.
    IsInArea<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AgentEntersEvent` | `listenable(agent)` | Arrives when a player enters. Sends the player. |
| `AgentExitsEvent` | `listenable(agent)` | Arrives when a player exits. Sends the player. |
| `FirstAgentEntersEvent` | `listenable(agent)` | Arrives when the first player enters. Sends the player. |
| `LastAgentExitsEvent` | `listenable(agent)` | Arrives when the last player exits. Sends the player. |
| `AreaIsContestedEvent` | `listenable(agent)` | Arrives when the area is contested. Sends the contesting player. |
| `AreaIsScoredEvent` | `listenable(agent)` | Arrives when the area scores. Sends the scoring player. |
| `ControlChangeStartsEvent` | `listenable(agent)` | Arrives when control starts to change. Sends the player causing it. |
| `ControlChangeEvent` | `listenable(agent)` | Arrives when control changes. Sends the player who took it. |
| `NeutralizeEvent` | `listenable(?agent)` | Arrives when the area becomes neutral. Sends the player inside who has been there the longest, if any. |
| `ItemIsConsumedEvent` | `listenable(agent)` | Arrives when an item is consumed. Sends the player who provided it. |
| `ItemIsDeliveredEvent` | `listenable(agent)` | Arrives when an item is delivered. Sends the player who delivered it. |
| `CaptureProgress` | `float` | The capture progress (0.0 to 1.0). Read-only. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |
| `ToggleEnabled` | Switches between enabled and disabled. |
| `AllowCapture` | Allows players to capture the area. |
| `DisallowCapture` | Prevents players from capturing the area. |
| `ToggleCaptureAllowed` | Switches whether the area can be captured. |
| `GiveControl` | Gives control to the player's team. |
| `Neutralize` | Clears control and sends `NeutralizeEvent`. |
| `Reset` | Resets control for all teams. |
| `GetAgentsInVolume` | Returns the players inside. |
| `IsInArea` | Succeeds if the player is inside. |
| `SetRadius` | Sets the radius in meters. |
| `GetRadius` | Returns the radius in meters. |
| `SetHeight` | Sets the height in meters. |
| `GetHeight` | Returns the height in meters. |
| `ActivateObjectivePulse` | Starts the objective pulse for this device. |
| `DeactivateObjectivePulse` | Stops the objective pulse. |

## Related
- [Capture a zone by staying in it](../../../uefn/06_Samples/CaptureZone.md)
- [capture_item_spawner_device, which spawns a flag](../capture_item_spawner_device/README.md)
