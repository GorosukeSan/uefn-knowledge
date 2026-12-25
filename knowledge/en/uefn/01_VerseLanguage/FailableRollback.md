# Rollback in failure contexts (do not call side effects inside an if condition or not)

> Summary: If you call a state-changing function (a `<transacts>` function containing `set`, movement, teleport, etc.) inside an `if` condition or a `not`, the side effect is undone the moment the condition fails. It still builds, so it becomes a silent bug: "the value does not increase", "nothing moves". Always check this when writing or reviewing calls with side effects.
> Applies to: UEFN v43.00

## Problem / Background
- The condition clause of `if (...)`, the inside of `not`, the inside of `logic{}` / `option{}`, and the body of a `<decides>` function are "failure contexts" and are treated as transactions. If the whole condition fails, every `<transacts>` modification made inside it is rolled back.
- Typical examples:
  - A function does `set Kills += 1` and then returns via `logic` whether "the threshold was reached", and it is called as `if (AddKillAndCheck(Progress)?)` → below the threshold it returns false → the condition fails → the `set` is rolled back too, and the count stays at 1 forever.
  - A function moves an entity and returns "did it bounce" as `?T`, and it is called as `if (Entity.MoveAndCheckBounce(...)?)` → when it does not bounce (false), even the movement is undone and nothing moves.
  - `if (not Character.TeleportTo[...])` / `not SwapAndAddItem[...]` → even on success, the effect vanishes through the rollback of `not`'s failure context.
- Clue: Print lines tagged `(Rolling Back)` appear in the log.
- An easy one to miss is `if (not FortCharacter.TeleportTo[Target, Rotation]): Print("could not move")`. A successful teleport is rolled back, so it looks as if "success is returned but the position does not change". **When "success is returned but the position or value does not change", first suspect a side effect inside `not` / a condition clause.** You can find the same shape with a grep for `if\(not .*\[`.

## Solution

### 1. Do the side-effecting call outside the condition and only test the result
```verse
Bounced := Entity.MoveAndCheckBounce(Velocity, DeltaTime)   # call outside the condition (the move is committed)
if (Reflected := Bounced?):
    OnBounced(Reflected)

ReachedThreshold := AddKillAndCheck(Progress)            # the set is committed
if (ReachedThreshold?):
    GrantReward()
```

#### When the side effect should stay even on failure
Call a function that increments a count and returns "did it reach the threshold" outside the condition, and receive the return value in a variable.
```verse
using { /Verse.org/Simulation }

# A class that counts eliminations. Call OnEliminated from the elimination event handler
kill_tracker<public> := class:
    Threshold<public>:int = 5
    var Kills:int = 0

    # Updates the count, then returns whether the threshold was reached (a state-changing function)
    AddKillAndCheck<public>()<transacts>:logic =
        set Kills += 1
        logic{Kills >= Threshold}

    OnEliminated<public>():void =
        # Call side effects you want to keep even on failure outside the condition. The set is committed here
        Reached := AddKillAndCheck()
        # The condition only tests the return value
        if (Reached?):
            GrantReward()

    GrantReward<public>():void =
        Print("give the reward (eliminations {Kills})")
```
(type-checked, v44.00)

### 2. When you only want the success/failure of a `<decides>` function, receive it with `logic{}`
Instead of `not X[]`, receive it into a `logic{}` first, then test with `not Result?`.
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/Characters }

# A class that moves the player to a destination. Call MoveTo from wherever you want to move them
player_mover<public> := class:
    MoveTo<public>(Character:fort_character, Target:vector3, Rotation:rotation):void =
        # Only the success/failure is wanted: receive it in logic{} outside the condition. A successful move is committed
        Moved := logic{Character.TeleportTo[Target, Rotation]}
        if (not Moved?):
            Print("[exit] teleport failed")
```
(type-checked, v44.00)

### 3. Things you want committed only on success may, conversely, go inside the condition
For work using `<decides><transacts>` that aims at "commit if everything succeeds, undo everything if anything fails", calling it inside the condition is the correct use (→ [Atomic updates with transactions](AtomicTransactions.md)).
Rule of thumb: **is it a side effect you want to keep even on failure?** If so, put it outside the condition; if you want it kept only on success, put it inside.

### 4. Anything called inside `not` is rolled back even on success
`not` fails when its content succeeds. So the content's side effects disappear "when it succeeds". Call side effects outside `not` (in the success-side branch).

### 5. How writes inside a condition are undone
- The inside of an if condition, a `<decides>` function body and `not` run speculatively, and when they fail every `set` inside, including changes inside called methods, is undone. It is not a build error.
- `if (not F[])` fails `not` when F succeeds, so F's effect disappears. If you only want to handle failure, write `if (F[]) {} else { ... }`, or bind `Ok := logic{F[]}` **outside the if** and then use `if (not Ok?)` (the form in 2). Writing `logic{}` directly inside the condition still rolls back.
```verse
if (Process[]) {} else:
    Print("failed")          # effects on success are kept
```
- Effects inside `not` do not persist whether its content succeeds or fails. `not not X` can be used to test only "would X pass" without changing state.

### 6. Common cases and how to detect them
- Common cases:
  - Putting a failable check after the side effect you want to succeed (the teleport) in the same condition, as in `if (Agent.TeleportTo[...], FacesYaw[...])` → the moment the later one fails, the movement is rolled back too.
  - Writing a cache inside a `<decides>` condition → it is rolled back on every failure and searched again each time (a silent performance loss, not an error).
  - `option{Entity.AddTag(...)}`, a rescan in a `for` generator clause that rewrites other fields, and bundling the grant and the check into one condition as in `if (Inventory.AddItemDistribute(...).GetSuccess[])`.
- Fix: commit the side effect first, receive the result in a variable, then test it (1).
- Fine cases: save, purchase and exchange where you want to commit only when everything succeeds (3; fine if it is the last clause of the condition). `set` on a local `var` inside a function (not visible from outside).
- How to detect them: statically picking up writes inside if conditions / for clauses / `not` / `logic{}` / `option{}` / `<decides>` bodies gives many false positives. Separating "direct set" from "the callee writes" and following the call chain narrows the candidates down a lot. Then read each remaining candidate and fix only the real ones.

### 7. Do not put side effects in the condition part / filter of a `for` either
- Putting "equip the first item" in a `for` condition (filter) places it inside a failure context, so its side effects become subject to rollback. Rewrite it as a plain `for` loop body.
- Calling removal from the inventory (`RemoveItem` / `Unequip`) inside an `if` condition rolls the removal back if a later check fails. Receive the result in a variable and inspect it afterwards (1).

## Anti-patterns
- Calling an "update and return a boolean" function in a condition, as in `if (Manager.UpdateAndCheck(X)?)`.
- Writing failure handling as `if (not Inventory.AddItem[...])` (the grant is undone even on success). In the v43 digest, `inventory_component.AddItemDistribute` / `RemoveItem` do not fail and return a `result`, so receive `R := Inv.AddItemDistribute(Item)` outside the condition and then test with `if (R.GetError[])`.
- Calling state-changing functions in a for filter clause or inside `option{}`.
- Assuming "it built, so it is fine". Rollback is not a compile error (only a no_rollback function stops it, with 3512 → [Effect specifiers and no_rollback](EffectSpecifiersAndNoRollback.md)).
- Blaming physics, stasis or timing for "success is returned but nothing moves" and escaping to another implementation. First grep for `if\(not .*\[` and for `set` / movement inside condition clauses.

## Related
- [Atomic updates with transactions](AtomicTransactions.md)
- [Effect specifiers and no_rollback](EffectSpecifiersAndNoRollback.md)
