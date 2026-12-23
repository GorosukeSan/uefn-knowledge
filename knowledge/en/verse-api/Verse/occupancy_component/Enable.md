# occupancy_component.Enable

> Summary: Enable this, allowing it to be occupied.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Enable this, allowing it to be occupied.
Enable<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; IsEnabled read back and the change of whether it can be occupied): `Disable → IsEnabled, CanOccupy, Occupy → Enable → the same three → Occupy by a second player` → `disabled en=0 can=1 occupy=0 | enabled en=1 can=1 occupy=1 second=0`

## Specification
- In the editor: the final state after `Disable`, `Vacate` and `Enable` while occupied is `en=t occupant=none` (returns to enabled).
- In the editor: `IsEnabled` succeeds right after creation (enabled by default), fails after `Disable` and succeeds after `Enable`.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

OpenSeat(Seat:occupancy_component):void =
    Seat.Enable()
```
