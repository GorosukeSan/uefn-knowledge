# team_attitude

> Summary: How two teams or two agents stand to each other: friendly, neutral or hostile.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Teams`

## How to use it
Ask `GetTeamAttitude[]` on [fort_team_collection](../fort_team_collection/README.md). This succeeds only when two agents are enemies.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Teams }
using { /Verse.org/Simulation }

IsEnemy(Playspace:fort_playspace, A:agent, B:agent)<transacts><decides>:void =
    Playspace.GetTeamCollection().GetTeamAttitude[A, B] = team_attitude.Hostile
```

It is safer than comparing teams yourself: on an island with neutral teams it still picks out only the enemies.

## Behavior and notes
For someone an NPC has noticed, `Attitude` on [npc_target_info](../npc_target_info/README.md) holds the same value.

## Declaration
```verse
# A generic set of team attitudes. Use this enum to model relationship behavior between your experience's agents/teams.
team_attitude<native><public> := enum:
    # Agents/teams are friends. In Fortnite games two `agent`s on the same `team` are `friendly`.
    Friendly
    # Agents/teams are neutral. In Fortnite games items and AI not belonging to a `friendly` or `hostile` team are `neutral`.
    Neutral
    # Agents/teams are hostile. In fortnite games two `agent`s on opposing `team`s are `hostile`.
    Hostile
```

## Values
| Value | Meaning |
| --- | --- |
| `Friendly` | Friendly |
| `Neutral` | Neutral |
| `Hostile` | Hostile |

## Related
- [fort_team_collection](../fort_team_collection/README.md)
- [npc_target_info](../npc_target_info/README.md)
