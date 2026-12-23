# npc_actions_component.Idle

> Summary: Stay idle for a specific duration.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Stay idle for a specific duration.
Idle<native><public>(?Duration:float = external {})<suspends>:void
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

idle_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Actions := Entity.GetComponent[npc_actions_component]):
            Actions.Idle(?Duration := 3.0)
            Print("3 秒待った")
```
