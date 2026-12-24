# timeline_update_range
> Summary: The pair "from where to where" for advancing a [timeline](../timeline/README.md). Pass it to `Update`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Timeline`

## When to use it
Put the previous time in `PreviousTime` and the current time in `CurrentTime`. Use each `CurrentTime` as the next `PreviousTime` and no point is missed or called twice. A smaller `CurrentTime` runs backwards.

`Update` on a [timeline_element_span](../timeline_element_span/README.md) receives the same type. There it is cut down to the part inside that span.

## Behavior and notes
Infinity is allowed. If either value is NaN the range is invalid: no new element runs, and spans that had begun are ended.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4410}
# Structure used to represent a playback range within a timeline, encoding both the range and direction as two floatsNote that PreviousTime will be >= CurrentTime when playing in reverse.+/- Inf are valid values.The presence of any NaN is considered invalid. Such ranges will yield no new updates, and will `End` any spans that have been Begun.
timeline_update_range<native><public> := struct<computes>:
    # The start of the range. Note this can be >= EndTime when playing in reverse
    PreviousTime<native><public>:float

    # The current time. Note this can be <= EndTime when playing in reverse
    CurrentTime<native><public>:float
```

- `@available {MinUploadedAtFNVersion := 4410}` (usable in projects uploaded with v44.10 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `PreviousTime` | `float` | The time before advancing. |
| `CurrentTime` | `float` | The time after advancing. |

## Related
- [timeline](../timeline/README.md)
- [timeline_element_span](../timeline_element_span/README.md)
