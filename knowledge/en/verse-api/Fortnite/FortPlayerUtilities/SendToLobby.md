# FortPlayerUtilities.SendToLobby

> Summary: Sends `InPlayer` back to the main game lobby.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/FortPlayerUtilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Sends `InPlayer` back to the main game lobby.
(InPlayer:player).SendToLobby<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.SendToLobby(...)` on a value of `player`
