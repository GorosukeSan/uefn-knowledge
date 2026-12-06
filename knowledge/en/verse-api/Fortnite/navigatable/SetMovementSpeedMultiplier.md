# navigatable.SetMovementSpeedMultiplier

> Summary: Apply a multiplier on the movement speed (Multiplier is clamped between 0.5 and 2)
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component.MovementSpeedMultiplier` instead."}
# Apply a multiplier on the movement speed (Multiplier is clamped between 0.5 and 2)
SetMovementSpeedMultiplier<public>(Multiplier:float):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@deprecated {Message := "Use `npc_actions_component.MovementSpeedMultiplier` instead."}`: deprecated

## Notes
- Deprecated: use `npc_actions_component.MovementSpeedMultiplier`.
