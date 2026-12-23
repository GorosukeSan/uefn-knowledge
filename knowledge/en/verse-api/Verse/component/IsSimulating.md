# component.IsSimulating

> Summary: Succeeds if the component is currently simulating. * After `OnBeginSimulation` is called this call succeeds. * After `OnEndSimulation` is called this call fails.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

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

## Specification
- In the same `AddComponents` array, with the asker placed before the other, calling `IsSimulating[]` on the other inside the asker's `OnBeginSimulation` failed (the other has not started yet). Placing the other first succeeded (verified (v43.00, in the editor)). Do not rely on the order; check after `Sleep(0.0)` at the start of `OnSimulate`.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    Running()<reads>:logic =
        if (IsSimulating[]) then true else false
```
