# npc_behavior.GetAgent

> Summary: Returns the agent associated with this behavior.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Returns the agent associated with this behavior.
GetAgent<native><public>()<transacts><decides>:agent
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation/Tags }
using { /UnrealEngine.com/Temporary/Diagnostics }

getagent_behavior := class(npc_behavior):
    OnBegin<override>()<suspends>:void =
        if (Npc := GetAgent[]):
            Print("NPC の agent を取得")
```
