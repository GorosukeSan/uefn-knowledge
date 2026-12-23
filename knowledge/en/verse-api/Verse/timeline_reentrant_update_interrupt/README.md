# timeline_reentrant_update_interrupt

> Summary: Indicates that a timeline update was interrupted by a re-entrant update call.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Timeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Indicates that a timeline update was interrupted by a re-entrant update call.
timeline_reentrant_update_interrupt<native><public> := class(timeline_update_interrupt):
```

- `@available {MinUploadedAtFNVersion := 4410}` (usable in projects uploaded with v44.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
(Unverified)
