# fort_playspace.GetTeamCollection

> Summary: Get the `fort_team_collection` for the current `fort_playspace`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Playspaces`

## Declaration
```verse
# Get the `fort_team_collection` for the current `fort_playspace`.
GetTeamCollection<public>()<transacts>:fort_team_collection
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Count of GetTeams; GetTeam and IsOnTeam for the first player; count of GetAgents` → `teams=100 members=1 onTeam=1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Teams }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 現在の `fort_playspace` の `fort_team_collection` を返す。
getteamcollection_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        Value := Playspace.GetTeamCollection()
        Print("GetTeamCollection を取得した")
```
