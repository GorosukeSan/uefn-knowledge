# player_counter_device

> Summary: Counts the players on the island or in an area and tells you whether the number matches a target.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when progress depends on how many players are there, not who: a door that opens with four players, or a match that starts when everyone is in the room. The info panel shows the current and required numbers in the world.

If one player entering is enough, `AgentEntersEvent` of [volume_device](../volume_device/README.md) will do. For teams fighting over an area, use [capture_area_device](../capture_area_device/README.md).

## How to use it
`CountSucceedsEvent` arrives when the count matches the target and `CountFailsEvent` when it does not. This gate can be passed only while enough players are present.

With the default settings, the device counts everyone on the island regardless of area, and only an exact number matches. For this example, turn on *Use Zone* in the editor to set the area, and set *Compare Player Count* to *Equal or More*. If it stays at *Equal To*, a gate for four closes when a fifth player arrives.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

group_gate_device := class(creative_device):

    @editable
    Counter:player_counter_device = player_counter_device{}

    @editable
    Gate:barrier_device = barrier_device{}

    @editable
    RequiredCount:int = 4

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Counter.SetTargetCount(RequiredCount)
        Counter.ShowInfoPanel()
        set Subscriptions = array:
            Counter.CountSucceedsEvent.Subscribe(OpenGate)
            Counter.CountFailsEvent.Subscribe(CloseGate)
        # Also runs one of the functions for the count at the start
        Counter.CompareToTarget()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OpenGate():void =
        Gate.Disable()

    CloseGate():void =
        Gate.Enable()
```

Subscribing alone does not match the gate to the state at the start. Calling `CompareToTarget` once after subscribing compares right away and sends one of the two events, so the same functions also set the first state.

After that, the device compares each time a player is counted or removed (the default setting). You can change the target with `SetTargetCount`, `IncrementTargetCount` or `DecrementTargetCount`, and each one compares again immediately. After `SetTargetCount`, however, an event arrives only when the result switches between success and failure (v44.10). To receive the same result again, call `CompareToTarget`.

### Acting on the counted players
The simplest way is to loop over `GetCountedAgents`. To send one signal per player to devices bound in the editor, call `TransmitForAllCounted`, which sends `CountedEvent` once for each counted player ([event binding](../../../uefn/04_Gameplay_Platform/DeviceEventBindingPatterns.md)).

### Choosing who is counted
To count players who checked in rather than players in an area, use `Register` and set *Count Registered Players* to *Intersection* in the editor. It then counts only registered players among those who meet the device's conditions. With the default *Union*, unregistered players who meet the conditions are counted too.

In v44.00, `Register` raised the count but `CountedEvent` did not arrive. Write the work for a registered player right after the `Register` call. `Unregister` does send `RemovedEvent`.

### Detecting team changes
When the count is limited to a team, `RemovedEvent` arrives for a player who moves to another team, no matter what caused the change. You can place one device per team to watch for this ([how to set it up](../../../uefn/04_Gameplay_Platform/TeamsAsIsolationZones.md), section 4).

## Behavior and notes
- `Reset` restores only the target. Counted players stay, so call `UnregisterAll` to empty the list.
- In v44.00, `Register` while disabled did not add the player. Call `Enable` first.
- Registering the same player twice kept the count at 1 (v44.00).
- `DecrementTargetCount` at 0 did not go below 0 (v44.00).

## Declaration
```verse
# Used to track and react to how many players are in a particular area, and optionally display that information in game.
player_counter_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the player count matches *Target Player Count*. The frequency of evaluation against *Target Player Count* can be controlled through the device settings.
    CountSucceedsEvent<public>:listenable(tuple()) = external {}

    # Signaled when the player count does not match *Target Player Count*. The frequency of evaluation against *Target Player Count* can be controlled through the device settings.
    CountFailsEvent<public>:listenable(tuple()) = external {}

    # Signaled when a valid player enters the zone and is counted. The frequency of evaluation against the *Target Player Count* can be controlled through the device settings.
    # Sends the `agent` that is now being counted.
    CountedEvent<public>:listenable(agent) = external {}

    # Signaled when a player is no longer counted by this device, such as when they leave the zone, leave the game, or are assigned to a different `team` or class.
    # Sends the `agent` that is no longer being counted.
    RemovedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets *Target Player Count* to the default value defined in the device settings. If *Target Player Count* was previously incremented or decremented, this reset immediately triggers a new comparison.
    (/Fortnite.com/Devices/player_counter_device:)Reset<public>():void = external {}

    # Increments *Target Player Count* by `1`. Immediately triggers a new comparison.
    IncrementTargetCount<public>():void = external {}

    # Decrements *Target Player Count* by `1`. Immediately triggers a new comparison.
    DecrementTargetCount<public>():void = external {}

    # Triggers an evaluation of the current count vs *Target Player Count*, signaling `CountSucceedsEvent` or `CountFailsEvent` based on the evaluation result.
    CompareToTarget<public>():void = external {}

    # Triggers `CountedEvent` for all `agent`s currently being counted.
    TransmitForAllCounted<public>():void = external {}

    # Adds the player to the registered player list.
    # *Track Registered Players* determines how registered players are counted.
    Register<public>(Agent:agent):void = external {}

    # Removes the player from the registered player list.
    # *Track Registered Players* determines how registered players are counted.
    Unregister<public>(Agent:agent):void = external {}

    # Clears all players from the list of registered players.
    # *Track Registered Players* determines how registered players are counted.
    UnregisterAll<public>():void = external {}

    # Show this device in the world as an info panel showing Current + Required player counts.
    ShowInfoPanel<public>():void = external {}

    # Hide this device info panel from the world.
    HideInfoPanel<public>():void = external {}

    # Returns whether this device is represented in the world as an info panel showing Current + Required player counts.
    IsShowingInfoPanel<public>()<transacts><decides>:void = external {}

    # Sets the number of players required for this counter to succeed. Immediately triggers a new comparison.
    SetTargetCount<public>(Count:int):void = external {}

    # Returns the number of players required for this counter to succeed.
    GetTargetCount<public>()<transacts>:int = external {}

    # Returns the number of players currently counted by this device
    GetCount<public>()<transacts>:int = external {}

    # Is true if the device is currently succeeding in its comparison.
    IsPassingTest<public>()<transacts><decides>:void = external {}

    # Is true if `Agent` is currently counted by this device.
    IsCounted<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently counted by the device.
    GetCountedAgents<public>()<reads>:[]agent = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CountSucceedsEvent` | `listenable(tuple())` | Arrives when a comparison finds that the count matches the target. |
| `CountFailsEvent` | `listenable(tuple())` | Arrives when a comparison finds that the count does not match the target. |
| `CountedEvent` | `listenable(agent)` | Arrives when a player enters the zone and is counted. Sends the player. |
| `RemovedEvent` | `listenable(agent)` | Arrives when a player is no longer counted, for example after leaving the zone or the game, or changing team or class. Sends the player. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Starts counting. |
| `Disable` | Stops counting. |
| `GetCount` | Returns the number of counted players. |
| `GetCountedAgents` | Returns the counted players. |
| `IsCounted` | Succeeds if the player is counted. |
| `SetTargetCount` | Sets the target and compares immediately. |
| `GetTargetCount` | Returns the target. |
| `IncrementTargetCount` | Increases the target by 1 and compares immediately. |
| `DecrementTargetCount` | Decreases the target by 1 and compares immediately. |
| `Reset` | Restores the target set in the editor. Compares immediately if the target had been incremented or decremented. |
| `CompareToTarget` | Compares the count with the target and sends the result event. |
| `IsPassingTest` | Succeeds if the comparison is currently succeeding. |
| `TransmitForAllCounted` | Sends `CountedEvent` for every counted player. |
| `Register` | Adds a player to the registered list. |
| `Unregister` | Removes a player from the registered list. |
| `UnregisterAll` | Clears the registered list. |
| `ShowInfoPanel` | Shows the panel with the current and required counts. |
| `HideInfoPanel` | Hides the panel. |
| `IsShowingInfoPanel` | Succeeds if the panel is shown. |

## Related
- [Binding events between devices](../../../uefn/04_Gameplay_Platform/DeviceEventBindingPatterns.md)
- [Using teams as isolation zones](../../../uefn/04_Gameplay_Platform/TeamsAsIsolationZones.md)
