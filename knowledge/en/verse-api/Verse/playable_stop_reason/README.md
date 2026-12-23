# playable_stop_reason

> Summary: Enum used to describe why a playable stopped.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Enum used to describe why a playable stopped.
playable_stop_reason<public> := enum<open>:
    # Stopped because Stop() was called.
    Explicit
    # Stopped when naturally finished.
    Finished
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- v44.00: `Play a timer with EndSeconds 0.3 and wait 0.6 seconds (does it stop at the end, and the reason of StopEvent)` → `end0.3 after0.6s seconds=0.300000 playing=false paused=false stops=[Finished]`

## Example
```verse
using { /Verse.org/Verse }

Describe(R:playable_stop_reason):string =
    case (R):
        playable_stop_reason.Explicit => "explicit"
        playable_stop_reason.Finished => "finished"
        _ => "other"
```
