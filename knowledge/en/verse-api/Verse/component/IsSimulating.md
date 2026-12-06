# component.IsSimulating

> Summary: Succeeds if the component is currently simulating. * After `OnBeginSimulation` is called this call succeeds. * After `OnEndSimulation` is called this call fails.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Succeeds if the component is currently simulating.
# * After `OnBeginSimulation` is called this call succeeds.
# * After `OnEndSimulation` is called this call fails.
IsSimulating<native><final><public>()<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsSimulating[] right after AddComponents` → `true`
