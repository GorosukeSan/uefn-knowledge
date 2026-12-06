# fort_character.GetFortLeashable

> Summary: Get the current fort_leashable interface for the specified character.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@deprecated {Message := "Use `guard_actions_component` instead."}
# Get the current fort_leashable interface for the specified character.
(InCharacter:fort_character).GetFortLeashable<public>()<transacts><decides>:fort_leashable = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@deprecated {Message := "Use `guard_actions_component` instead."}`: deprecated
- Extension function: call `X.GetFortLeashable(...)` on a value of `fort_character`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetFortLeashable / GetFocusInterface / GetNavigatable on the player's character` → `leashable=fail focus=fail navigatable=fail`

## Notes
- Deprecated. Use `guard_actions_component`
