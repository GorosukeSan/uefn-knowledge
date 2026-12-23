# occupancy_component.IsEnabled

> Summary: Succeeds if this is enabled, fails if it's disabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Succeeds if this is enabled, fails if it's disabled.
IsEnabled<native><override>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Right after creation / after Disable / after Enable` → `default=t disabled=f reenabled=t`

## Specification
- In the editor: succeeds right after creation, fails after `Disable` and succeeds after `Enable` (`default=t disabled=f reenabled=t`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Report(Seat:occupancy_component)<transacts>:void =
    if (Seat.IsEnabled[]):
        Print("seat enabled")
    else:
        Print("seat disabled")
```
