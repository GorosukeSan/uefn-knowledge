# Start with a countdown once enough players have joined

> Summary: For games that start before everyone is in. It waits for a minimum number of players, counts down, and goes back to waiting if players drop below that number.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
If the game starts as soon as the first player loads, late joiners miss the opening. Waiting once is not enough either, because someone can leave during the countdown.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

countdown_start_device := class(creative_device):

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    # Fired when the count reaches 0
    @editable
    StartTrigger:trigger_device = trigger_device{}

    @editable
    MinPlayers:int = 2

    @editable
    CountdownSeconds:int = 10

    CountText<localizes>(Seconds:int):message = "Starting in {Seconds}"
    WaitText<localizes>:message = "Waiting for players"

    # Succeeds only while there are enough players
    HasEnoughPlayers()<transacts><decides>:void =
        GetPlayspace().GetPlayers().Length >= MinPlayers

    WaitForPlayers()<suspends>:void =
        loop:
            if (HasEnoughPlayers[]):
                break
            MessageDevice.Show(WaitText, ?DisplayTime := 1.0)
            Sleep(1.0)

    # true if the count finished, false if players dropped below the minimum
    RunCountdown()<suspends>:logic =
        var Remaining:int = CountdownSeconds
        loop:
            if (not HasEnoughPlayers[]):
                return false
            if (Remaining <= 0):
                return true
            MessageDevice.Show(CountText(Remaining), ?DisplayTime := 1.0)
            Sleep(1.0)
            set Remaining -= 1

    OnBegin<override>()<suspends>:void =
        loop:
            WaitForPlayers()
            Completed := RunCountdown()
            if (Completed?):
                break
        StartTrigger.Trigger()
```

### How it flows
1. `WaitForPlayers` checks every second until there are enough players.
2. `RunCountdown` counts one second at a time, re-checks the player count, and returns a `logic` saying whether it finished.
3. If players dropped out, the `loop` in `OnBegin` goes back to step 1; if the count finished, `StartTrigger` fires.

Waiting and counting are separate functions so that the retry is written in one place. Reading the `loop` in `OnBegin` tells you every condition for starting.

### Explanation
#### Express "enough players" as a function that can fail
```verse
# fragment
    HasEnoughPlayers()<transacts><decides>:void =
        GetPlayspace().GetPlayers().Length >= MinPlayers
```
It could return a `logic`, but with `<decides>` the caller can write both `HasEnoughPlayers[]` and `not HasEnoughPlayers[]` directly as conditions. The body is a single comparison, and if it does not hold the call fails.

`<transacts>` sits next to `<decides>` because `GetPlayers` is `<transacts>`, and a function called from an `if` condition must be able to roll back ([decides](../../verse-language/decides.md)).

`GetPlayers` returns human players only. Use `GetParticipants` if AI should count too.

#### Return whether the count finished
```verse
# fragment
            if (not HasEnoughPlayers[]):
                return false
            if (Remaining <= 0):
                return true
```
The two `if`s return opposite values, so they cannot be merged into one condition. Each leaves with `return`, so even without an `else if` they never both run.

Their order matters. If someone leaves during the last second, "not enough players" and "zero left" are true at the same time. Testing for zero first would start the game short of players, so the player count is checked first.

`return` leaves the function, loop and all. This `loop` can only be left by `return`, and it type-checks with no value written after it. If you change it to leave with `break`, write the value to return after the `loop` ([loop](../../verse-language/loop.md)).

#### Receive the result before testing it
```verse
# fragment
            Completed := RunCountdown()
            if (Completed?):
                break
```
This cannot be written as `if (RunCountdown()?)`. An `if` condition is a failure context, where functions that wait (`<suspends>`) cannot be called (V3512). Call it in the body, take the `logic`, then test it with `?` ([suspends](../../verse-language/suspends.md)).

`WaitForPlayers` needs no return value: the fact that it came back is the signal that there are enough.

#### Keep checking every second while counting
Checking only once would start the game even if someone left during the count. `RunCountdown` ends by returning `false` instead of restarting the count itself, so the next pass goes back to waiting and the waiting message returns naturally.

You could react to the leave event instead, but then you would have to hand a cancel signal from the event to the counting code. There is already a message every second, so checking at the same time is shorter.

#### The seconds are not exact
`Sleep(1.0)` returns on an update after one second has passed. Ten of them in a row take a little longer than one `Sleep(10.0)` ([order within a frame and Sleep](../01_VerseLanguage/FrameTimingAndSleep.md)). That does not matter for a countdown that lowers a number on screen, but if you race it against a `Sleep` of the same length, be careful which one finishes first.

### How to place it
1. Place one of this device in the level.
2. Place a HUD Message device and assign it to `MessageDevice`.
3. Place a Trigger device, assign it to `StartTrigger`, and connect the devices that should react to the start.
4. Set `MinPlayers` and `CountdownSeconds`.

### Variations
#### Start with fewer players after a time limit
```verse
# fragment: replaces OnBegin and adds a maximum waiting time
    @editable
    MaxWaitSeconds:float = 60.0

    OnBegin<override>()<suspends>:void =
        race:
            loop:
                WaitForPlayers()
                Completed := RunCountdown()
                if (Completed?):
                    break
            Sleep(MaxWaitSeconds)
        StartTrigger.Trigger()
```
`race` makes "enough players and count finished" compete with the time limit. Whichever finishes first wins and the other is cancelled at its next wait ([race](../../verse-language/race.md)). The limit is measured from `OnBegin`, so when it expires the game starts regardless of the player count, even mid-countdown.

#### Never stop once counting has begun
```verse
# fragment: replaces RunCountdown; once started it never stops
    RunCountdown()<suspends>:logic =
        var Remaining:int = CountdownSeconds
        loop:
            if (Remaining <= 0):
                return true
            MessageDevice.Show(CountText(Remaining), ?DisplayTime := 1.0)
            Sleep(1.0)
            set Remaining -= 1
```
Only the player check is removed. Use this when leaving players do not matter.

## Anti-patterns
- Checking the player count only once in `OnBegin`. Not everyone may be in yet. See [player join and round lifecycle](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md).
- Leaving the device `@editable` fields empty. Calls then do nothing.

Verification: the sample and fragments are type-checked on v44.10. Behavior in UEFN is unverified.

## Related
- [First to N points wins](RoundScore.md)
- [Player join and round lifecycle](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)
