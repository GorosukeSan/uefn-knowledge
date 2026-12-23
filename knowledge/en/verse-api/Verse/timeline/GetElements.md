# timeline.GetElements

> Summary: Retrieve all the elements on this timeline
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Timeline`

## Declaration
```verse
# Retrieve all the elements on this timeline
GetElements<native><final><public>()<reads>:[]timeline_element
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
(Unverified)
