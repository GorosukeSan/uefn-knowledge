# Centralizing cleanup with defer

> Summary: `defer:` runs when its scope exits (normal end, cancellation after losing a race, component removal, session end). Use it to gather game-loop teardown, release of re-entry flags and restoring displays in one place. However, there is a case where the defer of a function called as a race branch did not run, so put cleanup you cannot afford to miss outside the race.
> Applies to: UEFN v43.00 | Confidence: Official docs

## Problem / Background
- Writing cleanup for each exit path (clear / fail / leave / session end / component removed) leaves gaps.
- `OnSimulate` is cancelled when the component is removed or the session ends, but without an explicit end callback the visuals remain (a laser does not disappear, blinking leaves it hidden, and so on).

## Solution
### 1. Register defer right at the start, then race
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

challenge_component<public> := class<final_super>(component):
    # Signalled by whoever accepts a challenge (button logic, etc.)
    ChallengeRequested<public>:event(agent) = event(agent){}
    # Signalled by whoever reports that the challenger left
    ChallengerLeft<public>:event(agent) = event(agent){}
    # Set only during a challenge. Outside notifications are ignored while it is empty
    var Challenger<private>:?agent = false

    OnSimulate<override>()<suspends>:void =
        loop:
            Agent := ChallengeRequested.Await()
            RunGame(Agent)

    RunGame(Agent:agent)<suspends>:void =
        set Challenger = option{Agent}
        defer:                          # register before waiting. Runs whether it ends by clear, leave or cancellation
            ShowStatus("")
            set Challenger = false
        ShowStatus("Challenge in progress")
        race:
            RunGameBody()
            AwaitChallengerLeft(Agent)

    RunGameBody()<suspends>:void =
        Sleep(30.0)

    AwaitChallengerLeft(Agent:agent)<suspends>:void =
        loop:
            Left := ChallengerLeft.Await()
            if (Left = Agent):
                break

    ShowStatus(Text:string):void =
        Print(Text)
```
(type-checked, v44.00)
The defer runs whichever way it ends, so teardown is centralized (a function called as a race branch had a case where it did not run; see section 4).

### 2. A defer at the top of OnSimulate = a hook for component removal and session end
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Component that blinks the mesh on the same entity
blink_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Mesh := Entity.GetComponent[mesh_component]):
            defer:
                set Mesh.Visible = true   # make it visible again when the component is removed
            loop:
                set Mesh.Visible = false
                Sleep(0.5)
                set Mesh.Visible = true
                Sleep(0.5)
```
(type-checked, v44.00)
- Write the defer in the body after the condition succeeds, not inside the if condition (inside the condition, a failure cancels the registration itself → 4).
Use it for hiding a laser, `RemoveFromParent` of spawned entities, restoring colors, and so on. Verify by removing the component during a session.

### 3. Restore state flags within a stage with defer too
Right after `set Running = true`, write `defer: set Running = false`. Notifications from outside the stage (such as an NPC being defeated) can then be ignored with `Running?`.

### 4. defer as specified by the official docs
- (Official docs) defer runs when the **nearest scope** (an if branch, each iteration of for / loop, a block, each branch of race / spawn) exits, not the function. If there are several, they run **starting from the last written** (LIFO).
```verse
# fragment
Run()<suspends>:void =
    defer:
        Print("runs second")
    defer:
        Print("runs first")
    Sleep(1.0)
```
- (Official docs) It also runs on return, cancellation after losing a race, and cancellation of a spawned task. If you write the release defer right after acquiring, it is released even when the timeout side wins.
  - Disputed (the official docs say it runs; in v43.00 there was a case in the editor where it did not; partially verified): when a function called as a `race` branch (and waiting in another `race` inside it) was stopped because another branch of the outer `race` finished first, the defer registered at the top of that function did not run (the Print inside the defer did not appear and the cleanup was not done). The defer in the outer `block:` of the same code (the side that left normally after the race finished) did run. How far this extends (nesting depth, whether the branch is a `<suspends>` function) is unconfirmed.
  - How to write it for now: for cleanup you cannot afford to miss (releasing an input assignment, detaching a camera, restoring a flag), do not acquire it inside a race branch and restore it with a defer there; acquire it outside the race and restore it with a defer in a scope that exits normally after the race, or in a statement after the race.
- (Official docs) **If the enclosing failure context fails and rolls back, the defer registration itself is undone and it does not run.** Do not put a cleanup defer inside an if condition or a `<decides>` function.
- (Official docs) Inside a defer you cannot write suspends calls (such as Sleep; 3512), failable expressions, `return` or break, and an empty defer is an error. `<transacts>` work and `spawn` are allowed, so do asynchronous cleanup by spawning from inside the defer.
- Whether defer runs when processing is aborted by a runtime error (such as overflow) is not confirmed (Unverified). Do not rely on defer as "cleanup after a runtime error".
```verse
# fragment
RunRound()<suspends>:void =
    defer:
        spawn{ FadeOutAndReset() }   # do not wait inside a defer
    PlayRound()
```

## Anti-patterns
- Writing defer after a race (if cancelled during the race it is never registered). Register before waiting.
- Writing cleanup only at the end of the normal path.

## Related
- [RaceSyncBranch](RaceSyncBranch.md)
- [ConcurrencyRules](ConcurrencyRules.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
