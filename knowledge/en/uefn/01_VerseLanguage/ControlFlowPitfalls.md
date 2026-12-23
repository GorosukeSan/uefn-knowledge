# Control-flow pitfalls (binding scope, case exhaustiveness, for and loop)

> Summary: Names bound inside `and` / `or` / `not` do not escape. Names bound in an if condition cannot be used in else. `break` is for loop only, and for has no break / continue. case accepts only certain types, and the exhaustiveness rules differ between closed and open enums. Refer to this when writing if / for / case / loop.
> Applies to: UEFN v43.00 | Confidence: Official docs (Book of Verse). Item 7 is Build-verified and item 8 is Partially verified

## Problem / Background
- In the body of `if ((X := A[0]) and (Y := A[1])):`, X and Y are undefined errors.
- Other languages' ways of writing "leave a for midway" or "skip to the next element" cannot be used as they are.
- When you add a value to an enum, how case exhaustiveness is checked depends on the kind of enum.

## Solution

### 1. Scope of bindings (official docs)
- A name bound in an if condition can be used only on the then side (referencing it in else is an error).
- `:=` inside `and` / `or` / `not` does not leak out. To use several bindings in the body, separate them with commas instead of `and`.
```verse
# fragment
if (First := Items[0], Second := Items[1]):   # with commas both are usable
    Swap(First, Second)
```
- E in `not (E := Find[])` cannot be used even on the then side (3506).
- An if condition needs at least one expression that can fail (`if (1 + 1):` or an empty condition is an error).

### 2. Evaluation of `and` / `or` / `not` (official docs)
- `and` does not evaluate the right side if the left fails, and `or` does not evaluate the right side if the left succeeds. Put expensive checks on the right. `and` binds tighter than `or`.
- Unlike unary `-`, `not` binds more loosely than comparisons and more tightly than `and` / `or`. `not A = B` is `not (A = B)`, and `not A = B and C = D` is `(not (A = B)) and (C = D)` (Official docs). To avoid misreading, writing `not (A = B)` with parentheses is recommended.
- Side effects inside `not` do not remain whether the inside succeeds or fails (-> [FailableRollback](FailableRollback.md)).

### 3. case (official docs)
- The usable types are only int, logic, char, string and enum (and refinement types). It cannot be used with float, objects or tuples.
- A closed enum (the default) needs no `_` if all values are written. Adding `_` after writing all values gives an unreachable warning. If only some values are written, write `_` or use it inside `<decides>` (it fails when nothing matches). With neither, 3512. A duplicate case or a case after `_` is 3616.
- `enum<open>` requires `_` or `<decides>` even if all values are written.
- To leave a deliberately unreachable case, put `@ignore_unreachable` on it.
- If an enumerator has the same name as a reserved word or an outer name, you can define it qualified, such as `(game_state:)Start`.
- An enum can only be written on the right-hand side of a module- or class-level definition (3502 inside a function, 3606 inside an expression).

When writing every value of a closed enum, when the enum is `enum<open>`, and when handling only some values:
```verse
using { /Verse.org/Simulation }

# The default enum is closed. Use it for kinds that will not gain values later
game_phase<public> := enum:
    Waiting
    Playing
    Finished

# Use enum<open> for kinds that may gain values later
drop_kind<public> := enum<open>:
    Coin
    Gem

# A class returning a label and a value per kind. Call Show from the code that updates the HUD
phase_presenter<public> := class:
    # Closed enum with every value written: no _ needed
    PhaseLabel<public>(Phase:game_phase):string =
        case (Phase):
            game_phase.Waiting => "Waiting"
            game_phase.Playing => "Playing"
            game_phase.Finished => "Finished"

    # enum<open>: _ is needed even when every value is written
    DropValue<public>(Kind:drop_kind):int =
        case (Kind):
            drop_kind.Coin => 1
            drop_kind.Gem => 10
            _ => 0

    # Handling only some values: inside <decides>, no match makes the whole function fail
    PlayingBonus<public>(Phase:game_phase)<decides><transacts>:int =
        case (Phase):
            game_phase.Playing => 2

    # Caller: give the failable function a default with or
    Show<public>(Phase:game_phase, Kind:drop_kind):void =
        Bonus := PlayingBonus[Phase] or 1
        Print("{PhaseLabel(Phase)}: {DropValue(Kind) * Bonus}")
```
(type-checked, v44.00)

### 4. Division of roles between for and loop (official docs)
- `break` is only inside `loop`. You cannot leave a for midway. If you want only the first match, `return` or use `first` (see section 5 of [FailableIdioms](FailableIdioms.md)).
- There is no `continue`. Write a filter in the for header.
```verse
using { /Verse.org/Simulation }

# A class that hands out rewards by score. Call EndRound from the code that ends the round
round_rewarder<public> := class:
    var Scores:[player]int = map{}

    # When only matching elements should be processed: filter in the condition instead of continue
    RewardTopPlayers<public>(Players:[]player):void =
        for (P : Players, P.IsActive[], Score := Scores[P], Score > 100):
            Reward(P)   # elements that fail do not run the body and are not in the result. Side effects go in the body

    # When you want an array of the matching elements: for is an expression that returns an array
    CollectHighScores<public>(Players:[]player):[]int =
        for (P : Players, Score := Scores[P], Score > 100):
            Score

    # When you want to leave at the first match: for has no break, so return
    FindFirstWinner<public>(Players:[]player):?player =
        for (P : Players, Score := Scores[P], Score >= 1000):
            return option{P}
        false

    Reward<public>(P:player):void =
        Print("give the reward")

    # Caller: use the returned array and option
    EndRound<public>(Players:[]player):void =
        RewardTopPlayers(Players)
        High := CollectHighScores(Players)
        Print("players over 100: {High.Length}")
        MaybeWinner := FindFirstWinner(Players)   # call a function without <transacts> outside the if condition
        if (Winner := MaybeWinner?):
            Reward(Winner)
```
(type-checked, v44.00)
- You cannot declare `var` in a for header. Listing several generators gives a Cartesian product (nested loops). `for (Opt?) {...}` with no generator runs zero or one time.
- A break in a nested loop leaves only the innermost one. A loop body needs at least one expression other than break. A loop with no wait (`Sleep` / `Await`, etc.) and no `break` / `return` is an error (an infinite immediate loop).
- `for (Index -> Element : array)` takes position and element together, and for a map, key and value.

### 5. `return` only in tail position (official docs)
`return` can be placed only where it is the last operation leaving the scope. An early return inside an if is possible, but it cannot be embedded in the middle of an expression. It cannot be written inside branch (3556; see section 5 of [ConcurrencyRules](ConcurrencyRules.md)), defer (see [DeferCleanup](DeferCleanup.md)) or a class block (see section 3 of [ClassInitialization](ClassInitialization.md)). Whether it can be written in a spawn body is Unverified.

### 6. Semicolons and commas (official docs)
`(1; 2)` evaluates in order and yields the last value; `(1, 2)` is a tuple. Writing `F(Log(); 42)` in function arguments becomes `F(42)` after Log. Mixing commas and semicolons in a for header or `array{}` is an error.

### 7. You cannot use `return` in the body of a `<decides>` function / do not write a failable expression directly in a `loop` body (Build-verified)
- Writing `return` inside a `<decides>` function is a build error. Return the value as the last expression, and when the condition is not met, leave the failing expression as it is and let the whole function fail.
- Writing a failable expression (a comparison such as `<`) directly in a `loop` body is a build error. Wrap it in `if (…):`.
```verse
using { /Verse.org/Simulation }

# A class that waits for the start condition. Call WaitUntilReady from the round-start code (a suspends context)
start_gate<public> := class:
    var Entries:[]int = array{}

    # Do not write return in a <decides> function
    HasAny<public>()<decides><transacts>:void =
        Entries.Length > 0    # if it fails, the function fails

    # When repeating until a condition holds: loop and break. Always include a wait (Sleep)
    WaitUntilReady<public>()<suspends>:void =
        loop:
            if (HasAny[]):    # do not write a failable expression directly in the loop body; wrap it in if
                break
            Sleep(0.5)
        Print("ready to start")
```
(type-checked, v44.00)

### 8. Mechanically enumerating the causes of "stopping" (Partially verified. Result of a script scan; the actual cause was not among the scan's findings)
When isolating a symptom where all of Verse stops, listing the following six points with a script and then reading them by hand narrows the candidates to a few.
1. A `loop` with no `Sleep` / `Await` and no `break` / `return` inside (a form that becomes an infinite immediate loop, or a form where only one branch waits).
2. A `loop` that runs only through escape routes (break).
3. A `loop` whose wait is in only one branch of an `if`.
4. Self-recursion of a function.
5. Cycles in "receive and send" relations of `scene_event`.
6. Immediate invocation by `Subscribe` (a form where the callback runs the moment you subscribe).
- As a result there were 0 places that would "definitely never stop", and only weak spots (such as a flush-type `loop` with no upper bound) were found. They can be picked up in review as future risks.

## Anti-patterns
- Chaining bindings with `and` and trying to use them in the body.
- Looking for break / continue inside for.
- Assuming an open enum case is fine without `_` because all values were listed.

## Related
- [FailableRollback.md](FailableRollback.md)
- [ConcurrencyRules.md](ConcurrencyRules.md)
- [EffectSpecifiersAndNoRollback.md](EffectSpecifiersAndNoRollback.md)
