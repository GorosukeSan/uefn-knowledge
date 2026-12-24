# clock.GetSeconds

> Summary: Get the current time from this clock
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Get the current time from this clock
GetSeconds<public>()<reads>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- v44.00: `Difference between SecondsSinceEpochClock.GetSeconds() and GetSecondsSinceEpoch(), and the increase after 0.2 seconds` → `epochClock=1796534327.459000 diffToGetSecondsSinceEpoch=0.000000 after0.2s=0.200000`

## Specification
- In `timer`, `GetSeconds` is `<override><final>` (`timer` in the digest). Passing another `timer` to `ReferenceClock` makes that `GetSeconds` the basis (UEFN, in the editor).

## Example
```verse
using { /Verse.org/Simulation }

ElapsedSince(Clock:clock, StartSeconds:float)<reads>:float =
    # Subtract the start time from the current seconds of any clock
    Clock.GetSeconds() - StartSeconds
```
