# round_settings_device

> Summary: Tells you when a round starts, ends a round with a chosen team as the winner, and opens or closes matchmaking.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to end a round on your own condition, such as "the first to reach the goal wins", instead of eliminations or time. If the winning team is fixed by a device rather than a player, `EndRound()` of [team_settings_and_inventory_device](../team_settings_and_inventory_device/README.md) is easier. To end the whole game, use [end_game_device](../end_game_device/README.md).

To receive the start and end of rounds without placing a device, use `fort_round_manager` ([round lifecycle](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)).

## How to use it
In this example the attackers win when one of them reaches the goal, and the defenders win if they hold out until time runs out.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

attack_defend_device := class(creative_device):

    @editable
    RoundSettings:round_settings_device = round_settings_device{}

    @editable
    Goal:trigger_device = trigger_device{}

    # Device for the defending team
    @editable
    Defenders:team_settings_and_inventory_device = team_settings_and_inventory_device{}

    @editable
    LimitSeconds:float = 180.0

    OnBegin<override>()<suspends>:void =
        RoundSettings.DisableEndRoundConditions()
        MaybeWinner := race:
            WaitGoal()
            WaitTimeout()
        if (Winner := MaybeWinner?):
            RoundSettings.EndRound(Winner)
        else:
            Defenders.EndRound()

    # Waits until an attacker steps on the goal
    WaitGoal()<suspends>:?agent =
        loop:
            MaybeAgent := Goal.TriggeredEvent.Await()
            if (Agent := MaybeAgent?, not Defenders.IsOnTeam[Agent]):
                return option{Agent}

    WaitTimeout()<suspends>:?agent =
        Sleep(LimitSeconds)
        false
```

`DisableEndRoundConditions` comes first to stop the end conditions in the island settings. After that the round continues until you end it, so always write the time-out side as well.

`race` returns the value of whichever finishes first: the `agent` who reached the goal, or `false` when time runs out. The final `if` is enough to decide the winner.

### Closing the island to new players
`DisableMatchmaking` stops new players from joining through matchmaking. Use it in a deciding final round, and call `EnableMatchmaking` before the next match. It only applies to published islands with matchmaking turned on in the island settings, so you cannot see its effect in an edit session.

### Changing content by round
Read the current number from `RoundNumber`. A device with a number in its round setting sends `RoundBeginEvent` only in that round, so you can also place one device per round and bind each to different devices (tried in August 2023).

## Declaration
```verse
# Used to customize gameplay for any round-based game. It generally defines what happens to the`agent`'s inventory and rewards in each round.
round_settings_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a game round starts.
    RoundBeginEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Enables the ability for players to Matchmake into the Island. Only applies to published games that have matchmaking turned on in the Island settings
    EnableMatchmaking<public>():void = external {}

    # Disables the ability for players to Matchmake into the Island. Only applies to published games that have matchmaking turned on in the Island settings
    DisableMatchmaking<public>():void = external {}

    # Toggles between `EnableMatchmaking` and `DisableMatchmaking`.
    ToggleMatchmaking<public>():void = external {}

    # Disables all end-round conditions. The round must be ended through calling `EndRound` or a creative event after this is called.
    DisableEndRoundConditions<public>():void = external {}

    # Ends the round immediately with `Agent`'s team set as the winner of the round.
    EndRound<public>(Agent:agent):void = external {}

    # The current round number.
    var<internal> RoundNumber<public>:int = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `RoundBeginEvent` | `listenable(tuple())` | Arrives when a round starts. |
| `RoundNumber` | `int` | The current round number. Read-only. |

## Functions
| Function | Description |
| --- | --- |
| `EndRound` | Ends the round at once with the given player's team as the winner. |
| `DisableEndRoundConditions` | Turns off all end conditions. The round must then be ended with `EndRound` or a creative event. |
| `EnableMatchmaking` | Allows players to join through matchmaking. |
| `DisableMatchmaking` | Stops players from joining through matchmaking. |
| `ToggleMatchmaking` | Switches matchmaking on or off. |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |

## Related
- [Player joins and the round lifecycle](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)
