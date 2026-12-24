# timeline_element_point
> Summary: A single point on a [timeline](../timeline/README.md). `Update` is called once when that time is passed.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Timeline`

## When to use it
Use it for things that happen in an instant: playing a sound, spawning an enemy, showing a line. For something that keeps running, use [timeline_element_span](../timeline_element_span/README.md).

## How to use it
A point that signals an [event](../event/README.md) you pass in. The work itself lives outside, so one class serves many cues.

(type-checked, v44.10)
```verse
using { /Verse.org/Timeline }

signal_point := class(timeline_element_point):
    Signal:event() = event(){}

    Update<override>():?timeline_update_interrupt =
        Signal.Signal()
        false

AddCue(Sequence:timeline, At:float, Cue:event())<transacts>:void =
    NewPoint := signal_point:
        Time := At
        Signal := Cue
        CanUpdateBackwards := false
    if (Sequence.AddElement[NewPoint]) {}
```

`Time` has no default, and omitting it is error 3600.

## Behavior and notes
Return `false` from `Update` to continue. Returning `option{timeline_update_interrupt{}}` stops the `timeline` there.

By default it is also called when running backwards. If that causes trouble, such as spawning an enemy twice, set `CanUpdateBackwards` to `false`.

`SetTime` accepts infinity and NaN as they are. A point at NaN is never called, so check for division by zero when you compute the time (v44.10).

To make it `<concrete>` and editable in the Details panel, add a default with `var Time<override>:float = 0.0`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
# A timeline element that occupies a single point in time.Guaranteed to only update once when updated with continuous update ranges.
timeline_element_point<native><public> := class<abstract>(timeline_element):
    @available {MinUploadedAtFNVersion := 4410}
    @editable
    # Indicates whether this point should be updated when thetimeline is being updated in a forwards direction
    CanUpdateForwards<native><public>:logic = external {}

    @available {MinUploadedAtFNVersion := 4410}
    @editable
    # Indicates whether this point should be updated when thetimeline is being updated in a backwards direction
    CanUpdateBackwards<native><public>:logic = external {}

    @editable
    @editable {}
    # The time of this point. May be +/-Inf.NaN will never be updated or queried.
    var<private> Time<native><public>:float

    # Sets this point's time.
    SetTime<native><public>(NewTime:float)<transacts>:void

    @available {MinUploadedAtFNVersion := 4410}
    # Called when the timeline is updated with a range that overlaps this point.Returns an optional interrupt reason that prematurely terminates the current update loop when set.
    Update<native><native_callable><public>():?timeline_update_interrupt
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Time` | `float` | Time of the point. Required at creation. |
| `CanUpdateForwards` | `logic` | Whether to call it when moving forwards. |
| `CanUpdateBackwards` | `logic` | Whether to call it when moving backwards. |

## Functions
| Function | Description |
| --- | --- |
| `SetTime` | Changes the time. |
| `Update` | Called when this time is passed. Meant to be overridden. |

## Related
- [timeline](../timeline/README.md)
- [timeline_element_span](../timeline_element_span/README.md)
- [timeline_update_interrupt](../timeline_update_interrupt/README.md)
