# end_game_device

> Summary: Ends the current round or the whole game whenever you decide.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for endings that the time and score settings of the island cannot express, such as "reached the goal" or "defeated the boss". To end only the round and make a team win, there is also `EndRound(Agent)` on [round_settings_device](../round_settings_device/README.md).

## How to use it
Call `Activate(Agent)`. There is no version without an `Agent`, so pass the player who caused the ending, such as the one who reached the goal.

This example shows the name of the first player to finish for 3 seconds, then ends the game.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

goal_finish_device := class(creative_device):

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    @editable
    EndGame:end_game_device = end_game_device{}

    @editable
    ResultSeconds:float = 3.0

    WinnerText<localizes>(Winner:agent):message = "{Winner} reached the goal!"

    OnBegin<override>()<suspends>:void =
        Winner := AwaitWinner()
        MessageDevice.Show(WinnerText(Winner), ?DisplayTime := ResultSeconds)
        Sleep(ResultSeconds)
        EndGame.Activate(Winner)

    # Waits for a finish that carries an agent
    AwaitWinner()<suspends>:agent =
        loop:
            MaybeAgent := GoalTrigger.TriggeredEvent.Await()
            if (Agent := MaybeAgent?):
                return Agent
```

The first finish is awaited in a `loop` with `Await`, so later finishers do not start the ending again. If code fires the trigger without an `agent`, the loop keeps waiting for the next finish.

*What to End* chooses between the round and the game, and *Winning Team* chooses the winner. To make the passed player's team win, set *Winning Team* to *Activating Team*.

## Behavior and notes
- `Activate` cannot be called in a failure context such as an `if` condition. Put the win check in the condition and `Activate` in the `then` part.
- When *Activating Team* is set, the game does not end if the passed player's team does not match.

## Declaration
```verse
# Used to configure rules that can end the current round or game.
end_game_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Ends the round/game. Uses `Agent`'s team to determine if the round/game ends when *Activating Team* is enabled.
    Activate<public>(Agent:agent):void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Activate` | Ends the round/game. Uses `Agent`'s team to determine if the round/game ends when *Activating Team* is enabled. |

## Related
- [First player to reach the target score wins](../../../uefn/06_Samples/RoundScore.md)
