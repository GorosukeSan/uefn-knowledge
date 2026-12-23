# timeline.Update

> Summary: Update this timeline by processing all elements for the specified range, and any end events relating to elements that overlapped the previous update range, but not the new range (if any).The provided range will be dissected at the time of any `timeline_element_point` or `timeline_element_span` Begin/End, with each dissection resulting in a full update of the timelineEvents are raised in chronological order from `Range.BeginTime` to `Range.EndTime`.Recursion/re-entrancy is supported and well defined: outer calls to this function will be immediately interrupted and return an error result,allowing timeline elements to 'jump' to a different time and have the current update cycle be interrupted.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Timeline`

## Declaration
```verse
# Update this timeline by processing all elements for the specified range, and any end events relating to elements that overlapped the previous update range, but not the new range (if any).The provided range will be dissected at the time of any `timeline_element_point` or `timeline_element_span` Begin/End, with each dissection resulting in a full update of the timelineEvents are raised in chronological order from `Range.BeginTime` to `Range.EndTime`.Recursion/re-entrancy is supported and well defined: outer calls to this function will be immediately interrupted and return an error result,allowing timeline elements to 'jump' to a different time and have the current update cycle be interrupted.
Update<native><final><public>(Range:timeline_update_range)<transacts>:result(void, ?timeline_update_interrupt)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
(Unverified)
