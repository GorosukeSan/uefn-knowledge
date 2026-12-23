# timeline_update_range

> Summary: Structure used to represent a playback range within a timeline, encoding both the range and direction as two floatsNote that PreviousTime will be >= CurrentTime when playing in reverse.+/- Inf are valid values.The presence of any NaN is considered invalid. Such ranges will yield no new updates, and will `End` any spans that have been Begun.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Timeline`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `PreviousTime` | `PreviousTime<native><public>:float` | The start of the range. Note this can be >= EndTime when playing in reverse |
| `CurrentTime` | `CurrentTime<native><public>:float` | The current time. Note this can be <= EndTime when playing in reverse |

## Behavior in the editor
(Unverified)
