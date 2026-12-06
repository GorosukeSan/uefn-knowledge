# navigatable.NavigateTo

> Summary: Navigate toward the specified target
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component.NavigateTo` instead."}
# Navigate toward the specified target
NavigateTo<public>(Target:navigation_target, ?MovementType:movement_type = external {}, ?ReachRadius:float = external {}, ?AllowPartialPath:logic = external {})<suspends>:navigation_result
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- `@deprecated {Message := "Use `npc_actions_component.NavigateTo` instead."}`: deprecated

## Notes
- Deprecated: use `npc_actions_component.NavigateTo`.
