# timeline_element
> Summary: The base class for elements placed on a [timeline](../timeline/README.md). There are two kinds, points and spans.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Timeline`

## When to use it
You normally do not inherit from it directly. Inherit from [timeline_element_point](../timeline_element_point/README.md) for something that happens once at a moment, and from [timeline_element_span](../timeline_element_span/README.md) for something with a start and an end.

To tell apart the elements returned by `GetElements`, cast them, as in `timeline_element_point[Element]`.

## Behavior and notes
When elements coincide, `Begin` and `Update` are called from the smallest `Order` and `End` from the largest. Whatever begins first ends last, like nesting.

`Order` is a `rational`, but you can write an integer as in `Order := 2`. `2/1` counts as a division that may fail, so you cannot write it directly (3512).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
# Abstract definition of any element that can be added to a timeline.See timeline_element_point and timeline_element_span.
timeline_element<native><public> := class<abstract>(cancelable):
    @editable
    # Defines how this element's behavior should be ordered along with other elements on the same timeline.Element Begin/Update functions are sorted in ascending order using `Order`, while End functions are sorted in descending order.
    Order<native><public>:rational = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Order` | `rational` | Order within the same time. Smaller begins first. |

## Related
- [timeline](../timeline/README.md)
- [timeline_element_point](../timeline_element_point/README.md)
- [timeline_element_span](../timeline_element_span/README.md)
