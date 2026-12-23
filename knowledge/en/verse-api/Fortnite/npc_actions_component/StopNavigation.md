# npc_actions_component.StopNavigation

> Summary: Stop navigation.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Stop navigation.
StopNavigation<native><public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

stopnavigation_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Actions := Entity.GetComponent[npc_actions_component]):
            Actions.StopNavigation()
```
