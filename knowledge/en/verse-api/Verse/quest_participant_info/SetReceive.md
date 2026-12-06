# quest_participant_info.SetReceive

> Summary: Sets `Receive`, enrolling or withdrawing this participant as a reward recipient of the quest that holds this info.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Sets `Receive`, enrolling or withdrawing this participant as a reward recipient of the quest that holds this info.
SetReceive<final><public>(InReceive:logic)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetReceive(false) → (true) on a standalone info` → `afterFalse=c=1o=1r=0 afterTrue=c=1o=1r=1`
