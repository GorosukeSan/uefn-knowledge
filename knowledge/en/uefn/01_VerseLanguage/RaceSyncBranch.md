# Using race / sync / branch and where they bite

> Summary: In `race`, the first branch to finish wins and the others are cancelled. If a wait function "cannot get its precondition and returns immediately", the whole race ends immediately, so make wait functions `Sleep(Inf)` on failure so they "never win". Receive the winner's value and do the follow-up outside the race. Refer to this when writing concurrent structures.
> Applies to: UEFN v43.00

## Problem / Background
- If a wait function in a race branch (`AwaitPlayerEliminated` and the like) completes without waiting because `GetFortCharacter[]` failed, a device is unset, or input could not be obtained, the other branch (such as the game body) is cancelled at once and the game ends immediately.
- If you Hide a UI inside a race branch, another branch waiting on `HiddenEvent` completes first and the follow-up processing is cut off.
- If you Await looping child tasks one by one in a for, an element that loops forever blocks the rest and cannot be stopped from outside.
- Verse `race` can only list statically written expressions, so you cannot directly write a race over as many elements as an array has.

## Solution
### 1. A wait function used in a race should `Sleep(Inf)` on failure
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }

survival_round_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                spawn{ReportRound(Player)}   # run one per player, concurrently

    ReportRound(Player:player)<suspends>:void =
        Survived := RunRound(Player)
        if (Survived?):
            Print("Survived")
        else:
            Print("Eliminated")

    # Return value: true if the player survived the full time
    RunRound(Player:player)<suspends>:logic =
        race:
            block:
                Sleep(60.0)
                true
            block:
                AwaitEliminated(Player)
                false

    AwaitEliminated(Player:player)<suspends>:void =
        if (Character := Player.GetFortCharacter[]):
            Character.EliminatedEvent().Await()
        else:
            Sleep(Inf)   # if the precondition is missing, never win
```
(type-checked, v44.00)
A design is also effective where an abstract component has `AwaitFail()<suspends>` with the contract "does not return until it fails", and derived components with no condition use `Sleep(Inf)`. If there is no failure condition at all, omit the race itself.

### 2. Receive the winner by the race's value and do follow-up outside the race

#### When you branch on which branch won
Make the last expression of each branch an enum value and receive it as the race's value. Do cleanup and branching after leaving the race.
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Which branch it ended on
dialog_choice<public> := enum:
    Closed
    Ok
    Cancel

dialog_component<public> := class<final_super>(component):
    # Signalled by the UI side
    ClosedEvent<public>:event() = event(){}
    OkEvent<public>:event() = event(){}
    CancelEvent<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        Choice := AwaitChoice()
        HideDialog()                       # clean up after leaving the race
        case (Choice):
            dialog_choice.Ok => GoNext()
            dialog_choice.Cancel => GoBack()
            dialog_choice.Closed => {}

    # The winning branch's value becomes the race's value
    AwaitChoice()<suspends>:dialog_choice =
        race:
            block:
                ClosedEvent.Await()
                dialog_choice.Closed
            block:
                OkEvent.Await()
                dialog_choice.Ok
            block:
                CancelEvent.Await()
                dialog_choice.Cancel

    HideDialog():void = Print("Close")
    GoNext():void = Print("Next")
    GoBack():void = Print("Back")
```
(type-checked, v44.00)

#### When you add a timeout
Make one branch a `Sleep` and return a value of the same type from both branches. `RunRound` in the sample of 1 has the same shape.
```verse
Cleared := race:
    block:
        RunSteps()
        true
    block:
        Sleep(TimeLimit)
        false
```
For waits on an external API, such as an NPC think loop, add a timeout with `race{ action; Sleep(Interval*2) }` to prevent hangs.

### 3. Make long-running child tasks stoppable from outside with spawn + race
```verse
using { /Verse.org/Simulation }

# Base that holds only the shared flow of a phase. The body is the derived OnBegin
game_phase<public> := class<abstract>:
    # Signal this to stop the phase from outside
    EndEvent<public>:event() = event(){}

    # Callable from an immediate context (a button handler, etc.). Returns at once
    Begin<public><final>(Participants:[]agent):void =
        spawn{Run(Participants)}

    Run<private>(Participants:[]agent)<suspends>:void =
        race:
            OnBegin(Participants)   # the derived body (an infinite loop is fine)
            EndEvent.Await()        # stop from outside

    OnBegin<protected>(Participants:[]agent)<suspends>:void

# The derived class writes only the body, no stop handling
countdown_phase<public> := class(game_phase):
    OnBegin<override>(Participants:[]agent)<suspends>:void =
        loop:
            Sleep(1.0)
            Print("Participants: {Participants.Length}")
```
(type-checked, v44.00)
Derived classes do not need to write stop handling.

### 4. sync to "wait until both complete" / keep the base OnSimulate and add a watcher
```verse
OnSimulate<override>()<suspends>:void =
    sync:
        (super:)OnSimulate()       # the base loop
        WatchCheckpoints()         # your own watcher
```

### 5. branch to run a sub-task within a stage in the background
Use `branch:` for work that only runs alongside the rest of the function, such as a sub-timer within a stage ("hide the guidance text after N seconds") while the main body keeps waiting. It is cancelled automatically when the caller's task ends or is cancelled.

If the function containing the branch ends first, the work stops there in a session with "Use Verse VM" off, and keeps running while the caller's task continues with it on (v44.10). If the function may return before the sub-timer finishes, start the timer with `spawn` (section 5 of [Concurrency rules](ConcurrencyRules.md)).

### 6. Waiting for "any one" of an array of any length: recursive bisecting race
```verse
using { /Verse.org/Simulation }

race_util<public> := module:
    # Waits until F finishes for any one element of Array and returns its value
    RaceArray<public>(Array:[]t, F(Element:t)<suspends>:u where t:type, u:type)<suspends>:u =
        if (Array.Length > 1, Mid := Floor(Array.Length / 2), L := Array.Slice[0, Mid], R := Array.Slice[Mid]):
            race:
                RaceArray(L, F)
                RaceArray(R, F)
        else if (First := Array[0]):
            F(First)
        else:
            Sleep(Inf)
            Err("unreachable")   # an unreachable expression to satisfy the return type u. The digest's Err takes a Message argument
```
(type-checked, v44.00)
`Err()` (no argument) also builds. However, the digest declares only `Err(Message:string)`, so the example is written as `Err("...")`.

To know which element won, make `F` an adapter that also returns an ID, such as `tuple(?agent, id)`.

### 7. Rules worth knowing
- race starts the branches from the top, and as soon as one branch completes without suspending, the race is decided and later branches are not started. The incident in 1 comes from this.
- For a race with a timeout that returns `option{V}` and `false`, state the return type explicitly as `?t` (otherwise it widens to `comparable` and cannot be unwrapped with `?`). If both branches already have the same type, as with `Cleared` in 2, there is no problem.
- `rush` does not cancel losing branches. Do not confuse it with race.
- A `branch` can stop when its function or the caller's task ends. Use spawn for work that must run to the end. Writing branch / rush directly in a loop body gives 3552.
- sync needs two or more branches that can suspend (3538). The form in 4 works because both are suspends.
- A `return` written directly in a branch returns from the whole function. At build time: a race as the last expression of a function gives 3534, a `break` in a race branch inside a loop gives 3581, and return / break inside a branch gives 3556 (-> [Concurrency rules](ConcurrencyRules.md)). Do not write them in branches; receive the winner's value and branch outside.
- Details -> [Concurrency rules](ConcurrencyRules.md).

## Anti-patterns
- Leaving the failure branch of a wait function empty (the race ends immediately).
- Performing an operation inside a race branch that satisfies another branch's completion condition (Hide, Signal). Do cleanup outside the race (-> 2).
- Awaiting sequentially as in `for (X : Items): X.RunForever()`.

## Related
- [Concurrency rules](ConcurrencyRules.md)
- [Centralizing cleanup with defer](DeferCleanup.md)
- [Compile error numbers and workarounds](CompileErrorCodes.md)
