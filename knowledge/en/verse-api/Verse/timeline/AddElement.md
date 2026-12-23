# timeline.AddElement

> Summary: Add an timeline element to this timeline.To be replaced by AddDynamicField<timeline_element_field> once field reflection is available.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Timeline`

## Declaration
```verse
# Add an timeline element to this timeline.To be replaced by AddDynamicField<timeline_element_field> once field reflection is available.
AddElement<native><final><public>(Element:timeline_element)<transacts><decides>:cancelable
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
(Unverified)
