# fort_character.GetFocusInterface

> Summary: Get the focus_interface interface for the specified character.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component` instead."}
# Get the focus_interface interface for the specified character.
(InCharacter:fort_character).GetFocusInterface<public>()<transacts><decides>:focus_interface = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@deprecated {Message := "Use `npc_actions_component` instead."}`: deprecated
- Extension function: call `X.GetFocusInterface(...)` on a value of `fort_character`

## Notes
- Deprecated. Use `npc_actions_component`
