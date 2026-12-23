# timer.GetRemainingSeconds

> Summary: Returns the number of seconds remaining before this timer reaches EndSeconds, accounting for play direction but not PlayRate.If GetSeconds() is beyond EndSeconds in the direction of (StartSeconds -> EndSeconds), a negative value will be returned.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4410}
# Returns the number of seconds remaining before this timer reaches EndSeconds, accounting for play direction but not PlayRate.If GetSeconds() is beyond EndSeconds in the direction of (StartSeconds -> EndSeconds), a negative value will be returned.
GetRemainingSeconds<final><public>()<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 4410}` (usable in projects uploaded with v44.10 or later)

## Behavior in the editor
(Unverified)
