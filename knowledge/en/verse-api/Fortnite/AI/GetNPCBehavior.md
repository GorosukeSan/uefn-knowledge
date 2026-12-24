# AI.GetNPCBehavior

> Summary: Returns the `npc_behavior` for `InAgent`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Returns the `npc_behavior` for `InAgent`.
(InAgent:agent).GetNPCBehavior<native><public>()<transacts><decides>:npc_behavior
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetNPCBehavior(...)` on a value of `agent`

## Behavior in the editor
- v44.00: `GetNPCBehavior[] on AI Spawner (default settings) NPCs and on the player` → both fail. This NPC has no npc_actions_component, guard_actions_component or guard_awareness_component; the old API GetNavigatable, GetFocusInterface and GetPlayAnimationController succeed, and GetFortLeashable fails

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Gets the npc_behavior from an agent. Fails if the agent is not an NPC.
getnpcbehavior_example := class(creative_device):
    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Guard := Spawner.SpawnedEvent.Await()
        if (Behavior := Guard.GetNPCBehavior[]):
            Print("Got the NPC behavior")
        else:
            Print("Not an NPC")
```
