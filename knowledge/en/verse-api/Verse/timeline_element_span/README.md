# timeline_element_span
> Summary: A stretch of time on a [timeline](../timeline/README.md). `Begin` is called on entering, `Update` during it, and `End` on leaving.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Timeline`

## When to use it
Use it for work that must be cleaned up, such as showing a shield only between 2 and 5 seconds. Start and end live in one class, so the cleanup is not forgotten.

## How to use it
The shape of an effect that lasts for the span. This one prints how far through the span it is, from 0 to 1. It divides by the length, so pass `EndTime` as well when you create it.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Timeline }

fade_span := class(timeline_element_span):

    Begin<override>():?timeline_update_interrupt =
        Print("Fade start")
        false

    Update<override>(Range:timeline_update_range):?timeline_update_interrupt =
        Rate := (Range.CurrentTime - BeginTime) / (EndTime - BeginTime)
        Print("Fade {Rate}")
        false

    End<override>(Reason:?timeline_finish_reason):void =
        Print("Fade end")
```

## Behavior and notes
`Reason` in `End` helps tell whether time ran past the span or `End` on the `timeline` cut it off. It holds the [timeline_finish_reason](../timeline_finish_reason/README.md) given when cutting off.

A span continues across calls to `Update`. Even if one `Update` jumps over the whole span, `Begin`, `Update` and `End` are each called in order.

It starts at 0 and ends at infinity by default. A span whose start is after its end, or whose length is zero, is never called and gives no error (v44.10). Use [timeline_element_point](../timeline_element_point/README.md) for something instant.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
# A timeline element that spans a range of time.Begin/Update/End will be called in that order for each element. For any given update of its owning timeline, span events are called with the following semantics:    - End is called on any elements that have ended this update    - For each element existing at the current range, Begin is called (if necessary), then UpdateZero-duration spans will never have Begin/Update/End called on them.Therefore, spans are guaranteed to have at least one Update call in-between a Begin and End call
timeline_element_span<native><public> := class<abstract>(timeline_element):
    @editable
    @editable {}
    # The time this span begins. Defaults to 0.0.Must be <> NaN and <= EndTime in order for it to be updated or queriedMay be +/- Inf
    var<private> BeginTime<native><public>:float = external {}

    @editable
    @editable {}
    # The time this span ends. Defaults to Inf.Must be <> NaN and >= BeginTime in order for it to be updated or queriedMay be +/- Inf.
    var<private> EndTime<native><public>:float = external {}

    # Called to modify the timeline's range by assigning its begin and end times.
    SetRange<native><public>(NewBeginTime:float, NewEndTime:float)<transacts>:void

    @available {MinUploadedAtFNVersion := 4410}
    # Called when the timeline's update range, specified by `Range` first enters this element's spanReturns an optional interrupt reason that prematurely terminates the current update when set.
    Begin<native><native_callable><public>():?timeline_update_interrupt

    @available {MinUploadedAtFNVersion := 4410}
    # Called when the timeline is updated with a range that overlaps this span's range.Returns an optional interrupt reason that prematurely terminates the current update loop when set.
    Update<native><native_callable><public>(Range:timeline_update_range):?timeline_update_interrupt

    @available {MinUploadedAtFNVersion := 4410}
    # Called when this element will no longer update having previously had `Begin` called.This may happen if an Update occurs that causes the time to leave this span, or if the timeline itself is ended.If this span is being ended by way of a call to `(timeline:)Update` with a well defined range, `Range` specifies what was supplied, otherwise it is unset.`Reason` specifies an optional reason for the element being ended, which includes being interrupted or terminated prematurely.
    End<native><native_callable><public>(Reason:?timeline_finish_reason):void
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `BeginTime` | `float` | Start time. 0 at first. |
| `EndTime` | `float` | End time. Infinity at first. |

## Functions
| Function | Description |
| --- | --- |
| `SetRange` | Changes the start and end. |
| `Begin` | Called on entering the span. |
| `Update` | Called while inside the span, with the range covered. |
| `End` | Called on leaving the span or when cut off. |

## Related
- [timeline](../timeline/README.md)
- [timeline_element_point](../timeline_element_point/README.md)
- [timeline_finish_reason](../timeline_finish_reason/README.md)
