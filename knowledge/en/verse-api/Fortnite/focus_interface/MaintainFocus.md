# focus_interface.MaintainFocus

> Summary: Look At specified location. Will never complete unless interrupted.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component.Focus` instead."}
# Look At specified location. Will never complete unless interrupted.
MaintainFocus<public>(Location:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<suspends>:void

@deprecated {Message := "Use `npc_actions_component.Focus` instead."}
# Look At specified Agent. Will never complete unless interrupted.
MaintainFocus<public>(Agent:agent)<suspends>:void
```

- Overloads: 2

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- `@deprecated {Message := "Use `npc_actions_component.Focus` instead."}`: deprecated

## Notes
- Deprecated. Use `npc_actions_component.Focus`
