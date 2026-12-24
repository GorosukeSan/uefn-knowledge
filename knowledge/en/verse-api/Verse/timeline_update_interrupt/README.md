# timeline_update_interrupt
> Summary: The reason an element returns to stop a [timeline](../timeline/README.md) while it is advancing.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Timeline`

## When to use it
`Update` on a point and `Begin` and `Update` on a span return `?timeline_update_interrupt`. `false` continues; `option{timeline_update_interrupt{}}` stops there. Later elements are not called, and `Update` on the `timeline` returns this reason as an error.

Inherit from it to tell the caller why you stopped.

## How to use it
A point that stops a conversation at a choice, and the side that checks why it stopped.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Timeline }

choice_interrupt := class(timeline_update_interrupt){}

choice_point := class(timeline_element_point):
    Update<override>():?timeline_update_interrupt =
        option{choice_interrupt{}}

Advance(Talk:timeline, Range:timeline_update_range):void =
    Result := Talk.Update(Range)
    if (choice_interrupt[Result.GetError[]?]):
        Print("Waiting for a choice")
```

## Behavior and notes
Stopping does not call `End` on spans that have begun. If you will not resume, call `End` on the `timeline` to clean up.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4410}
# Class that indicates the reason behind why a timeline's update was interrupted.
timeline_update_interrupt<native><public> := class:
```

- `@available {MinUploadedAtFNVersion := 4410}` (usable in projects uploaded with v44.10 or later)

## Related
- [timeline](../timeline/README.md)
- [timeline_element_point](../timeline_element_point/README.md)
