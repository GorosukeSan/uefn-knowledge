# FortPlayerUtilities (module-level functions and values)

> Summary: FortPlayerUtilities (module-level functions and values)
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/FortPlayerUtilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Functions
| Function | Description (digest) |
| --- | --- |
| [IsSpectator](IsSpectator.md) | Succeeds if `InAgent` is spectating the experience. Fails otherwise. |
| [GetSpectatedAgent](GetSpectatedAgent.md) | Returns the agent a spectator is currently spectating, fails if the spectator isn't spectating or isn't spectating an ag |
| [GetSpectators](GetSpectators.md) | Returns an `[]agent`s currently spectating `InAgent`. |
| [Respawn](Respawn.md) | Respawns the character for `InAgent` at the provided `RespawnPosition` and applies the yaw of `RespawnRotation`. |
| [SendToLobby](SendToLobby.md) | Sends `InPlayer` back to the main game lobby. |
| [GetPlayersSpectating](GetPlayersSpectating.md) | Returns an `[]player`s currently spectating `InPlayer`. |
