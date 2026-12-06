# guard_alert_level

> Summary: The different alert levels of a Fortnite Guard.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
# The different alert levels of a Fortnite Guard.
guard_alert_level<native><public> := enum:
```

- `@available {MinUploadedAtFNVersion := 3900}` (usable in projects uploaded with v39.00 or later)

## Values
```verse
Unaware  # The guard has not detected any hostile target.
Suspicious  # The guard has seen a hostile target but hasn't identified it yet.
LostTarget  # The guard has identified a hostile target but can't see it any more.
Alerted  # The guard has identified a hostile target.
```
