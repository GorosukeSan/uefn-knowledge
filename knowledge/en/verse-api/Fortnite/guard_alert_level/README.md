# guard_alert_level

> Summary: The different alert levels of a Fortnite Guard.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
# The different alert levels of a Fortnite Guard.
guard_alert_level<native><public> := enum:
    # The guard has not detected any hostile target.
    Unaware
    # The guard has seen a hostile target but hasn't identified it yet.
    Suspicious
    # The guard has identified a hostile target but can't see it any more.
    LostTarget
    # The guard has identified a hostile target.
    Alerted
```

- `@available {MinUploadedAtFNVersion := 3900}` (usable in projects uploaded with v39.00 or later)
