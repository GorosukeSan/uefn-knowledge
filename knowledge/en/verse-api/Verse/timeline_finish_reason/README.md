# timeline_finish_reason
> Summary: The base class for the reason you pass to `End` when cutting a [timeline](../timeline/README.md) short.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Timeline`

## When to use it
If you do not need to distinguish reasons, `Sequence.End(false)` is enough.

Inherit from this class to make your own reason when spans should clean up differently, for example to vanish at once when the player skips. The reason reaches `End` on the spans that have begun.

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Timeline }

skipped_reason := class(timeline_finish_reason){}

scene_span := class(timeline_element_span):
    End<override>(Reason:?timeline_finish_reason):void =
        if (skipped_reason[Reason?]):
            Print("Hide at once")
        else:
            Print("Fade out")

Skip(Sequence:timeline):void =
    Sequence.End(option{skipped_reason{}})
```

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4410}
# Base class for all finish reasons that are supplied to timeline.End.
timeline_finish_reason<native><public> := class:
```

- `@available {MinUploadedAtFNVersion := 4410}` (usable in projects uploaded with v44.10 or later)

## Related
- [timeline](../timeline/README.md)
- [timeline_element_span](../timeline_element_span/README.md)
