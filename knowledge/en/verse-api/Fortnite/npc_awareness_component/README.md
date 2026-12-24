# npc_awareness_component

> Summary: Tells you who an NPC has noticed. It also has the events for finding, losing, hearing and being touched by someone.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## When to use it
Use it to start something when an NPC notices a player: a shopkeeper who turns to you, or a lookout who raises the alarm. For a guard's level of alertness, use [guard_awareness_component](../guard_awareness_component/README.md), which is built on this.

## How to use it
This NPC keeps facing an enemy from the moment it notices them until it loses them.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Fortnite.com/Teams }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

lookout_behavior := class(npc_behavior):

    OnBegin<override>()<suspends>:void =
        if:
            Npc := GetEntity[]
            Actions := Npc.GetComponent[npc_actions_component]
            Awareness := Npc.GetComponent[npc_awareness_component]
        then:
            loop:
                # Picks from the list, because another enemy may be noticed while watching one
                if (Enemy := FindEnemy[Awareness]):
                    race:
                        Actions.Focus(Enemy)
                        WaitUntilLost(Awareness, Enemy)
                else:
                    Awareness.DetectTargetEvent.Await()
                # Give the list a moment to change
                Sleep(0.1)

    # Fails if no enemy is noticed
    FindEnemy(Awareness:npc_awareness_component)<transacts><decides>:entity =
        Enemies := for (Info : Awareness.DetectedTargets, Info.Attitude = team_attitude.Hostile):
            Info.Target
        Enemies[0]

    WaitUntilLost(Awareness:npc_awareness_component, Target:entity)<suspends>:void =
        loop:
            Lost := Awareness.ForgetTargetEvent.Await()
            if (Lost = Target):
                break
```

`ForgetTargetEvent` passes the `entity` that was lost, so the code waits until that is the one being watched. Set this class on the NPC's character definition to use it.

## Behavior and notes
- It also reports friends. To deal only with enemies, filter by `Attitude` on [npc_target_info](../npc_target_info/README.md).
- The events for sight, hearing and touch only arrive when that sense is turned on in the NPC's definition.
- `GetComponent` cannot find it unless the NPC's definition has an `npc_behavior`. The reliable way is to get it inside the behavior class, as above.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite NPC perception management
npc_awareness_component<native><public> := class<final_super><epic_internal>(component):
    # Information about all detected targets.
    var<private> DetectedTargets<native><public>:[]npc_target_info = external {}

    # Event when a target was detected.
    DetectTargetEvent<native><public>:listenable(npc_target_info) = external {}

    # Event when a target was forgotten.
    ForgetTargetEvent<native><public>:listenable(entity) = external {}

    # Event when a target is seen. Sight sense must be active.
    SeeTargetEvent<native><public>:listenable(npc_target_info) = external {}

    # Event when a target is heard. Hearing sense must be active.
    HearTargetEvent<native><public>:listenable(npc_target_info) = external {}

    # Event when a target is touched. Touch sense must be active.
    TouchTargetEvent<native><public>:listenable(npc_target_info) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `DetectedTargets` | `[]npc_target_info` | Everyone the NPC has noticed right now |
| `DetectTargetEvent` | `listenable(npc_target_info)` | Noticed a target |
| `ForgetTargetEvent` | `listenable(entity)` | Forgot a target |
| `SeeTargetEvent` | `listenable(npc_target_info)` | Saw a target |
| `HearTargetEvent` | `listenable(npc_target_info)` | Heard a target |
| `TouchTargetEvent` | `listenable(npc_target_info)` | Was touched by a target |

## Related
- [npc_target_info](../npc_target_info/README.md)
- [guard_awareness_component](../guard_awareness_component/README.md)
- [npc_actions_component](../npc_actions_component/README.md)
