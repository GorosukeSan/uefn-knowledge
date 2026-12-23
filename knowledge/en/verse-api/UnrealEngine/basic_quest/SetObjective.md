# basic_quest.SetObjective

> Summary: Writes `Objective`, moves the contributing agents across and activates it if this quest is still running; completes this quest if the new objective is already complete.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Writes `Objective`, moves the contributing agents across and activates it if this quest is still running; completes this quest if the new objective is already complete.
SetObjective<override><native><final>(InObjective:(/Verse.org:)Progression.objective)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetObjective on an activated quest with an objective whose RequiredProgress is 0 (complete from the start)` → `complete=t log=[activate,complete(succeed)]`

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Assign(Q:basic_quest, O:objective)<transacts>:void =
    Q.SetObjective(O)
```
