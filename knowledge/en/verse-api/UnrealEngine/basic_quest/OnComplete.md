# basic_quest.OnComplete

> Summary: Called when this quest completes; grants `Rewards` only for a `succeed_objective_reason`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Called when this quest completes; grants `Rewards` only for a `succeed_objective_reason`.
OnComplete<override><native><native_callable>(Reason:(/Verse.org:)Progression.complete_objective_reason)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- v44.00: `After Join, set progress to 3 (the target) → does it complete automatically and is the reward given?` → `granted=1 calls=1 log=[activate,join,complete(succeed)]`

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

oncomplete_example := class<abstract>(basic_quest):
    OnComplete<override>(Reason:complete_objective_reason)<transacts>:void =
        (super:)OnComplete(Reason)
        Print("quest complete")
```
