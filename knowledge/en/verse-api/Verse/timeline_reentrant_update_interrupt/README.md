# timeline_reentrant_update_interrupt
> Summary: The reason the engine returns when an element calls `Update` on the same [timeline](../timeline/README.md) again.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Timeline`

## When to use it
The inner `Update` runs to the end and the outer one stops with this reason (v44.10). Writing "jump back to the start when you get here" directly inside a point causes it.

You do not create it yourself. If a cast to `timeline_reentrant_update_interrupt[...]` succeeds, look for an element that moves the time. To avoid it, let the element only store the destination in a variable and move there in the loop on the next frame.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Indicates that a timeline update was interrupted by a re-entrant update call.
timeline_reentrant_update_interrupt<native><public> := class(timeline_update_interrupt):
```

- `@available {MinUploadedAtFNVersion := 4410}` (usable in projects uploaded with v44.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Related
- [timeline](../timeline/README.md)
- [timeline_update_interrupt](../timeline_update_interrupt/README.md)
