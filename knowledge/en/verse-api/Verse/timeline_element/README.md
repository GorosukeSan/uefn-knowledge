# timeline_element

> Summary: Abstract definition of any element that can be added to a timeline.See timeline_element_point and timeline_element_span.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Timeline`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Order` `@editable` | `Order<native><public>:rational = external {}` | Defines how this element's behavior should be ordered along with other elements on the same timeline.Element Begin/Update functions are sorted in ascending orde |

## Specification
- The module is `/Verse.org/Timeline`. Concrete classes on the Fortnite side (`fort_ability_timeline_element_point` and others) inherit it and make it `concrete` (digest). The UEFN editor records were checked with those.

## Example
```verse
using { /Verse.org/Timeline }

Describe(E:timeline_element):string =
    if (timeline_element_span[E]) then "span"
    else if (timeline_element_point[E]) then "point"
    else "other"
```
