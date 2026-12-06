# occupancy_component.Disable

> Summary: Disable this. A disabled occupancy_component cannot be occupied; an existing occupant is left alone.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
