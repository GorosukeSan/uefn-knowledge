# Concurrency rules (race / rush / sync / branch / spawn and cancellation)

> Summary: `race` does not start branches that have not started once it is decided. `rush` does not cancel the losing branches. `branch` is cancelled when the task that started it ends or is cancelled, and whether it also stops when its function ends depends on "Use Verse VM"; `spawn` survives in every case. Cancellation only takes effect at a suspension point. Refer to this when choosing a concurrency structure, or when writing early returns or cleanup after cancellation (implementation patterns are in [Using race / sync / branch and where they bite](RaceSyncBranch.md)).
> Applies to: UEFN v43.00

## Problem / Background
- race and rush differ by one keyword, but treat the losing branches in opposite ways.
- A save task started with branch can be cancelled halfway when the function containing the branch, or the caller's task, ends.
- A long loop with no suspension point runs to the end even if cancelled.
- A `return` inside a branch of a concurrent expression returns from the whole function, unlike how it looks.

## Solution

### 1. Properties of each expression
| Expression | Completes when | Other branches / tasks | Result |
|---|---|---|---|
| `sync` | all branches | - | a tuple in written order (not completion order) |
| `race` | the first branch | running branches are cancelled, **branches not yet started are not started** | the winning branch's value (type is the common supertype) |
| `rush` | the first branch | **not cancelled** (they run until the enclosing async context ends) | the first branch's value |
| `branch` | returns immediately | cancelled when the caller's task ends or is cancelled. What happens when the function ends depends on "Use Verse VM" (section 5) | none |
| `spawn` | returns immediately | outlives its creator | `task(t)` |

### 2. How a race is decided
- Branches start in order from the top. When a branch completes without suspending, the race is decided on the spot and not one line of the later branches runs. A branch that was running at the time of the decision advances to its next suspension point and is then cancelled.
- In the Blueprint VM (BPVM), later branches ran up to their first suspension point, but now they are not started in either the Verse VM or the Blueprint VM. Do not write code that assumes "the start of every branch always runs".
- The accident where a wait function that completes immediately ends the whole race immediately comes from this property (fix: section 1 of [Using race / sync / branch and where they bite](RaceSyncBranch.md)).

### 3. The result type of a race
If the branch types differ, the type becomes the most specific common supertype. If on timeout one side returns `option{V}` and the other returns `false`, then without a written type it widens to `comparable` and can no longer be unwrapped with `?` ("No overload of operator'?'"). Write the return type explicitly as `?t`.
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

answer_wait_component<public> := class<final_super>(component):
    # Signalled by whoever answers
    AnswerEvent<public>:event(int) = event(int){}

    OnSimulate<override>()<suspends>:void =
        Result := WaitValue(AnswerEvent, 10.0)
        if (Answer := Result?):          # the value can be unwrapped only if it arrived in time
            Print("Answer: {Answer}")
        else:
            Print("Timed out")

    # Writing the return type ?int makes both branches' values ?int
    WaitValue(Source:event(int), Limit:float)<suspends>:?int =
        race:
            block:
                Value := Source.Await()   # option{} is a failure context, so do not call suspends inside it (3512)
                option{Value}
            block:
                Sleep(Limit)
                false
```
(type-checked, v44.00)

### 4. sync needs two or more branches that can suspend
A sync with only one branch that can suspend gives 3538. Mixing in immediate expressions is fine.

### 5. Lifetimes of branch and spawn
Use `spawn` for work that must outlast the function, and `branch` for work that only runs alongside the rest of the function. What happens when the function containing the branch ends first depends on "Use Verse VM" in Session Options (v44.10).

| Situation | Off | On |
|---|---|---|
| The function containing the branch ends | Stops | Keeps running while the caller's task continues |
| The caller's task ends or loses a `race` | Stops | Stops |
| Started with `spawn` instead | Runs to the end | Runs to the end |

- Whenever it stops, its defer runs with either setting.
- To get the same behaviour with both settings, rely neither on it stopping at the end of the function nor on it continuing. To stop it at a set point, put the whole function that contains the branch in a `race`. Start work that must run to completion, such as saving or sending, with `spawn`.
- `spawn` can also be written inside a function without `<suspends>` and inside a constructor without specifiers. In a `<transacts>` function, or as the initial value of a module-level constant (`T:task(void) = spawn{W()}`), it is 3512 (see [spawn](../../verse-language/spawn.md)). The body must be a call to a `<suspends>` function. Spawning a `<decides>` function directly gives 3511 and 3538. Handle failure with an `if` inside a suspends wrapper, then spawn that.
- spawn absorbs suspends, and an if condition absorbs failure. This is why async work can be started from an immediate function. Writing `Sleep` / `Await` / `race` / `branch` and the like directly in an immediate context gives 3512 with the v44.10 type checker.
- A spawn body runs on the spot up to its first wait and then returns to the caller (see section 4 of [Invalidating spawned delayed work with a generation number](SpawnGenerationGuard.md)).
- According to the release notes, a bug that occurred when a parametric `<suspends>` function (one taking type parameters) was called with `spawn` was fixed in v44.00.
- Writing `return` / `break` in the body of a `branch` gives 3556. Do not touch outer control flow from inside a branch.

### 6. rush / branch cannot be written directly in a loop body
3552, to stop background tasks from growing without limit. Extract the contents into a `<suspends>` function and call that function from the loop.

### 7. return / break inside concurrent expressions
The build results differ by kind of branch.
| What you write | Result in v43.00 |
|---|---|
| a `return` written directly in a `race` / `sync` / `rush` branch | compiles |
| but a `return` in a branch when the `race` is the **last expression** of the function (the race's value is the return value as is) | 3534 `return must not occur as a subexpression of another return` |
| an expression after a `return` in a `sync` branch | warning 2000 (unreachable code) |
| `return` / `break` inside a `branch` | 3556 `return and break are disallowed in branch` |
| a `break` written in a `race` branch inside a `loop` | 3581 `break is not in a breakable context` (a branch of a concurrent expression is treated as outside the loop) |
- Runtime meaning: a `return` written directly in a branch abandons the concurrent expression and returns from the enclosing function. The defers of branches that have started run (for the exception in sessions without the Verse VM, see section 4 of [Centralizing cleanup with defer](DeferCleanup.md)), branches not yet started are skipped, and the code after the concurrent expression does not run either. Returning from a race branch in a Verse runtime outside UEFN behaved exactly this way.
- A `return` inside a **function called from** a branch only returns from that function, and the concurrent expression continues.
- You cannot exit a loop from a branch of a concurrent expression. For an iteration you want to leave, take the branch's result value (such as the race winner's value) and `break` **outside** the concurrent expression.
- Recommended: do not write `return` / `break` in the branches of a concurrent expression; take the branch result value and branch outside. This avoids 3534 / 3581 and reads better too.

Look at the race result inside a loop and exit (no break inside a branch):
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

ticker_component<public> := class<final_super>(component):
    # Signalled by whoever stops it
    StopEvent<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        loop:
            Stopped := race:
                block:
                    StopEvent.Await()
                    true
                block:
                    Sleep(1.0)
                    false
            if (Stopped?) then break   # exit outside the race, not inside a branch
            Print("1 second passed")
        Print("Stopped")
```
(type-checked, v44.00)

### 8. Cancellation is cooperative
- Cancellation is checked only at suspension points (`Sleep`, calls to suspends functions, entering and leaving structured concurrent expressions, while waiting in `Await`). A for loop with no suspension point runs to the end even if cancelled. Put `Sleep(0.0)` inside a long loop (it also yields execution to other tasks).
- Cancellation cascades from parent to child. Even a cancelled branch runs its defer (see [Centralizing cleanup with defer](DeferCleanup.md)).
- `Sleep(0.0)` waits until the next tick (see [Same-frame processing order and when to use Sleep](FrameTimingAndSleep.md)).
- A `loop` needs at least one wait or `break` / `return`; without one it is 3579 (infinite immediate loop).

### 9. A failure context and suspends cannot be mixed
- `<suspends>` and `<decides>` cannot be put on the same function (3656). Extract the check into a `<decides>` function and call it inside the suspends function as `if (Check[X])`.
- You cannot call a suspends function inside a failure context. `if (V := AsyncGet()?)` is 3512. Receive it first with `R := AsyncGet()`, then `if (V := R?)`.

### 10. `Err()` is an unrecoverable runtime error
`Err("msg")` is not a failure but an unrecoverable runtime error, and the v43 digest describes it as "Halts the Verse runtime". Inside a spawned task it does not affect only that task. In v44.10 sessions, calling `Err()` in a spawned task also stopped the code that spawned it and another task spawned earlier from the same device, without running their `defer`. Loops in another component and another device kept running until the error window was closed. Choosing Yes in that window ends the game.

How much stops on a runtime error depends on the case. The [official documentation](https://dev.epicgames.com/documentation/fortnite/technical-performance-in-fortnite) says that Verse stops for the device where the error occurred, that other devices may keep running, and that this may change. On the other hand, when a type that is not allowed was passed to a conversation AI in v43.12, all Verse in the session stopped ([AI NPCs and conversations](../04_Gameplay_Platform/ConversationsAndPersonaNpc.md)). Do not rely on other devices continuing to run.

Design so that it is not used in production, and if you do use it, make the cause traceable from the message (see section 5 of [Returning success and reason](OutcomeTypes.md)).

## Anti-patterns
- Putting a task that never ends in a rush branch.
- Starting work that must complete with branch.
- Putting a heavy for loop in a race branch and expecting a timeout to stop it.
- Thinking a `return` inside a branch ends "only that branch".
- Trying to leave a loop with `break` in a race branch inside the loop (3581).

## Related
- [Using race / sync / branch and where they bite](RaceSyncBranch.md)
- [Invalidating spawned delayed work with a generation number](SpawnGenerationGuard.md)
- [Centralizing cleanup with defer](DeferCleanup.md)
- [Same-frame processing order and when to use Sleep](FrameTimingAndSleep.md)
- [Effect specifiers and no_rollback](EffectSpecifiersAndNoRollback.md)
- [Returning success and reason](OutcomeTypes.md)
- [Compile error numbers and workarounds](CompileErrorCodes.md)
