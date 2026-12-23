# focus_interface.MaintainFocus

> Summary: Look At specified location. Will never complete unless interrupted.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/AI`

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

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MaintainFocus on the player from an AI Spawner (default) NPC` → it did not return within 2 seconds and continued. The dot product of the forward direction and the direction to the player went -0.95 → 1.00 (it turned toward the player)

## Notes
- Deprecated. Use `npc_actions_component.Focus`
