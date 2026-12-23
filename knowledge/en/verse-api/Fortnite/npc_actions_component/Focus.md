# npc_actions_component.Focus

> Summary: Look at the specified location. If LockFocus is false, the action stops once the NPC is facing the position.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Look at the specified location. If LockFocus is false, the action stops once the NPC is facing the position.
Focus<native><public>(Location:(/Verse.org/SpatialMath:)vector3, ?LockFocus:logic = external {})<suspends>:void

# Look at the specified Entity. If LockFocus is false, the action stops once the NPC is facing the entity.
Focus<native><public>(Target:entity, ?LockFocus:logic = external {})<suspends>:void
```

- Overloads: 2

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

focus_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Actions := Entity.GetComponent[npc_actions_component]):
            Actions.Focus(vector3{Left := 0.0, Up := 100.0, Forward := 500.0}, ?LockFocus := false)
```
