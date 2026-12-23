# fort_team_collection

> Summary: Collection used to manage `team`s and `agent`s on those teams. Use `fort_playspace.GetTeamCollection()` to get the `team_collection` for the active experience.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Teams`

## Declaration
```verse
# Collection used to manage `team`s and `agent`s on those teams.
# Use `fort_playspace.GetTeamCollection()` to get the `team_collection` for the active experience.
fort_team_collection<native><public> := interface<epic_internal>:
    # Returns an array of all the `team`s known to this `fort_team_collection`
    GetTeams<public>()<transacts>:[]team

    # Adds `InAgent` to `InTeam`.
    # Fails if `InTeam` is not part of the `fort_team_collection`.
    AddToTeam<public>(InAgent:agent, InTeam:team)<transacts><decides>:void

    # Succeeds if `InAgent` is on `InTeam`.
    # Fails if:
    #  * `InAgent` is not on `InTeam`.
    #  * `InTeam` is not part of the `fort_team_collection`.
    IsOnTeam<public>(InAgent:agent, InTeam:team)<transacts><decides>:void

    # Returns an array of all `agent`s on `InTeam`.
    # Fails if `InTeam` is not part of the `fort_team_collection`.
    GetAgents<public>(InTeam:team)<transacts><decides>:[]agent

    # Get the `team` that `InAgent` is on.
    # Fails if `InAgent` is not on a team in this `fort_team_collection`.
    GetTeam<public>(InAgent:agent)<transacts><decides>:team

    # Returns the `team_attitude` between `Team1` and `Team2`.
    # Fails if:
    #  * `Team1` is not in this `fort_team_collection`.
    #  * `Team2` is not in this `fort_team_collection`.
    GetTeamAttitude<public>(Team1:team, Team2:team)<transacts><decides>:team_attitude

    # Returns the `team_attitude` between `Agent1` and `Agent2`.
    # Fails if:
    #  * `Agent1` is not on a team in this `fort_team_collection`.
    #  * `Agent2` is not on a team in this `fort_team_collection`.
    GetTeamAttitude<public>(Agent1:agent, Agent2:agent)<transacts><decides>:team_attitude
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetTeams](GetTeams.md) | Returns an array of all the `team`s known to this `fort_team_collection` |
| [AddToTeam](AddToTeam.md) | Adds `InAgent` to `InTeam`. Fails if `InTeam` is not part of the `fort_team_collection`. |
| [IsOnTeam](IsOnTeam.md) | Succeeds if `InAgent` is on `InTeam`. Fails if: * `InAgent` is not on `InTeam`. * `InTeam` is not part of the `fort_team |
| [GetAgents](GetAgents.md) | Returns an array of all `agent`s on `InTeam`. Fails if `InTeam` is not part of the `fort_team_collection`. |
| [GetTeam](GetTeam.md) | Get the `team` that `InAgent` is on. Fails if `InAgent` is not on a team in this `fort_team_collection`. |
| [GetTeamAttitude](GetTeamAttitude.md) | Returns the `team_attitude` between `Team1` and `Team2`. Fails if: * `Team1` is not in this `fort_team_collection`. * `T |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
