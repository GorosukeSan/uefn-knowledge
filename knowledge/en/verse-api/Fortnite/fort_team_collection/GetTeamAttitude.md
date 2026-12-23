# fort_team_collection.GetTeamAttitude

> Summary: Returns the `team_attitude` between `Team1` and `Team2`. Fails if: * `Team1` is not in this `fort_team_collection`. * `Team2` is not in this `fort_team_collection`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Teams`

## Declaration
```verse
# Returns the `team_attitude` between `Team1` and `Team2`.
# Fails if:
# * `Team1` is not in this `fort_team_collection`.
# * `Team2` is not in this `fort_team_collection`.
GetTeamAttitude<public>(Team1:team, Team2:team)<transacts><decides>:team_attitude

# Returns the `team_attitude` between `Agent1` and `Agent2`.
# Fails if:
# * `Agent1` is not on a team in this `fort_team_collection`.
# * `Agent2` is not on a team in this `fort_team_collection`.
GetTeamAttitude<public>(Agent1:agent, Agent2:agent)<transacts><decides>:team_attitude
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `GetTeamAttitude of yourself vs. yourself / team 0 vs. team 1` → `self=Friendly team0vs1=Hostile`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 最初の 2 つのチームの関係（味方・敵・中立）を調べる。
getteamattitude_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        Teams := GetPlayspace().GetTeamCollection()
        AllTeams := Teams.GetTeams()
        if (A := AllTeams[0], B := AllTeams[1], Attitude := Teams.GetTeamAttitude[A, B]):
            Print("チーム間の関係が取れた")
        else:
            Print("関係が取れなかった")
```
