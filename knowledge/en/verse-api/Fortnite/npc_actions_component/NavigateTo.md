# npc_actions_component.NavigateTo

> Summary: Navigate toward the specified navigation target.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Navigate toward the specified navigation target.
NavigateTo<native><public>(Target:navigation_target, ?MovementType:movement_type = external {}, ?ReachRadius:float = external {}, ?AllowPartialPath:logic = external {})<suspends>:result(navigation_action_success_type, navigation_action_error_type)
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

navigateto_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        MoveNpc(Entity)

    MoveNpc(Npc:entity)<suspends>:void =
        if (Actions := Npc.GetComponent[npc_actions_component]):
            Target := MakeNavigationTarget(vector3{Left := 0.0, Up := 0.0, Forward := 1000.0})
            Result := Actions.NavigateTo(Target, ?MovementType := movement_types.Running, ?ReachRadius := 100.0)
            if (Result.GetSuccess[]):
                Print("目的地に着いた")
            else:
                Print("たどり着けなかった")
```
