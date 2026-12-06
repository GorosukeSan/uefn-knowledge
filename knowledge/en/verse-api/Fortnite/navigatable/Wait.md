# navigatable.Wait

> Summary: Wait for a specific duration
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component.Idle` instead."}
# Wait for a specific duration
Wait<public>(?Duration:float = external {})<suspends>:void
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- `@deprecated {Message := "Use `npc_actions_component.Idle` instead."}`: deprecated

## Notes
- Deprecated: use `npc_actions_component.Idle`.
