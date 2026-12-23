# fort_round_manager

> Summary: This interface is implemented by the round manager living on the simulation entity.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Game`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `RoundNumber` | `var RoundNumber<public>:int` | The current round number. - Starts at 0 before the first round begins. - Increments by 1 when a round starts, the value is already updated when SubscribeRoundSt |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SubscribeRoundStarted](SubscribeRoundStarted.md) | Subscribed callbacks will be invoked in two scenarios: - When a new Fortnite round starts - If a round is ongoing, your |
| [SubscribeRoundEnded](SubscribeRoundEnded.md) | Subscribed callbacks will be invoked when a Fortnite round ends |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
