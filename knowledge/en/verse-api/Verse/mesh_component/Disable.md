# mesh_component.Disable

> Summary: Disables rendering of this mesh.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Disables rendering of this mesh.
Disable<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Get the same component by two types, cube and mesh_component, Disable on the cube side → read IsEnabled on the mesh_component side` → `disabledViaCube mesh=off afterMeshEnable cube=on` — Other direction: after Disable, isEnabled=off
- Partially verified (v44.00, in the editor): `Disable the cube → IsEnabled and Visible, Collidable, Queryable` → `isEnabled=off visible=true collidable=true queryable=true`

## Specification
- Does not change the values of `Visible` / `Collidable` / `Queryable`. When `Enable` again, it comes back with the original values (UEFN editor record).
- Calling twice in a row, the second does nothing (UEFN editor record: `disabledTwice=off`).

## Example
```verse
using { /Verse.org/SceneGraph }

Remove(M:mesh_component):void =
    M.Disable()
```
