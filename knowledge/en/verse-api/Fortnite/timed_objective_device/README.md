# timed_objective_device

> Summary: Creates an objective such as planting and defusing a bomb: a timer is started, and the other side tries to stop it before it completes.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when attackers start something and defenders come to stop it. Unlike a [timer_device](../timer_device/README.md), which only measures time, it is built around who started and who stopped it. If the goal is to destroy something, use [objective_device](../objective_device/README.md).

## How to use it
It ends in two ways: `EndedEvent` arrives when someone stops it, and `CompletedEvent` when time runs out or `Complete` is called. In this example, completing it wins the round for the team that started it, and stopping it wins for the team that stopped it.

With the default settings, any team can start it and any team can stop it. Set *Start Team Filter* to the attackers and *Stop Team Filter* to the defenders in the editor, so that attackers cannot win by stopping their own bomb. *Time* sets how long it takes to complete, 10 seconds by default.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

bomb_round_device := class(creative_device):

    @editable
    Bomb:timed_objective_device = timed_objective_device{}

    @editable
    RoundSettings:round_settings_device = round_settings_device{}

    OnBegin<override>()<suspends>:void =
        # Whichever happens first decides the round
        Winner := race:
            Bomb.CompletedEvent.Await()
            Bomb.EndedEvent.Await()
        RoundSettings.EndRound(Winner)
```

Both events send a player, but with different meanings. `CompletedEvent` sends the player who started it (or the one who completed it through `Complete`), and `EndedEvent` sends the player who stopped it. With the starting and stopping teams separated in the settings, both are on the winning side, so you can pass them straight to `EndRound`.

To drive it without a player touching it, call `Begin`, `Pause`, `Resume`, `End` or `Complete`. Each needs an `agent`, who is treated as the one interacting. `Enable` and `Disable` are also per player, so to keep spectating players from touching it, call `Disable` for each of them.

## Behavior and notes
- With the default settings in v44.00, `Begin`, `Pause`, `Resume` and `Complete` each sent the matching event once.
- To start over, stop the timer with `End` and then call `Restart`. Both `BeganEvent` and `RestartedEvent` arrive. Calling `Restart` while the timer is running does not bring the time back, and calling it while paused does not get it moving. Neither event arrives in those cases (v44.10).
- What happens after completion is set by *Completion Behavior* in the editor. With the default *Disable*, `Begin` has no effect until you call `Enable(Agent)`. With *Reset* you can call `Begin` right away, and with *Restart* it starts again by itself (v44.10).

## Declaration
```verse
# Configures game modes where players can start or stop timers to advance gameplay objectives, such as Attack/Defend Bomb objectives.
timed_objective_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the objective begins.
    # Sends the `agent` that started the timer.
    BeganEvent<public>:listenable(agent) = external {}

    # Signaled when the objective ends.
    # Sends the `agent` that stopped the timer.
    EndedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is paused.
    # Sends the `agent` that paused the timer.
    PausedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is resumed.
    # Sends the `agent` that resumed the timer.
    ResumedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is restarted.
    # Sends the `agent` that restarted the timer.
    RestartedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is completed.
    # Sends the `agent` that started the timer or completed the timer by calling `Complete`.
    CompletedEvent<public>:listenable(agent) = external {}

    # Enables the objective for `Agent`.
    Enable<public>(Agent:agent):void = external {}

    # Disables the objective for `Agent`.
    Disable<public>(Agent:agent):void = external {}

    # Makes this device visible.
    Show<public>():void = external {}

    # Makes this device invisible.
    Hide<public>():void = external {}

    # Starts the objective with `Agent` acting as the user the interacted this device.
    Begin<public>(Agent:agent):void = external {}

    # Ends the objective with `Agent` acting as the user the interacted this device.
    End<public>(Agent:agent):void = external {}

    # Pauses the objective with `Agent` acting as the user the interacted this device.
    Pause<public>(Agent:agent):void = external {}

    # Resumes the objective with `Agent` acting as the user the interacted this device.
    Resume<public>(Agent:agent):void = external {}

    # Restarts the objective with `Agent` acting as the user the interacted this device.
    Restart<public>(Agent:agent):void = external {}

    # Completes the objective with `Agent` acting as the user the interacted this device.
    Complete<public>(Agent:agent):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `BeganEvent` | `listenable(agent)` | Arrives when the objective begins. Sends the player who started it. |
| `EndedEvent` | `listenable(agent)` | Arrives when the objective ends. Sends the player who stopped it. |
| `PausedEvent` | `listenable(agent)` | Arrives when the objective is paused. Sends the player who paused it. |
| `ResumedEvent` | `listenable(agent)` | Arrives when the objective is resumed. Sends the player who resumed it. |
| `RestartedEvent` | `listenable(agent)` | Arrives when a stopped objective is restarted. Sends the player who restarted it. |
| `CompletedEvent` | `listenable(agent)` | Arrives when the objective is completed. Sends the player who started it or completed it through `Complete`. |

## Functions
| Function | Description |
| --- | --- |
| `Begin` | Starts the objective as that player. |
| `End` | Ends the objective as that player. |
| `Pause` | Pauses the objective. |
| `Resume` | Resumes the objective. |
| `Restart` | Restarts the objective while it is stopped. |
| `Complete` | Completes the objective. |
| `Enable` | Enables the objective for a player. |
| `Disable` | Disables the objective for a player. |
| `Show` | Shows the device. |
| `Hide` | Hides the device. |

## Related
- [round_settings_device, which ends the round](../round_settings_device/README.md)
- [objective_device, an object to destroy or protect](../objective_device/README.md)
