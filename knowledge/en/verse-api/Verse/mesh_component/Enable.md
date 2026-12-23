# mesh_component.Enable

> Summary: Enables rendering of this mesh.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Enables rendering of this mesh.
Enable<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Layer them: Enable twice while enabled → Disable twice → Enable twice, and read IsEnabled at each step` → `enabledTwice=on disabledTwice=off enabledTwiceAgain=on` — second direction: Disable → Enable returned it to on
- v44.00: `Disable → Enable the cube → IsEnabled and Visible, Collidable, Queryable` → `isEnabled=on visible=true collidable=true queryable=true`
- v44.00: `Set Visible to false and then Enable (does Visible come back?)` → `visibleFalse→Enable isEnabled=on visible=false`

## Specification
- Does not touch `Visible` / `Collidable` / `Queryable`. Doing `Enable` while still `Visible = false`, `Visible` stays false (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }

Restore(M:mesh_component):void =
    M.Enable()
```
