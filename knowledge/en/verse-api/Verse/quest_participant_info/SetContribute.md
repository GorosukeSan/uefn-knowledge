# quest_participant_info.SetContribute

> Summary: Sets `Contribute`, enrolling or withdrawing this participant's contribution on the quest that holds this info.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## Declaration
```verse
# Sets `Contribute`, enrolling or withdrawing this participant's contribution on the quest that holds this info.
SetContribute<final><native><public>(InContribute:logic)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- v44.00: `SetContribute(false) on a standalone info and on the Info of a joined membership` → `default=c=1o=1r=1 after=c=0o=1r=1 member c=0o=1r=1 inColl=c=0o=1r=1 log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin]`

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

StopContributing(Info:quest_participant_info)<transacts>:void =
    Info.SetContribute(false)
```
