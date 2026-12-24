# fort_round_manager

> Summary: Signals the start and end of each round and tells you which round it is. Use it for round-based games built with Scene Graph components.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## When to use it
Get it inside a component with `Entity.GetFortRoundManager[]`. The function can fail, so use it in an `if`.

A component's `OnBeginSimulation` does not necessarily coincide with the start of a round. Register work that should restart every round here, and you are called at the right time.

## How to use it
This example keeps firing a trap during each round, more often as the rounds go by.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Fires a trap more often as the rounds go by
round_trap_component<public> := class<final_super>(component):
    @editable
    TrapTrigger:?trigger_device = false

    @editable
    FirstInterval:float = 10.0

    @editable
    ShortestInterval:float = 2.0

    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Manager := Entity.GetFortRoundManager[]):
            set Subscriptions = array{Manager.SubscribeRoundStarted(OnRoundStarted)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    # This loop stops by itself when the round ends
    OnRoundStarted()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[], Trap := TrapTrigger?):
            Interval := Max(FirstInterval - 2.0 * (Manager.RoundNumber - 1), ShortestInterval)
            loop:
                Sleep(Interval)
                Trap.Trigger()
```

The function passed to `SubscribeRoundStarted` can be `<suspends>`, so `Sleep` and loops can be written directly. When the round ends it is stopped even in the middle, which saves you from building your own stop signal.

`RoundNumber` already has the new value when the function is called. The first round is 1, so 1 is subtracted.

## Behavior and notes
### Registering mid-round calls it at once
If you call `SubscribeRoundStarted` during a round, your function runs once immediately instead of waiting for the next round. You cannot miss the start, but starting the work yourself and then registering runs it twice. Leave the first run to the registration too.

### Cleaning up at the end
Lines after the point where the function was stopped do not run. Put cleanup that must happen in a `defer` in that function, or in a function registered with `SubscribeRoundEnded`. The latter cannot be `<suspends>`, so use `spawn` for anything that waits.

### When the number is 0
`RoundNumber` is 0 before the first round, keeps its value between rounds, and returns to 0 when the whole game ends. To show how many rounds were played in the final result, copy it to your own variable at the end of each round.

## Declaration
```verse
# This interface is implemented by the round manager living on the simulation entity.
fort_round_manager<native><public> := interface<epic_internal>:
    # Subscribed callbacks will be invoked in two scenarios:
    #  - When a new Fortnite round starts
    #  - If a round is ongoing, your callback will be invoked immediately
    # Upon the round ending, all callbacks will be canceled
    SubscribeRoundStarted<public>(Callback:type {_()<suspends>:void}):cancelable

    # Subscribed callbacks will be invoked when a Fortnite round ends
    SubscribeRoundEnded<public>(Callback:type {_():void}):cancelable

    # The current round number.
    #  - Starts at 0 before the first round begins.
    #   - Increments by 1 when a round starts, the value is already updated
    #  when SubscribeRoundStarted callbacks are invoked.
    #   - Retains its value between rounds - it is not reset when a round ends.
    #  - Resets to 0 when the game ends (after the final RoundEndEvent fires
    #   and before the EndGameEvent fires).
    var RoundNumber<public>:int
```

## Fields
| Field | Description |
| --- | --- |
| `RoundNumber` | The current round number. The first round is 1; it is 0 before that and after the game ends. |

## Functions
| Function | Description |
| --- | --- |
| `SubscribeRoundStarted` | Registers a function called at each round start. Called at once if a round is in progress. |
| `SubscribeRoundEnded` | Registers a function called at each round end. |

## Related
- [Joining and rounds](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)
- [Round score sample](../../../uefn/06_Samples/RoundScore.md)
