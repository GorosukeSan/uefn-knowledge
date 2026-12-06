# navigatable.GetCurrentDestination

> Summary: Return the current destination of the character
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component.GetCurrentDestination` instead."}
# Return the current destination of the character
GetCurrentDestination<public>()<transacts><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@deprecated {Message := "Use `npc_actions_component.GetCurrentDestination` instead."}`: deprecated

## Notes
- Deprecated: use `npc_actions_component.GetCurrentDestination`.
