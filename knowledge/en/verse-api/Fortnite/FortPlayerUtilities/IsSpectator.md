# FortPlayerUtilities.IsSpectator

> Summary: Succeeds if `InAgent` is spectating the experience. Fails otherwise.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/FortPlayerUtilities`

## Declaration
```verse
# Succeeds if `InAgent` is spectating the experience. Fails otherwise.
(InAgent:agent).IsSpectator<native><public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.IsSpectator(...)` on a value of `agent`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsSpectator / GetSpectators / GetPlayersSpectating / GetSpectatedAgent on a player who is playing normally` → `isSpectator=f spectators=0 spectating=0 spectated=fail`
