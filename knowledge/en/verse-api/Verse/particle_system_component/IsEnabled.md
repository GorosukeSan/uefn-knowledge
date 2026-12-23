# particle_system_component.IsEnabled

> Summary: Succeeds if the component is enabled, fails if it’s disabled.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Succeeds if the component is enabled, fails if it’s disabled.
IsEnabled<override><native>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- v44.00: `With the first particle_system_component in the level: default → Disable → Enable (restore at the end)` → `none in level`

## Example
```verse
using { /Verse.org/SceneGraph }

Describe(P:particle_system_component):string =
    if (P.IsEnabled[]) then "on" else "off"
```
