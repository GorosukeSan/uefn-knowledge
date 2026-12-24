# timeline_end_in_progress_update_interrupt
> Summary: The reason the engine returns when `Update` is called while `End` on the [timeline](../timeline/README.md) is still running.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Timeline`

## When to use it
Trying to advance the same `timeline` from inside a span's `End` gives this error, and nothing advances (v44.10). To run something next, call `Update` after `End` on the `timeline` has returned.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Indicates that a timeline update was not run because the timeline is currently being ended.
timeline_end_in_progress_update_interrupt<native><public> := class(timeline_update_interrupt):
```

- `@available {MinUploadedAtFNVersion := 4410}` (usable in projects uploaded with v44.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Related
- [timeline](../timeline/README.md)
- [timeline_reentrant_update_interrupt](../timeline_reentrant_update_interrupt/README.md)
