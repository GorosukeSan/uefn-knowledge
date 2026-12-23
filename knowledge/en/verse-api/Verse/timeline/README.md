# timeline

> Summary: A timeline is a 1-dimensional arrangement of elements that pertain to specific times or ranges of time that define update behaviorbased on a given update range or delta-time. `timeline` can only be updated with an explicit range and has no discernable 'current'time or other state, allowing them to be composed together.See `playable_timeline` for a timeline implementation that supports playback.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Timeline`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `FirstElementOrder` | `var<private> FirstElementOrder<native><public>:rational = external {}` | Specifies the order of the first element that can possibly be updated in this timeline. 0 if the timeline is empty. |
| `LastElementOrder` | `var<private> LastElementOrder<native><public>:rational = external {}` | Specifies the order of the last element that can possibly be updated in this timeline. 0 if the timeline is empty. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddElement](AddElement.md) | Add an timeline element to this timeline.To be replaced by AddDynamicField<timeline_element_field> once field reflection |
| [GetElements](GetElements.md) | Retrieve all the elements on this timeline |
| [Update](Update.md) | Update this timeline by processing all elements for the specified range, and any end events relating to elements that ov |
| [End](End.md) | End this timeline by calling End on any `timeline_element_span` that has had `Begin` called on it, but has not been ende |

## Behavior in the editor
(Unverified)
