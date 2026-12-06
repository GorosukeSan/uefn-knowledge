# fort_character.GetNavigatable

> Summary: Get the navigatable interface for the specified character
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component` instead."}
# Get the navigatable interface for the specified character
(InCharacter:fort_character).GetNavigatable<public>()<transacts><decides>:navigatable = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@deprecated {Message := "Use `npc_actions_component` instead."}`: deprecated
- Extension function: call `X.GetNavigatable(...)` on a value of `fort_character`

## Notes
- Deprecated. Use `npc_actions_component`
