# basic_quest.OnActivate

> Summary: Called when this quest activates; propagates the activation to the `Objective`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Called when this quest activates; propagates the activation to the `Objective`.
OnActivate<override><native><native_callable>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Activate → State of the objective` → `activate=ok objState=Active log=[activate]`

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

onactivate_example := class<abstract>(basic_quest):
    OnActivate<override>()<transacts>:void =
        (super:)OnActivate()
        Print("quest active")
```
