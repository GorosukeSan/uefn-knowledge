# map_layer.IsActiveFor

> Summary: Succeeds when this layer supplies the map the agent sees. Fails if another source or the island map does.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Succeeds when this layer supplies the map the agent sees. Fails if another source or the island map does.
IsActiveFor<native><public>(Agent:agent)<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
(Unverified)
