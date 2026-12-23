# basic_quest.OnDeactivate

> Summary: Called when this quest deactivates; propagates to the `Objective`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Called when this quest deactivates; propagates to the `Objective`.
OnDeactivate<override><native><native_callable>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Activate → Deactivate` → `deactivate=ok log=[activate,deactivate]`

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

ondeactivate_example := class<abstract>(basic_quest):
    OnDeactivate<override>()<transacts>:void =
        (super:)OnDeactivate()
        Print("quest inactive")
```
