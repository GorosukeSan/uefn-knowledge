# has_objective.SetObjective

> Summary: Replaces the objective.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## Declaration
```verse
# Replaces the objective.
SetObjective<native_callable><public>(InObjective:objective)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- v44.00: `Receive basic_quest as has_objective, SetObjective(another objective) → was Objective swapped → the objective that GetProgress on the quest side is based on` → `3.000000 -> 7.000000 (quest 7.000000)`

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

ReplaceObjective(Holder:has_objective, NewObjective:objective)<transacts>:void =
    # Replace the held objective
    Holder.SetObjective(NewObjective)
```
