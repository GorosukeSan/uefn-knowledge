# mesh_component.Enable

> Summary: Enables rendering of this mesh.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Enables rendering of this mesh.
Enable<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Layer them: Enable twice while enabled → Disable twice → Enable twice, and read IsEnabled at each step` → `enabledTwice=on disabledTwice=off enabledTwiceAgain=on` — second direction: Disable → Enable returned it to on
- Partially verified (v44.00, in the editor): `Disable → Enable the cube → IsEnabled and Visible, Collidable, Queryable` → `isEnabled=on visible=true collidable=true queryable=true`
- Partially verified (v44.00, in the editor): `Set Visible to false and then Enable (does Visible come back?)` → `visibleFalse→Enable isEnabled=on visible=false`
