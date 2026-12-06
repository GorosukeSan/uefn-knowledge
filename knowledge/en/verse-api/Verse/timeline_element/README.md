# timeline_element

> Summary: Abstract definition of any element that can be added to a timeline.See timeline_element_point and timeline_element_span.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Timeline`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
# Abstract definition of any element that can be added to a timeline.See timeline_element_point and timeline_element_span.
timeline_element<native><public> := class<abstract>(cancelable):
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Order` `@editable` | `Order<native><public>:rational = external {}` | Defines how this element's behavior should be ordered along with other elements on the same timeline.Element Begin/Update functions are sorted in ascending orde |
