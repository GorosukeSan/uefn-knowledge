# clock.GetSeconds

> Summary: Get the current time from this clock
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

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
- Partially verified (v44.00, in the editor): `Difference between SecondsSinceEpochClock.GetSeconds() and GetSecondsSinceEpoch(), and the increase after 0.2 seconds` → `epochClock=1796534327.459000 diffToGetSecondsSinceEpoch=0.000000 after0.2s=0.200000`
