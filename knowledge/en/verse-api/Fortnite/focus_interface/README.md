# focus_interface

> Summary: focus_interface
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component` instead."}
focus_interface<public> := interface<epic_internal>:
    @deprecated {Message := "Use `npc_actions_component.Focus` instead."}
    # Look At specified location. Will never complete unless interrupted.
    MaintainFocus<public>(Location:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<suspends>:void

    @deprecated {Message := "Use `npc_actions_component.Focus` instead."}
    # Look At specified Agent. Will never complete unless interrupted.
    MaintainFocus<public>(Agent:agent)<suspends>:void
```

- `@deprecated {Message := "Use `npc_actions_component` instead."}`: deprecated

## Functions
| Function | Description (digest) |
| --- | --- |
| [MaintainFocus](MaintainFocus.md) | Look At specified location. Will never complete unless interrupted. |

## Notes
- Deprecated: use `npc_actions_component`.
