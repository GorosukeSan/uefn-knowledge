# fort_team_collection.GetTeams

> Summary: Returns an array of all the `team`s known to this `fort_team_collection`
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Teams`

## Declaration
```verse
# Returns an array of all the `team`s known to this `fort_team_collection`
GetTeams<public>()<transacts>:[]team
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Number of GetTeams and the player's team index` → `teams=100 myTeam=0`
