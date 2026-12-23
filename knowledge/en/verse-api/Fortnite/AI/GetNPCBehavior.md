# AI.GetNPCBehavior

> Summary: Returns the `npc_behavior` for `InAgent`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/AI`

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
- Partially verified (v44.00, in the editor): `GetNPCBehavior[] on AI Spawner (default settings) NPCs and on the player` → both fail. This NPC has no npc_actions_component, guard_actions_component or guard_awareness_component; the old API GetNavigatable, GetFocusInterface and GetPlayAnimationController succeed, and GetFortLeashable fails

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# agent から npc_behavior を取る。NPC でなければ失敗する。
getnpcbehavior_example := class(creative_device):
    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Guard := Spawner.SpawnedEvent.Await()
        if (Behavior := Guard.GetNPCBehavior[]):
            Print("NPC の振る舞いが取れた")
        else:
            Print("NPC ではない")
```
