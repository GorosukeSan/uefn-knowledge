# timeline
> Summary: A class that lays out "do this at this time" and "keep doing this during this period", and runs them together.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Timeline`

## When to use it
It suits sequences such as an intro or a boss attack pattern, which are hard to change when written as many layers of `Sleep`. You can also run it backwards or faster.

For two or three `Sleep`s in a row, ordinary code is shorter. The class is experimental, so an island using it cannot be published.

## How to use it
A sequence that gives a cue at 1 and 3 seconds.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Timeline }

cue_point := class(timeline_element_point):
    Text:string = ""

    Update<override>():?timeline_update_interrupt =
        Print(Text)
        false

PlayIntro(Length:float)<suspends>:void =
    Intro := timeline{}
    Ready := cue_point:
        Time := 1.0
        Text := "Ready"
    Go := cue_point:
        Time := 3.0
        Text := "Go"
    for (Cue : array{Ready, Go}):
        if (Intro.AddElement[Cue]) {}

    StartTime := GetSimulationElapsedTime()
    var PreviousTime:float = 0.0
    loop:
        Sleep(0.0)
        NowTime := GetSimulationElapsedTime() - StartTime
        Range := timeline_update_range:
            PreviousTime := PreviousTime
            CurrentTime := NowTime
        Result := Intro.Update(Range)
        set PreviousTime = NowTime
        if (Result.GetError[] or NowTime >= Length):
            break
    Intro.End(false)
```

A `timeline` has no clock of its own. Advance it from your own loop by passing "from the previous time to the current time" to `Update`, as above.

## Calling order
Elements are called in order of time, not the order you added them. At the same time, the smaller [Order](../timeline_element/README.md) goes first.

The range passed to `Update` excludes its start and includes its end. Calling 0→2 and then 2→4 calls a point at 2 only once. If you start at 0, a point placed at 0 is the start and is not called. Keep passing continuous ranges and nothing is missed or repeated.

Pass a time smaller than the previous one and it runs backwards. Spans and points are then called in reverse.

## When it stops midway
When something stops it midway, `Update` returns an error with the reason.

| Cause | Reason |
| --- | --- |
| An element returned a [timeline_update_interrupt](../timeline_update_interrupt/README.md) | What it returned |
| An element called `Update` on the same `timeline` | [timeline_reentrant_update_interrupt](../timeline_reentrant_update_interrupt/README.md) |
| `Update` was called during `End` | [timeline_end_in_progress_update_interrupt](../timeline_end_in_progress_update_interrupt/README.md) |

Do not call it directly in an `if` condition, as in `if (Intro.Update(Range).GetError[]):`: when there is no error, everything `Update` did is rolled back, so store it first with `Result := Intro.Update(Range)` and then check `Result.GetError[]`, as in the sample.

When it stops, `End` is not called on spans that had begun. If a span needs cleaning up, call `End` yourself afterwards.

## Behavior and notes
Call `End` to abandon a sequence midway. Only spans that have begun get one `End` each, and a second `End` does nothing.

`AddElement` can fail, so call it as `AddElement[...]`. On success it returns a `cancelable` for the added element.

Making a `timeline` `@editable` does not let you add elements in the Details panel. Make each element `@editable` instead and add them with `AddElement` at the start.

The behavior in this section and the two above was measured in v44.10.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# A timeline is a 1-dimensional arrangement of elements that pertain to specific times or ranges of time that define update behaviorbased on a given update range or delta-time. `timeline` can only be updated with an explicit range and has no discernable 'current'time or other state, allowing them to be composed together.See `playable_timeline` for a timeline implementation that supports playback.
timeline<native><public> := class:
    # Specifies the order of the first element that can possibly be updated in this timeline. 0 if the timeline is empty.
    var<private> FirstElementOrder<native><public>:rational = external {}

    # Specifies the order of the last element that can possibly be updated in this timeline. 0 if the timeline is empty.
    var<private> LastElementOrder<native><public>:rational = external {}

    # Add an timeline element to this timeline.To be replaced by AddDynamicField<timeline_element_field> once field reflection is available.
    AddElement<native><final><public>(Element:timeline_element)<transacts><decides>:cancelable

    # Retrieve all the elements on this timeline
    GetElements<native><final><public>()<reads>:[]timeline_element

    # Update this timeline by processing all elements for the specified range, and any end events relating to elements that overlapped the previous update range, but not the new range (if any).The provided range will be dissected at the time of any `timeline_element_point` or `timeline_element_span` Begin/End, with each dissection resulting in a full update of the timelineEvents are raised in chronological order from `Range.BeginTime` to `Range.EndTime`.Recursion/re-entrancy is supported and well defined: outer calls to this function will be immediately interrupted and return an error result,allowing timeline elements to 'jump' to a different time and have the current update cycle be interrupted.
    Update<native><final><public>(Range:timeline_update_range)<transacts>:result(void, ?timeline_update_interrupt)

    # End this timeline by calling End on any `timeline_element_span` that has had `Begin` called on it, but has not been ended yet.An optional reason can be provided, indicating why the timeline has ended.
    End<native><final><public>(Reason:?timeline_finish_reason):void
```

- `@available {MinUploadedAtFNVersion := 4410}` (usable in projects uploaded with v44.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `FirstElementOrder` | `rational` | `Order` of the first element that can update. 0 if empty. |
| `LastElementOrder` | `rational` | `Order` of the last element that can update. 0 if empty. |

## Functions
| Function | Description |
| --- | --- |
| `AddElement` | Adds a point or span and returns a `cancelable`. |
| `GetElements` | Returns all elements. |
| `Update` | Advances over the given range. |
| `End` | Ends the spans that have begun. |

## Related
- [timeline_element_point](../timeline_element_point/README.md)
- [timeline_element_span](../timeline_element_span/README.md)
- [timeline_update_range](../timeline_update_range/README.md)
- [timer and playable](../../../uefn/01_VerseLanguage/TimerAndPlayable.md)
