# Centralizing cleanup with defer

> Summary: `defer:` runs when its scope exits (normal end, cancellation after losing a race, component removal, session end). Use it to gather game-loop teardown, release of re-entry flags and restoring displays in one place. However, in sessions that do not use the Verse VM, a defer does not run if the task is stopped while waiting in a race, sync or rush written in the same function, so move the race into its own function.
> Applies to: UEFN v44.10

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
        AwaitGameEnd(Agent)

    # keep the race in a different function from the defer
    AwaitGameEnd(Agent:agent)<suspends>:void =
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
(type-checked, v44.10)
The defer runs whichever way it ends, so teardown is centralized. The `race` is split out into `AwaitGameEnd` so that the `defer` in `RunGame` also runs when the component is removed and the task is stopped midway (see section 4).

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
- The only wait here is `Sleep`, so the defer can sit in the same function. If you wait with `race` or `sync`, move that wait into its own function.

Use it for hiding a laser, `RemoveFromParent` of spawned entities, restoring colors, and so on. Verify by removing the component during a session.

### 3. Restore state flags within a stage with defer too
Right after `set Running = true`, write `defer: set Running = false`. Notifications from outside the stage (such as an NPC being defeated) can then be ignored with `Running?`.

### 4. defer as specified by the official docs
- defer runs when the **nearest scope** (an if branch, each iteration of for / loop, a block, each branch of race / spawn) exits, not the function. If there are several, they run **starting from the last written** (LIFO).
```verse
Run()<suspends>:void =
    defer:
        Print("runs second")
    defer:
        Print("runs first")
    Sleep(1.0)
```
- It also runs on return, cancellation after losing a race, and cancellation of a spawned task. If you write the release defer right after acquiring, it is released even when the timeout side wins.
- Sessions that do not use the Verse VM (BPVM) behave differently. Whether the defer runs depends on where the task was waiting when it was stopped (v44.10).

| Where it was waiting when stopped | Without the Verse VM | With the Verse VM |
|---|---|---|
| `Sleep` written in the same function as the `defer` | Runs | Runs |
| Inside another function it called | Runs | Runs |
| `race`, `sync` or `rush` written in the same function as the `defer` | **Does not run** | Runs |

- The same applies when it loses an outer `race` and when `OnSimulate` is stopped because the entity left the scene. If it is stopped at a `Sleep` after the `race` has finished, the defer runs.
- For cleanup you cannot afford to miss (releasing an input assignment, detaching a camera, restoring a flag), do not write the `race` directly in the function that has the `defer`. Move only the `race` into its own function and call it from there, as in the sample in section 1.
- **If the enclosing failure context fails and rolls back, the defer registration itself is undone and it does not run.** Do not put a cleanup defer inside an if condition or a `<decides>` function.
- Inside a defer you cannot write suspends calls (such as Sleep; 3512), failable expressions, `return` or break. An empty defer is only a warning (2001) and still builds, so watch for a body that is missing its indentation. `<transacts>` work and `spawn` are allowed, so do asynchronous cleanup by spawning from inside the defer.
- Do not rely on defer for cleanup when processing is aborted by a runtime error (such as overflow).
```verse
RunRound()<suspends>:void =
    defer:
        spawn{ FadeOutAndReset() }   # do not wait inside a defer
    PlayRound()
```

## Anti-patterns
- Writing defer after a race (if cancelled during the race it is never registered). Register before waiting.
- Writing cleanup only at the end of the normal path.

## Related
- [Using race / sync / branch and where they bite](RaceSyncBranch.md)
- [Concurrency rules](ConcurrencyRules.md)
- [Effect specifiers and no_rollback](EffectSpecifiersAndNoRollback.md)
