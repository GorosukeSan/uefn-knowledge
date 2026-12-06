# interactable_component.CanInteract

> Summary: Returns whether the specified agent can interact.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns whether the specified agent can interact.
CanInteract<native><native_callable><public>(Agent:agent)<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CanInteract on a player (enabled / after Disable)` → `enabled=ok disabled=fail`
