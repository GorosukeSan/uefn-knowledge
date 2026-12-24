# agent

> Summary: Represents a participant in the game. Both people ([player](../player/README.md)) and NPCs are agents.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## When to use it
It is the type events use to tell you who did something. If people and NPCs can be treated alike, keep passing the `agent`. It can also be a map key, as in `[agent]int`, for scores or states per participant.

For work meant only for people, convert it with `player[Agent]`.

An `agent` only says who it is; the body is a different entity. To find where someone is standing, follow the body they control.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Goes on the same entity as an interactable_component. Shows the distance to whoever pressed it
distance_checker_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Interactable := Entity.GetComponent[interactable_component]):
            loop:
                Agent := Interactable.SucceededEvent.Await()
                if (Position := GetBodyPosition[Agent]):
                    Meters := Distance(Position, Entity.GetGlobalTransform().Translation) / 100.0
                    Print("{Meters} m away")

    # Fails if there is no body
    GetBodyPosition(Agent:agent)<decides><transacts>:vector3 =
        Body := Agent.GetPossessedEntities()[0].Entity
        Body.GetGlobalTransform().Translation
```

## Behavior and notes
Reading `GetGlobalTransform()` from the agent itself always returns the origin for a `player` (v44.10). Read the position from the body, as in the sample.

`GetPossessedEntities()` returned one entry for a player (v44.00). Handle the case where `[0]` fails as well, in case there is no body at that moment.

To go the other way, from a body's entity to the participant, read `Agent?` on its `possessable_component`. That is how you identify who touched a mesh ([mesh_component](../mesh_component/README.md)).

## Declaration
```verse
agent<native><public> := class<unique><epic_internal>(entity):
```

## Functions
| Function | Description |
| --- | --- |
| `GetPossessedEntities` (extension) | Returns the `possessable_component` of every body it controls |
| `IsEntityPossessed` (extension) | Succeeds if it controls the given body |

## Related
- [Attaching things to people](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)
