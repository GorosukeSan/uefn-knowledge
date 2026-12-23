# quest_participant_info.SetObserve

> Summary: Sets `Observe`, enrolling or withdrawing this participant as an observer of the quest that holds this info.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Sets `Observe`, enrolling or withdrawing this participant as an observer of the quest that holds this info.
SetObserve<final><native><public>(InObserve:logic)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetObserve(false) → (true) on a standalone info` → `afterFalse=c=1o=0r=1 afterTrue=c=1o=1r=1`

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

StartObserving(Info:quest_participant_info)<transacts>:void =
    Info.SetObserve(true)
```
