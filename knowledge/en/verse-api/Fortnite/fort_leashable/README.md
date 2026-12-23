# fort_leashable

> Summary: fort_leashable
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@deprecated {Message := "Use `guard_actions_component` instead."}
fort_leashable<public> := interface<epic_internal>:
    @deprecated {Message := "Use `guard_actions_component.Tether` instead."}
    # Set custom leash position.
    #  'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters).
    #  'OuterRadius' ranges from 0.0 to 20000.0 (in centimeters) and no less than 'InnerRadius'.
    SetLeashPosition<public>(Location:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, InnerRadius:float, OuterRadius:float):void

    @deprecated {Message := "Use `guard_actions_component.Tether` instead."}
    # Set the agent to be the new center of the leash.
    #  'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters).
    #  'OuterRadius' ranges from 0.0 to 20000.0 (in centimeters) and no less than 'InnerRadius'.
    SetLeashAgent<public>(Agent:agent, InnerRadius:float, OuterRadius:float):void

    @deprecated {Message := "Use `guard_actions_component.Untether` instead."}
    # Removes the current leash.
    ClearLeash<public>():void
```

- `@deprecated {Message := "Use `guard_actions_component` instead."}`: deprecated

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetLeashPosition](SetLeashPosition.md) | Set custom leash position. 'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters). 'OuterRadius' ranges from 0.0 to 2 |
| [SetLeashAgent](SetLeashAgent.md) | Set the agent to be the new center of the leash. 'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters). 'OuterRadius |
| [ClearLeash](ClearLeash.md) | Removes the current leash. |

## Notes
- Deprecated: use `guard_actions_component`.
