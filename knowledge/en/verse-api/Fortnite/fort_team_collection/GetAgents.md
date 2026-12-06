# fort_team_collection.GetAgents

> Summary: Returns an array of all `agent`s on `InTeam`. Fails if `InTeam` is not part of the `fort_team_collection`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Teams`

## Declaration
```verse
# Returns an array of all `agent`s on `InTeam`.
# Fails if `InTeam` is not part of the `fort_team_collection`.
GetAgents<public>(InTeam:team)<transacts><decides>:[]agent
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `GetAgents and IsOnTeam of your own team` → `agents=1 onTeam=true`
