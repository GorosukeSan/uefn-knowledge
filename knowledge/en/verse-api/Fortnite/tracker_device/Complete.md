# tracker_device.Complete

> Summary: The objective immediately completes.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# The objective immediately completes.
Complete<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Assign → subscribe to CompleteEvent and Complete(P)` → `completeEvents=1 reached=false value=0 active=false`
- Partially verified (v44.00, in the editor): `Without calling Complete, Increment twice toward target 2 so it completes naturally, and check CompleteEvent and the state` → `naturalComplete completeEvents=1 reached=true value=2 active=false`

## Notes
- After assigning 2 players and calling Complete only for P, Q's assignment remained.
- When Increment naturally reached the target, CompleteEvent fired once, HasReachedTarget succeeded, the value stayed at the target, and the assignment was released.
