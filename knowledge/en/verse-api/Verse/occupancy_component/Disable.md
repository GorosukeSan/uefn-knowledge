# occupancy_component.Disable

> Summary: Disable this. A disabled occupancy_component cannot be occupied; an existing occupant is left alone.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Disable this. A disabled occupancy_component cannot be occupied; an existing occupant is left alone.
Disable<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable while occupied by X → Occupy by Y → Vacate and Enable` → `withOcc[en=f can=t occupant=some] disabled[en=f can=t occupant=none] occ=fail enabled[en=t can=t occupant=none]`

## Specification
- In the editor: doing `Disable` while occupied gives `en=f occupant=some` (the occupant remains). Even after `Vacate`, it stays disabled, and `Occupy` with another entity failed (`occ=fail`).
- In the editor: `IsEnabled` after `Disable` fails.
- In the editor: `CanOccupy` succeeds even while occupied, and `can=t` even after `Disable` (`CanOccupy` does not look at whether it is enabled).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

CloseSeat(Seat:occupancy_component):void =
    # 今の占有者はそのまま
    Seat.Disable()
```
