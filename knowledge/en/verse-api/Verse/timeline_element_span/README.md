# timeline_element_span

> Summary: A timeline element that spans a range of time.Begin/Update/End will be called in that order for each element. For any given update of its owning timeline, span events are called with the following semantics:    - End is called on any elements that have ended this update    - For each element existing at the current range, Begin is called (if necessary), then UpdateZero-duration spans will never have Begin/Update/End called on them.Therefore, spans are guaranteed to have at least one Update call in-between a Begin and End call
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Timeline`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BeginTime` `@editable` | `var<private> BeginTime<native><public>:float = external {}` | The time this span begins. Defaults to 0.0.Must be <> NaN and <= EndTime in order for it to be updated or queriedMay be +/- Inf |
| `EndTime` `@editable` | `var<private> EndTime<native><public>:float = external {}` | The time this span ends. Defaults to Inf.Must be <> NaN and >= BeginTime in order for it to be updated or queriedMay be +/- Inf. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetRange](SetRange.md) | Called to modify the timeline's range by assigning its begin and end times. |
| [Begin](Begin.md) | Called when the timeline's update range, specified by `Range` first enters this element's spanReturns an optional interr |
| [Update](Update.md) | Called when the timeline is updated with a range that overlaps this span's range.Returns an optional interrupt reason th |
| [End](End.md) | Called when this element will no longer update having previously had `Begin` called.This may happen if an Update occurs |

## Specification
- UEFN editor record: the default is `(0, Inf)`. `SetRange(1, 3)` → `(1, 3)`, `SetRange(5, 2)` (reverse order) → `(5, 2)` as is. Reverse order is not rejected.
- UEFN editor record: initialization (`BeginTime := 5, EndTime := 2` and `7, -3`) also accepts reverse order and negative values.
- UEFN editor record: equal values `(3, 3)`, negative reverse order `(-3, -5)` and `(Inf, -Inf)` also go in as is. The same on another derived class.

## Example
```verse
using { /Verse.org/Timeline }

Length(S:timeline_element_span):float =
    S.EndTime - S.BeginTime
```
