# mesh_component.IsEnabled

> Summary: Succeeds if the component is enabled, fails if it's disabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Succeeds if the component is enabled, fails if it's disabled.
IsEnabled<native><override>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default of the cube → Disable → Enable (also Visible while disabled)` → `default=on afterDisable=off visibleWhileDisabled=true afterEnable=on`
- Partially verified (v44.00, in the editor): `RemoveFromParent an entity left Disabled → put it back with AddEntities and check whether IsEnabled is kept` → `detachedDisabled=off reattached=off` — second direction: default on → off with Disable → on with Enable

## Specification
- `Disable` → `IsEnabled[]` fails, `Enable` → succeeds (UEFN editor record: on / off / on even when called repeatedly).
- Even with `Visible = false`, `IsEnabled[]` succeeds if `Enabled` is true (UEFN editor record: `visibleFalse→Enable isEnabled=on visible=false`).

## Example
```verse
using { /Verse.org/SceneGraph }

Describe(M:mesh_component):string =
    if (M.IsEnabled[]) then "on" else "off"
```
