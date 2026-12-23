# timeline_end_in_progress_update_interrupt

> Summary: Indicates that a timeline update was not run because the timeline is currently being ended.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Timeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Indicates that a timeline update was not run because the timeline is currently being ended.
timeline_end_in_progress_update_interrupt<native><public> := class(timeline_update_interrupt):
```

- `@available {MinUploadedAtFNVersion := 4410}` (usable in projects uploaded with v44.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
(Unverified)
