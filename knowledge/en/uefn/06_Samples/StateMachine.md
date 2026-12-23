# Switch cleanly between waiting, playing and result

> Summary: A state-switching shape for when the game flow grows and the "which state are we in" flags get tangled.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
With several logic flags such as "started" and "finished", impossible combinations like both being true can occur, and a button can restart a game that is already running.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Game phases. Things that cannot be true together go into one enum
game_phase := enum:
    Waiting
    Playing
    Result

phase_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    @editable
    PlaySeconds:float = 60.0

    @editable
    ResultSeconds:float = 5.0

    WaitingText<localizes>:message = "Press the button to start"
    PlayingText<localizes>:message = "Reach the goal"
    ClearText<localizes>:message = "Cleared"
    TimeUpText<localizes>:message = "Time up"

    var Cleared:logic = false

    OnBegin<override>()<suspends>:void =
        var Phase:game_phase = game_phase.Waiting
        loop:
            set Phase = RunPhase(Phase)

    # Runs the current phase to its end and returns the next one
    RunPhase(Phase:game_phase)<suspends>:game_phase =
        case (Phase):
            game_phase.Waiting => RunWaiting()
            game_phase.Playing => RunPlaying()
            game_phase.Result => RunResult()

    RunWaiting()<suspends>:game_phase =
        MessageDevice.Show(WaitingText, ?DisplayTime := 0.0)
        StartButton.InteractedWithEvent.Await()
        game_phase.Playing

    RunPlaying()<suspends>:game_phase =
        MessageDevice.Show(PlayingText, ?DisplayTime := 0.0)
        set Cleared = false
        race:
            block:
                GoalTrigger.TriggeredEvent.Await()
                set Cleared = true
            Sleep(PlaySeconds)
        game_phase.Result

    RunResult()<suspends>:game_phase =
        if (Cleared?):
            MessageDevice.Show(ClearText, ?DisplayTime := ResultSeconds)
        else:
            MessageDevice.Show(TimeUpText, ?DisplayTime := ResultSeconds)
        Sleep(ResultSeconds)
        game_phase.Waiting
```

### How it flows
1. The game state is a single `game_phase` value.
2. The `loop` in `OnBegin` takes what `RunPhase` returns as the next state.
3. `RunPhase` dispatches to one function per state with `case`.
4. Each function does the work and waiting of its state, then returns the next state.

The state changes in exactly one place, the return value, so nothing can switch it halfway. Where each state leads can be read from the last line of its function.

### Explanation
#### Put mutually exclusive facts into one enum
```verse
# fragment
game_phase := enum:
    Waiting
    Playing
    Result
```
Separate `logic` flags such as "started" and "finished" allow impossible combinations like both being true. An enum holds one state at a time, and no code is needed to check combinations.

#### Make the next state the return value
```verse
# fragment
        var Phase:game_phase = game_phase.Waiting
        loop:
            set Phase = RunPhase(Phase)
```
`Phase` is a local of `OnBegin`, not a member. No other code can write it, so every transition goes through this assignment. The state functions are `<suspends>`, and while one of them is waiting the loop does not advance.

#### List every value in case and leave out _
```verse
# fragment
        case (Phase):
            game_phase.Waiting => RunWaiting()
            game_phase.Playing => RunPlaying()
            game_phase.Result => RunResult()
```
An enum without `<open>` needs no `_` when every value is listed. Add a state and forget its arm, and the `case` becomes fallible; this function is not a failure context, so compilation stops ([case](../../verse-language/case.md)). A `_` arm would switch that check off.

A chain of `if` / `else if` has the same weakness. Branching on one value is a job for `case`.

#### Await only inside the state that cares
With `Subscribe`, the button handler runs in every state and must start by checking the state. With `Await` inside the state's own function, nobody is waiting in other states, so pressing the button during play does nothing.

The flip side is that input is not queued. A press during the result screen does not carry over to the next waiting state ([events and tasks](../01_VerseLanguage/EventAndTaskSemantics.md)).

#### Race the goal against the clock
```verse
# fragment
        race:
            block:
                GoalTrigger.TriggeredEvent.Await()
                set Cleared = true
            Sleep(PlaySeconds)
```
The arm that finishes first wins and the other is cancelled. Reaching the goal stops the `Sleep`; running out of time stops the wait for the goal, so a late touch cannot leak into the next game ([race](../../verse-language/race.md)).

The result is kept with `set Cleared = true`. The timeout arm writes nothing, so it must be reset to `false` right before the `race`. Forget that and a timed-out second game still shows the earlier clear.

#### Keep shared lines outside the branch
Only the message depends on `if (Cleared?):` in `RunResult`. The `Sleep` and the returned state happen regardless of the result, so they are written once, outside the branch. Written in both branches, a newly added kind of result could easily forget to wait.

### How to place it
1. Place this device plus one button, one trigger and one HUD Message device.
2. Assign the button to StartButton, the goal trigger to GoalTrigger and the HUD message to MessageDevice.
3. Set the time limit and the result display time with PlaySeconds and ResultSeconds.

### Variations
#### Add a state
```verse
# fragment: adds a countdown before play. Add Countdown to the enum and one line to the case
    RunCountdown()<suspends>:game_phase =
        Sleep(3.0)
        game_phase.Playing
```
Make RunWaiting return Countdown to put it in between. The other state functions stay as they are.

#### Restart from any state
```verse
# fragment: lets any phase be aborted. Replaces OnBegin
    @editable
    ResetButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        var Phase:game_phase = game_phase.Waiting
        loop:
            race:
                set Phase = RunPhase(Phase)
                block:
                    ResetButton.InteractedWithEvent.Await()
                    set Phase = game_phase.Waiting
```
The state's work races against the reset button. If the button wins, the running state is canceled and the game returns to waiting.

## Anti-patterns
- Putting cleanup after code that race may cancel; it will not run. Restore UI or input with [defer](../../verse-language/defer.md).
- Using spawn inside a state for work that should stop with the state. Keep it inside race or sync.

Verification: the sample is type-checked on v44.10. Behavior in UEFN and the fragments are unverified.

## Related
- [case](../../verse-language/case.md)
- [race](../../verse-language/race.md)
- [Time attack](TimeAttack.md)
